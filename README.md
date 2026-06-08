# 🧠 AI Toolkit

A polished multi-mode AI assistant built with HTML, CSS, and JavaScript using the Google Gemini API.

---

## 📌 Project Overview

AI Toolkit is a web-based AI application that allows users to interact with Google's Gemini Large Language Model through multiple specialized modes. The application provides different AI-powered utilities such as explaining concepts, summarizing text, generating quizzes, creating flashcards, and converting text into bullet points.

The project demonstrates API integration, prompt engineering, frontend development, markdown rendering, and user-friendly design.

---

## ✅ Assignment Requirements Checklist

### Core Requirements

✔ Take text input from the user

✔ Send input to an LLM API (Google Gemini)

✔ Display the model's response

✔ Handle empty inputs gracefully

✔ Include at least 3 custom prompts/features

---

## 🚀 Features

### 6 AI Modes

| Mode | Description |
|--------|------------|
| 🧠 Explain Concept | Provides detailed explanations with examples and structured formatting |
| 🧸 Explain Like I'm 5 (ELI5) | Simplifies complex topics using easy language and analogies |
| 📄 Summarize Text | Generates concise summaries with key points |
| 📋 Bullet Points | Converts text into organized bullet-point format |
| ❓ Quiz Generator | Creates quiz questions with answers and explanations |
| 🃏 Flashcard Creator | Generates study flashcards in Q&A format |

---

## ✨ Additional Features

### Chat History
- Maintains conversation history separately for each mode.
- Allows users to revisit previous prompts.

### Markdown Rendering
Supports:
- Headings
- Lists
- Tables
- Code Blocks
- Blockquotes
- Bold Text

### Loading Animation
Displays animated typing indicators while waiting for API responses.

### Empty Input Validation
Prevents sending blank messages and highlights the input field.

### Quick Prompt Chips
One-click example prompts for faster interaction.

### Sidebar History
Displays recently used prompts.

### Auto-Growing Input Box
Input area automatically expands as users type.

### Keyboard Shortcuts
- Enter → Send Message
- Shift + Enter → New Line

### Fixed Sidebar
Sidebar remains visible while browsing long AI responses.

### Auto Scroll
Automatically scrolls to the latest response.

---

## 🎯 Bonus Features Implemented

✔ Chat History

✔ HTML/CSS Web Interface

✔ Markdown Rendering

✔ Loading Animation

✔ Responsive Design

✔ Fixed Sidebar

✔ Auto Scroll to Latest Response

---

## 🛠 Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla JS)

### AI Integration
- Google Gemini API
- Model: Gemini 2.5 Flash Lite

### Libraries
- marked.js (Markdown Rendering)

### Fonts
- Google Fonts
  - Syne
  - DM Sans

---

## 📂 Project Structure

```text
AI-Toolkit/
│
├── index.html
├── style.css
├── app.js
├── README.md
│
└── assets/
```

### File Description

| File | Purpose |
|--------|---------|
| index.html | Application structure |
| style.css | Styling and UI design |
| app.js | Application logic and Gemini API integration |
| README.md | Project documentation |

---

## ⚙️ Installation & Setup

### Prerequisites

- Google Gemini API Key
- Modern Web Browser

### Steps

1. Clone or download the repository.

2. Open `app.js`

3. Add your Gemini API key:

```javascript
const API_KEY = 'YOUR_GEMINI_API_KEY';
```

4. Save the file.

5. Open `index.html` in your browser.

The application is now ready to use.

---

## 🧪 Testing

This project was tested using a valid Google Gemini API key and successfully generates responses for all available modes.

To test:

1. Open `app.js`
2. Replace:

```javascript
const API_KEY = 'YOUR_GEMINI_API_KEY';
```

with your Gemini API key.

3. Save the file.
4. Open `index.html`.
5. Enter a prompt and click Send.

---

## 📖 Usage Examples

### Explain Concept

Input:

```text
What is recursion?
```

Output:

```text
Detailed explanation with examples and code snippets.
```

---

### ELI5

Input:

```text
Explain the internet.
```

Output:

```text
Simple explanation using relatable analogies.
```

---

### Summarize

Input:

```text
Paste a long article.
```

Output:

```text
TL;DR + Key Points + Conclusion
```

---

### Quiz Generator

Input:

```text
Python Programming
```

Output:

```text
5 Questions with Answers and Explanations
```

---

### Flashcard Creator

Input:

```text
French Revolution
```

Output:

```text
8 Study Flashcards
```

---

## 🔒 Security Note

For security reasons, the actual Gemini API key is **not included** in this repository.

To run the project:

1. Obtain your own Gemini API key from Google AI Studio.
2. Open `app.js`.
3. Replace:

```javascript
const API_KEY = 'YOUR_GEMINI_API_KEY';
```

with your own key.

This prevents accidental exposure of private API credentials.

---

## 📸 Screenshots

### Home Screen
(Add Screenshot Here)

### Explain Concept Mode
(Add Screenshot Here)

### Quiz Generator Mode
(Add Screenshot Here)

### Flashcard Creator Mode
(Add Screenshot Here)

---

## 🎥 Demo Video

The demonstration video showcases:

- Project Overview
- All AI Modes
- API Integration
- User Interaction
- Generated Responses
- Features and Functionality

---

## 👨‍💻 Author

**Arjun Pratap Singh**

B.Tech Computer Science Engineering

Manipal Institute of Technology

---

## 📜 License

This project was created for educational and learning purposes.

Feel free to modify and extend it for personal use.