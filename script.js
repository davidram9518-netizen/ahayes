const chatbot = document.getElementById("chatbot");
const toggleButton = document.getElementById("toggleChat");
const messages = document.getElementById("messages");
const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");

const addMessage = (text, role, isTyping = false) => {
  const message = document.createElement("article");
  message.className = `message message--${role}${isTyping ? " message--typing" : ""}`;
  message.textContent = text;
  messages.appendChild(message);
  scrollToBottom();
  return message;
};

const scrollToBottom = () => {
  messages.scrollTop = messages.scrollHeight;
};

const handleBotResponse = (userText) => {
  const typingMessage = addMessage("Escribiendo...", "bot", true);

  setTimeout(() => {
    typingMessage.remove();
    addMessage(
      `¡Hola! He recibido tu mensaje: ${userText}. ¿En qué más puedo ayudarte?`,
      "bot"
    );
  }, 1500);
};

const handleSendMessage = (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();

  if (!text) {
    return;
  }

  addMessage(text, "user");
  messageInput.value = "";
  messageInput.focus();
  handleBotResponse(text);
};

chatForm.addEventListener("submit", handleSendMessage);

toggleButton.addEventListener("click", () => {
  const isMinimized = chatbot.classList.toggle("chatbot--minimized");
  toggleButton.textContent = isMinimized ? "+" : "−";
  toggleButton.setAttribute("aria-expanded", String(!isMinimized));
});

addMessage("¡Hola! Soy tu asistente virtual. ¿Cómo puedo ayudarte hoy?", "bot");
