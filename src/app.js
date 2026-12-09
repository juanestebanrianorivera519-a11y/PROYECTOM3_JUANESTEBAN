import "./chat.js";
// Tabla de rutas: qué URL muestra qué sección del HTML
const routes = {
  "/home": "view-home",
  "/chat": "view-chat",
  "/about": "view-about",
};

const views = document.querySelectorAll("main > section");
const navLinks = document.querySelectorAll("nav a");

// Muestra la vista que corresponde a la ruta
function renderRoute(path) {
  // Si la ruta no existe (por ejemplo /src/index.html), usamos /home
  const currentPath = routes[path] ? path : "/home";
  const viewId = routes[currentPath];

  views.forEach((view) => {
    view.hidden = view.id !== viewId;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === currentPath);
  });
}

// Cambia la URL sin recargar y muestra la vista
function navigate(path) {
  if (path !== window.location.pathname) {
    history.pushState({}, "", path);
  }
  renderRoute(path);
}

// Intercepta clics en enlaces con data-link
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-link]");
  if (!link) return;

  event.preventDefault(); // evita la recarga normal del navegador
  navigate(link.getAttribute("href"));
});

// Botones atrás y adelante del navegador
window.addEventListener("popstate", () => {
  renderRoute(window.location.pathname);
});

// Al cargar la página, mostrar la vista de la URL actual
renderRoute(window.location.pathname);
