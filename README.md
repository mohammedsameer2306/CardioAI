# ❤️ CardioAI — Heart Failure Risk Analysis System

An AI-powered cardiovascular risk assessment web application.

---

## 🚀 How to Run (Step by Step)

### Step 1 — Install Node.js
Download from: https://nodejs.org
Choose the LTS version and install it.

### Step 2 — Open this folder in VS Code
- Open VS Code
- Go to File → Open Folder
- Select this `cardioai` folder

### Step 3 — Open Terminal in VS Code
Press: Ctrl + ` (backtick key)

### Step 4 — Install dependencies
Type this in the terminal and press Enter:
```
npm install
```
Wait for it to finish (may take 1-2 minutes).

### Step 5 — Add your API Key
1. Go to: https://console.anthropic.com
2. Sign up and create an API Key
3. Open `src/App.jsx`
4. Find this line:
   "x-api-key": "YOUR_API_KEY_HERE",
5. Replace YOUR_API_KEY_HERE with your actual key

### Step 6 — Run the app
```
npm run dev
```

### Step 7 — Open in browser
Go to: http://localhost:5173

---

## 📁 Project Structure
```
cardioai/
├── src/
│   ├── App.jsx       ← Main application code
│   ├── main.jsx      ← React entry point
│   └── index.css     ← Base styles
├── public/
│   └── heart.svg     ← Favicon
├── index.html        ← HTML template
├── package.json      ← Dependencies
├── vite.config.js    ← Vite configuration
└── README.md         ← This file
```

---

## ⚠️ Note
This app is for educational purposes only. Not a medical diagnosis tool.
