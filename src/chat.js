import { createMessage, isValidMessage } from "./utils.js";

// Historial de la conversación: vive en memoria mientras no se recargue la página
const history = [];

const messagesEl = document.getElementById("messages");
const formEl = document.getElementById("chat-form");
const inputEl = document.getElementById("message-input");
const typingEl = document.getElementById("typing");

// Dibuja un mensaje en pantalla
function renderMessage(message) {
  const div = document.createElement("div");
  div.className = `message ${message.role}`;
  div.textContent = message.text; // textContent evita que se inyecte HTML
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight; // scroll automático al final
}

// Agrega un mensaje al historial y lo muestra
function addMessage(role, text) {
  const message = createMessage(role, text);
  history.push(message);
  renderMessage(message);
}

// Respuesta falsa, solo para probar (después la reemplazará Gemini)
function fakeReply() {
  return new Promise((resolve) => {
    setTimeout(
      () => resolve("¡Hola! Soy Deadpool (de mentiritas por ahora)."),
      1000,
    );
  });
}

formEl.addEventListener("submit", async (event) => {
  event.preventDefault(); // evita que el formulario recargue la página

  const text = inputEl.value;
  if (!isValidMessage(text)) return;

  addMessage("user", text);
  inputEl.value = "";

  typingEl.hidden = false; // muestra "escribiendo..."
  const reply = await fakeReply();
  typingEl.hidden = true;

  addMessage("bot", reply);
});
