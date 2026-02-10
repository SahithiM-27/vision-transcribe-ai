
# VisionTranscribe AI - Quick Start Guide

This app uses a **Two-Stage Algorithmic Pipeline**:
1.  **Logic Alpha (OCR)**: Extracts raw text glyphs.
2.  **Logic Beta (Semantic)**: Uses Gemini 3 Flash to verify text against the image context.
3.  **Accuracy Calculation**: Returns a confidence percentage based on engine parity.

---

## 🚀 How to Run in VS Code

### Step 1: Install Dependencies
Open your VS Code terminal (`Ctrl+Shift+~`) and run:
```bash
pip install -r requirements.txt
```

### Step 2: Start the Backend (Termnal 1)
Run the Flask server (this handles the algorithms and API key):
```bash
python app.py
```
*Keep this terminal open.*

### Step 3: Start the Frontend (Terminal 2)
Click the **+** icon in the terminal to open a new tab, then run:
```bash
npx serve .
```

### Step 4: Access the App
Open your browser to: **http://localhost:3000** (or the port shown in terminal 2).

---

## Configuration
- **API Key**: Currently using the key provided in `.env`.
- **Algorithms**: Processing is handled by `gemini-3-flash-preview` for high accuracy.
- **Camera**: Ensure you are using `localhost` or `https` for camera permissions to work.
