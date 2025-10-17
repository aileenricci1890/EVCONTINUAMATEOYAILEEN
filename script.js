
 /* ==========================================================
   Deporte Urbano - script.js
   Carrito visual con contador dinámico
========================================================== */

let carrito = [];

// ==========================================================
// Cargar datos guardados del carrito
// ==========================================================
document.addEventListener("DOMContentLoaded", () => {
  const guardado = localStorage.getItem("carrito");
  if (guardado) carrito = JSON.parse(guardado);

  // Detectar clics en botones de "Agregar al carrito"
  const botones = document.querySelectorAll(".agregar-carrito");
  botones.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const producto = e.target.closest(".producto");
      const nombre = producto.dataset.nombre;
      const precio = parseFloat(producto.dataset.precio);

      carrito.push({ nombre, precio });
      localStorage.setItem("carrito", JSON.stringify(carrito));

      mostrarToast(`${nombre} agregado al carrito 🛍️`);
      actualizarCarritoUI();
    });
  });

  // Detectar clic en ícono del carrito
  const linkCarrito = document.getElementById("carrito-link");
  if (linkCarrito) {
    linkCarrito.addEventListener("click", (e) => {
      e.preventDefault();
      toggleCarrito();
    });
  }

  crearCarritoUI();
  crearContadorCarrito();
  actualizarCarritoUI();
});

// ==========================================================
// Crear estructura HTML del carrito visual
// ==========================================================
function crearCarritoUI() {
  const overlay = document.createElement("div");
  overlay.id = "carrito-overlay";
  overlay.innerHTML = `
    <div class="carrito-contenedor">
      <h2>🛒 Tu Carrito</h2>
      <div id="lista-carrito"></div>
      <p id="total-carrito">Total: Bs 0.00</p>
      <div class="carrito-botones">
        <button id="vaciar-carrito">Vaciar</button>
        <button id="cerrar-carrito">Cerrar</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  document.getElementById("cerrar-carrito").addEventListener("click", toggleCarrito);
  document.getElementById("vaciar-carrito").addEventListener("click", vaciarCarrito);
}

// ==========================================================
// Crear el contador (badge) sobre el ícono del carrito
// ==========================================================
function crearContadorCarrito() {
  const linkCarrito = document.getElementById("carrito-link");
  if (!linkCarrito) return;

  const badge = document.createElement("span");
  badge.id = "contador-carrito";
  badge.textContent = carrito.length;
  linkCarrito.style.position = "relative";
  linkCarrito.appendChild(badge);
}

// ==========================================================
// Actualizar contenido visual del carrito
// ==========================================================
function actualizarCarritoUI() {
  const lista = document.getElementById("lista-carrito");
  const totalElemento = document.getElementById("total-carrito");
  const contador = document.getElementById("contador-carrito");

  if (contador) contador.textContent = carrito.length;

  if (!lista) return;

  lista.innerHTML = "";

  if (carrito.length === 0) {
    lista.innerHTML = "<p class='vacio'>Tu carrito está vacío 🧺</p>";
    totalElemento.textContent = "Total: Bs 0.00";
    return;
  }

  let total = 0;
  carrito.forEach((item, index) => {
    total += item.precio;
    const div = document.createElement("div");
    div.classList.add("item-carrito");
    div.innerHTML = `
      <span>${index + 1}. ${item.nombre}</span>
      <span>Bs ${item.precio.toFixed(2)}</span>
    `;
    lista.appendChild(div);
  });

  totalElemento.textContent = `Total: Bs ${total.toFixed(2)}`;
}

// ==========================================================
// Mostrar/Ocultar carrito visual
// ==========================================================
function toggleCarrito() {
  const overlay = document.getElementById("carrito-overlay");
  overlay.classList.toggle("activo");
}

// ==========================================================
// Vaciar carrito
// ==========================================================
function vaciarCarrito() {
  if (confirm("¿Deseas vaciar tu carrito?")) {
    carrito = [];
    localStorage.removeItem("carrito");
    actualizarCarritoUI();
  }
}

// ==========================================================
// Toast visual (mensaje flotante)
// ==========================================================
function mostrarToast(mensaje) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = mensaje;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add("mostrar"), 10);
  setTimeout(() => {
    toast.classList.remove("mostrar");
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}
