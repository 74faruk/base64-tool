const textInput = document.getElementById("textInput");
const base64Input = document.getElementById("base64Input");
const swapBtn = document.getElementById("swapBtn");
const statusText = document.getElementById("statusText");

function encode(text) {
  const bytes = new TextEncoder().encode(text);
  const binary = String.fromCharCode(...bytes);
  return btoa(binary);
}

function decode(base64) {
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function syncFromText() {
  statusText.textContent = "";
  base64Input.value = encode(textInput.value);
}

function syncFromBase64() {
  statusText.textContent = "";
  try {
    textInput.value = decode(base64Input.value.trim());
  } catch (err) {
    statusText.textContent = "Ungültiges Base64 — kann nicht dekodiert werden.";
  }
}

textInput.addEventListener("input", syncFromText);
base64Input.addEventListener("input", syncFromBase64);

swapBtn.addEventListener("click", () => {
  const tmp = textInput.value;
  textInput.value = base64Input.value;
  base64Input.value = tmp;
});

syncFromText();
