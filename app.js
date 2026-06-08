// ============================================================
// AI Toolkit — app.js
// Gemini API version
// ============================================================

const API_KEY = 'Paste your gemini api';

const MODES = {
  explain: {
    title: "🧠 Explain Concept",
    desc: "Get a clear, thorough explanation of any topic or concept.",
    icon: "🧠",
    welcome: "Explain anything clearly",
    welcomeText: "Type a concept below and I'll break it down for you in a clear, structured way.",
    placeholder: "What is quantum entanglement?",
    chips: ["What is recursion?", "Explain machine learning", "How does TCP/IP work?", "What is entropy?"],
    system: "You are an expert educator. When asked about a concept, provide a thorough, well-structured explanation with examples. Use markdown formatting with headers, bullet points, and code blocks where appropriate. Be clear and comprehensive."
  },
  eli5: {
    title: "🧸 Explain Like I'm 5",
    desc: "Complex ideas made simple — explained as if you're 5 years old.",
    icon: "🧸",
    welcome: "Make it super simple!",
    welcomeText: "I'll explain any concept using simple words, fun analogies, and examples a child could understand.",
    placeholder: "Explain the internet to me",
    chips: ["Why is the sky blue?", "What is gravity?", "How do computers work?", "What is DNA?"],
    system: "Explain concepts like the user is 5 years old. Use very simple words, fun analogies, relatable comparisons, and short sentences. Avoid jargon. Make it engaging and easy to understand. Use emojis occasionally to make it fun."
  },
  summarize: {
    title: "📄 Summarize Text",
    desc: "Paste any text and get a concise, accurate summary.",
    icon: "📄",
    welcome: "Paste and summarize",
    welcomeText: "Give me any article, essay, or long text and I'll produce a clean summary of the key points.",
    placeholder: "Paste the text you want summarized here…",
    chips: ["Summarize a news article", "Condense a research paper", "Shorten a report"],
    system: "You are a professional summarizer. Create concise, accurate summaries of text. Structure your summaries with: a 1-2 sentence TL;DR, key points as bullet points, and a brief conclusion. Preserve the most important information while being as brief as possible. Use markdown formatting."
  },
  bullets: {
    title: "📋 Convert to Bullets",
    desc: "Transform any text or topic into clean, organized bullet points.",
    icon: "📋",
    welcome: "Turn anything into bullets",
    welcomeText: "I'll convert your text or topic into well-organized, easy-to-scan bullet points.",
    placeholder: "Paste text or describe a topic to convert to bullets…",
    chips: ["Benefits of exercise", "Steps to learn coding", "How to write an essay"],
    system: "Convert the given text or topic into clean, well-organized bullet points. Use hierarchical bullets where appropriate. Use markdown bullet formatting. Be comprehensive but concise. Group related points together with bold headers."
  },
  quiz: {
    title: "❓ Quiz Generator",
    desc: "Generate quiz questions to test understanding of any topic.",
    icon: "❓",
    welcome: "Test your knowledge",
    welcomeText: "I'll create quiz questions with answers to help you study any topic effectively.",
    placeholder: "What topic should I generate a quiz for?",
    chips: ["Quiz on World War II", "Python programming quiz", "Biology cell quiz", "Math fractions quiz"],
    system: "Generate engaging quiz questions for the given topic. Create 5 questions with a mix of multiple choice and short answer questions. After each question, provide the correct answer and a brief explanation. Format nicely with markdown."
  },
  flashcards: {
    title: "🃏 Flashcard Creator",
    desc: "Generate study flashcards for any topic or text.",
    icon: "🃏",
    welcome: "Create study flashcards",
    welcomeText: "Tell me a topic and I'll generate flashcards with questions on one side and answers on the other.",
    placeholder: "What topic should I make flashcards for?",
    chips: ["Flashcards for Spanish verbs", "History dates flashcards", "Chemistry elements", "Coding concepts"],
    system: "Create study flashcards for the given topic. Generate 6-8 flashcards. Format each as:\n**Card N**\n**Q:** [Question]\n**A:** [Answer]\n\nMake questions clear and specific. Answers should be concise but complete."
  }
};

let currentMode = 'explain';
let messages = {};
let isLoading = false;
let historyItems = [];

Object.keys(MODES).forEach(m => messages[m] = []);

