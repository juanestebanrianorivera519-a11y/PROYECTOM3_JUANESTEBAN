// Crea un objeto "mensaje" con el formato que usará toda la app
export function createMessage(role, text) {
  return { role, text: String(text).trim() };
}

// Dice si un texto sirve para enviarse (no vacío, no solo espacios)
export function isValidMessage(text) {
  return typeof text === "string" && text.trim().length > 0;
}
