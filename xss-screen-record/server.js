const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.json({ limit: "50mb" }));

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

let latestFrame = null;
let frameCount = 0;
let frameType = "screen";

app.post("/upload", (req, res) => {
  const { img, url, type } = req.body;
  if (!img) return res.send("no image");

  latestFrame = img;
  frameCount++;
  frameType = type || "screen";
  process.stdout.write(
    `\r[+] Screen frames: ${frameCount}  from: ${url || "?"}`,
  );

  // save every 5th frame to disk
  if (frameCount % 5 === 0) {
    const dir = path.join(__dirname, "screen_frames");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    const raw = Buffer.from(img.split(",")[1], "base64");
    fs.writeFileSync(path.join(dir, Date.now() + ".jpg"), raw);
  }

  res.send("ok");
});

app.post("/denied", (req, res) => {
  console.log(`\n[-] Screen share denied — ${req.body.reason}`);
  res.send("ok");
});

app.get("/api/frame", (req, res) => {
  res.json({ frame: latestFrame, count: frameCount, type: frameType });
});

app.get("/", (req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.send(`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Screen Record Live</title>
<style>
  * { box-sizing:border-box; margin:0; padding:0; }
  body { background:#0d0d0d; color:#ccc; font-family:monospace; display:flex; flex-direction:column; align-items:center; padding:40px; gap:16px; }
  h1 { font-size:14px; color:#e8e8e8; letter-spacing:.1em; }
  #status { font-size:12px; color:#555; }
  #status.live { color:#4ade80; }
  .dot { display:inline-block; width:7px; height:7px; border-radius:50%; background:#4ade80; margin-right:6px; animation:pulse 1s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.2} }
  #viewer { width:900px; max-width:95vw; border:1px solid #222; border-radius:6px; background:#111; aspect-ratio:16/9; display:flex; align-items:center; justify-content:center; overflow:hidden; }
  #feed { width:100%; height:100%; object-fit:contain; display:none; }
  #placeholder { color:#333; font-size:13px; }
  #counter { font-size:11px; color:#555; }
  #save-btn { background:none; border:1px solid #333; color:#555; padding:6px 14px; border-radius:4px; cursor:pointer; font-family:monospace; font-size:11px; }
  #save-btn:hover { border-color:#4ade80; color:#4ade80; }
</style>
</head>
<body>
  <h1>SCREEN RECORD — LIVE VIEW</h1>
  <div id="status">waiting for stream...</div>
  <div id="viewer">
    <img id="feed" src="">
    <span id="placeholder">no stream yet</span>
  </div>
  <div id="counter">frames: 0</div>
  <button id="save-btn" onclick="saveFrame()">Save current frame</button>

<script>
  var feed        = document.getElementById('feed');
  var placeholder = document.getElementById('placeholder');
  var status      = document.getElementById('status');
  var counter     = document.getElementById('counter');
  var prev        = 0;

  function saveFrame() {
    if (!feed.src || feed.src === window.location.href) return;
    var a = document.createElement('a');
    a.href     = feed.src;
    a.download = 'frame_' + Date.now() + '.jpg';
    a.click();
  }

  setInterval(function() {
    fetch('/api/frame')
      .then(function(r){ return r.json(); })
      .then(function(d) {
        counter.textContent = 'frames: ' + d.count;
        if (d.frame) {
          feed.src = d.frame;
          feed.style.display    = 'block';
          placeholder.style.display = 'none';
          if (d.count !== prev) {
            status.innerHTML  = '<span class="dot"></span>LIVE — screen recording';
            status.className  = 'live';
            prev = d.count;
          }
        }
      }).catch(function(){});
  }, 500);
</script>
</body>
</html>`);
});

app.listen(3000, "0.0.0.0", () => {
  console.log(`
[+] Screen Record Live Viewer running on http://localhost:3000
  `);
});