function setMode(mode) {
  currentMode = mode;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-mode="${mode}"]`).classList.add('active');

  const m = MODES[mode];
  document.getElementById('mode-title').textContent = m.title;
  document.getElementById('mode-desc').textContent = m.desc;
  document.getElementById('input').placeholder = m.placeholder;

  renderChat();
}

function renderChat() {
  const area = document.getElementById('chat-area');
  const msgs = messages[currentMode];
  const m = MODES[currentMode];

  if (msgs.length === 0) {
    area.innerHTML = `
      <div class="welcome">
        <div class="welcome-icon">${m.icon}</div>
        <h2>${m.welcome}</h2>
        <p>${m.welcomeText}</p>
        <div class="welcome-chips">
          ${m.chips.map(c => `<button class="chip" onclick="useChip('${c.replace(/'/g, "\\'")}')">
            ${c}</button>`).join('')}
        </div>
      </div>`;
    return;
  }

  area.innerHTML = msgs.map(msg => {
    if (msg.role === 'user') {
      return `<div class="msg-row user">
        <div class="avatar user">You</div>
        <div class="bubble user">${escapeHtml(msg.content)}</div>
      </div>`;
    } else {
      return `<div class="msg-row">
        <div class="avatar ai">AI</div>
        <div>
          <div class="mode-tag">${MODES[currentMode].icon} ${MODES[currentMode].title.replace(/^[^\s]+\s/, '')}</div>
          <div class="bubble ai">
            <div class="md-content">${marked.parse(msg.content)}</div>
          </div>
        </div>
      </div>`;
    }
  }).join('') + (isLoading ? `
    <div class="msg-row">
      <div class="avatar ai">AI</div>
      <div class="typing">
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
      </div>
    </div>` : '');

  requestAnimationFrame(() => {
    area.scrollTop = area.scrollHeight;
  });
}

function useChip(text) {
  document.getElementById('input').value = text;
  sendMessage();
}

function escapeHtml(t) {
  return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function isCasualMessage(text) {
  const casualTexts = [
    "hi",
    "hello",
    "hey",
    "hii",
    "hlo",
    "how are you",
    "how are u",
    "what's up",
    "whats up"
  ];

  return casualTexts.includes(text.toLowerCase());
}

async function sendMessage() {
  if (isLoading) return;

  const input = document.getElementById('input');
  const text = input.value.trim();

  if (!text) {
    input.style.borderColor = 'var(--red)';
    input.focus();
    setTimeout(() => input.style.borderColor = '', 800);
    return;
  }

  if (!API_KEY) {
    messages[currentMode].push({
      role: "assistant",
      content: "⚠️ Error: Please paste your Gemini API key in the API_KEY variable."
    });
    renderChat();
    return;
  }

  messages[currentMode].push({ role: 'user', content: text });
  input.value = '';
  input.style.height = 'auto';

  if (isCasualMessage(text)) {
    messages[currentMode].push({
      role: "assistant",
      content: "Hello! 👋 How can I help you today?"
    });
    addToHistory(currentMode, text);
    renderChat();
    return;
  }

  isLoading = true;
  document.getElementById('send-btn').disabled = true;
  renderChat();

  const m = MODES[currentMode];

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);

  try {
    const resp = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-goog-api-key": API_KEY
        },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `${m.system}\n\nUser question: ${text}`
                }
              ]
            }
          ]
        })
      }
    );

    const data = await resp.json();
    console.log(data);

    if (data.error) {
      throw new Error(data.error.message);
    }

    if (!resp.ok) {
      throw new Error("Gemini API request failed");
    }

    const reply =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response received.";

    messages[currentMode].push({
      role: "assistant",
      content: reply
    });

    addToHistory(currentMode, text);

  } catch (e) {
    let errorMessage = e.message;

    if (e.name === "AbortError") {
      errorMessage = "Request timed out. Please check your internet connection and try again.";
    }

    messages[currentMode].push({
      role: "assistant",
      content: `⚠️ Error: ${errorMessage}`
    });
  } finally {
    clearTimeout(timeoutId);
    isLoading = false;
    document.getElementById('send-btn').disabled = false;
    renderChat();
  }
}

function addToHistory(mode, text) {
  const snippet = text.length > 28 ? text.slice(0, 28) + '…' : text;
  historyItems.unshift({ mode, text, snippet });
  if (historyItems.length > 8) historyItems.pop();

  const list = document.getElementById('history-list');
  list.innerHTML = historyItems.map((h, i) => `
    <div class="chip" onclick="jumpToHistory(${i})"
      style="border-radius:7px;padding:5px 8px;font-size:11px;text-align:left;
             width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
      <span style="opacity:0.5">${MODES[h.mode].icon}</span> ${h.snippet}
    </div>`).join('');
}

function jumpToHistory(i) {
  setMode(historyItems[i].mode);
}

function clearChat() {
  messages[currentMode] = [];
  renderChat();
}

const input = document.getElementById('input');

input.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 140) + 'px';
});

setMode('explain');