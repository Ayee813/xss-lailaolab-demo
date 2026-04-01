# XSS Pentest Demo Collection

This repository contains various Cross-Site Scripting (XSS) demonstration payloads and servers for educational and ethical pentesting demonstrations. These tools illustrate how XSS vulnerabilities can be exploited to exfiltrate sensitive information from a victim's browser.

> [!WARNING]
> **LEGAL AND ETHICAL DISCLAIMER:**
> These tools are for educational purposes only. Unauthorized use against systems you do not have explicit permission to test is illegal and unethical. Use responsibly in a controlled testing environment.

## Project Structure

This project is organized into several modules, each targeting different capabilities:

### 1. [XSS Keylogger](./xss-key-loging)
- **Description:** Captures keyboard events, `localStorage` data, and the content of the currently active input field.
- **Payload:** Disguised as an image `onerror` handler that attaches listeners to the document.
- **Exfiltration:** Sends data back to a server via `fetch` requests.

### 2. [XSS Microphone](./xss-microphone)
- **Description:** Demonstrates the ability to capture audio from the victim's microphone via an XSS payload.
- **Storage:** Stores captured audio clips in the `audio_saves/` and `audio_clips/` directories.

### 3. [XSS Screen Record](./xss-screen-record)
- **Description:** Captures frames of the user's screen or browser window.
- **Storage:** Saves captured screen frames as JPG images in the `screen_frames/` directory.

### 4. [XSS Webcam Video](./xss-video)
- **Description:** Captures frames from the victim's webcam.
- **Storage:** Saves captured frames in the `webcam_frames/` directory.

### 5. [Generic XSS Demo](./xss_demo)
- **Description:** A general-purpose testing environment for XSS payloads featuring both Python and Node.js server implementations.

## Getting Started

Each module typically has its own `server.js` file. To run any of the modules:

1. Navigate to the desired module directory:
   ```bash
   cd xss-microphone
   ```
2. Install dependencies (if applicable):
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```

## Requirements
- Node.js
- (Optional) Python (if using `xss_demo/server.py`)

## License
MIT License
