const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const fileBtn = document.getElementById("file-btn");
const fileInput = document.getElementById("file-input");

let selectedFile = null;

// Abrir selector de archivo
fileBtn.addEventListener("click", () => fileInput.click());

// Detectar selección del archivo
fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file && file.name.endsWith(".txt")) {
    selectedFile = file;
    appendMessage("user", `📎 Archivo adjunto: ${file.name}`);
  } else {
    alert("Solo se permiten archivos .txt");
    fileInput.value = "";
  }
});

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
  const message = userInput.value.trim();
  if (!message && !selectedFile) return;

  appendMessage("user", message || "(Sin texto)");
  userInput.value = "";
  appendMessage("bot", "⏳ Procesando...");

  try {
    // Creamos el formData igual que el curl
    const formData = new FormData();
    if (selectedFile) formData.append("file", selectedFile);
    if (message) formData.append("message", message);

    const response = await fetch("https://llm-api-app.onrender.com/rag-chat", {
      method: "POST",
      body: formData,
      headers: {
        "accept": "application/json",
      },
    });

    if (!response.ok) throw new Error("Error en la API");

    const data = await response.json();
    chatBox.lastChild.remove();
    appendMessage("bot", data.response || "✅ Archivo procesado correctamente.");
  } catch (error) {
    chatBox.lastChild.remove();
    appendMessage("bot", "⚠️ Error al conectar con el servidor.");
    console.error(error);
  }

  selectedFile = null;
  fileInput.value = "";
}

function appendMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender === "user" ? "user-message" : "bot-message");
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
