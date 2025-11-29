document.addEventListener("DOMContentLoaded", () => {
  const chatBox = document.getElementById("chat-box");
  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const resetBtn = document.getElementById("reset-chat");
  const quickBox = document.getElementById("quick-replies");

  const teachOpen = document.getElementById("teach-open");
  const teachModal = document.getElementById("teach-modal");
  const teachCancel = document.getElementById("teach-cancel");
  const teachSave = document.getElementById("teach-save");
  const teachQuestion = document.getElementById("teach-question");
  const teachAnswer = document.getElementById("teach-answer");

  const quickReplies = [
    "What is cloud?",
    "Tell me about Docker",
    "Who made you?",
    "What are you?",
    "Thanks"
  ];

  quickReplies.forEach(text => {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.className = "quick-btn";
    btn.type = "button";
    btn.onclick = () => sendMessage(text);
    quickBox.appendChild(btn);
  });

  // local fallback answers (used locally so quick replies always get an immediate answer)
  const rawFallbacks = {
    "what is cloud": "Cloud computing means storing and accessing data over the internet instead of your local drive.",
    "tell me about docker": "Docker is a platform that packages applications into containers — lightweight, portable runtime environments.",
    "who made you": "I was created by Om Satarkar using Flask, MySQL, and JavaScript!",
    "what are you": "I'm a chatbot built to answer tech questions and learn from users.",
    "hello": "Hi there! How can I help you today?",
    "thanks": "You're welcome!"
  };

  const normalize = s => s.toLowerCase().replace(/[^\w\s]/g, "").trim();
  const fallbackAnswers = {};
  Object.keys(rawFallbacks).forEach(k => fallbackAnswers[normalize(k)] = rawFallbacks[k]);

  // ephemeral in-memory history (not persisted across reloads)
  const history = [];

  // initial short greeting (appears each load)
  typeMessage("Hi there! Ask me about cloud, Docker, React, Flask, or MySQL.", "bot");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = input.value.trim();
    if (!msg) return;
    sendMessage(msg);
    input.value = "";
  });

  resetBtn.addEventListener("click", () => {
    // clear current chat (no persistent storage used)
    chatBox.innerHTML = "";
    history.length = 0;
    // re-show initial greeting
    typeMessage("Hi there! Ask me about cloud, Docker, React, Flask, or MySQL.", "bot");
  });

  teachOpen.addEventListener("click", () => {
    teachModal.style.display = "flex";
    teachModal.setAttribute("aria-hidden", "false");
  });

  teachCancel.addEventListener("click", () => {
    teachModal.style.display = "none";
    teachModal.setAttribute("aria-hidden", "true");
  });

  teachSave.addEventListener("click", async () => {
    const q = teachQuestion.value.trim();
    const a = teachAnswer.value.trim();
    if (!q || !a) return;
    try {
      await fetch("/teach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, answer: a })
      });
      teachModal.style.display = "none";
      teachModal.setAttribute("aria-hidden", "true");
      teachQuestion.value = "";
      teachAnswer.value = "";
      alert("Saved!");
    } catch (err) {
      alert("Failed to save.");
    }
  });

  async function sendMessage(message) {
    appendMessage(message, "user");
    showTyping();

    // check local fallback first (normalize to match keys)
    const n = normalize(message);
    if (fallbackAnswers[n]) {
      // simulate typing delay then respond locally
      setTimeout(() => {
        hideTyping();
        typeMessage(fallbackAnswers[n], "bot");
      }, 400);
      return;
    }

    // otherwise call server
    try {
      const res = await fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });
      const data = await res.json();
      hideTyping();
      typeMessage(data.answer || "Sorry, no answer.", "bot");
    } catch (err) {
      hideTyping();
      typeMessage("Sorry, I couldn't reach the server.", "bot");
    }
  }

  function appendMessage(msg, who) {
    const div = document.createElement("div");
    div.className = `message ${who}`;
    div.textContent = msg;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
    history.push({ msg, who }); // in-memory only
  }

  function typeMessage(text, who = "bot") {
    const div = document.createElement("div");
    div.className = `message ${who}`;
    chatBox.appendChild(div);
    let i = 0;
    const interval = setInterval(() => {
      div.textContent += text[i];
      i++;
      if (i >= text.length) clearInterval(interval);
      chatBox.scrollTop = chatBox.scrollHeight;
    }, 30);
    history.push({ msg: text, who }); // in-memory only
  }

  function showTyping() {
    const typing = document.createElement("div");
    typing.className = "message bot";
    typing.textContent = "Typing...";
    typing.id = "typing-indicator";
    chatBox.appendChild(typing);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function hideTyping() {
    const typing = document.getElementById("typing-indicator");
    if (typing) typing.remove();
  }
});