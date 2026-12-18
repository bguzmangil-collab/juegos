// ============================================
// CARRITO DE COMPRAS SIMPLE - GAMESTORE
// ============================================

// Variables que guardan la cantidad y el total de las compras.
let cantidadProductos = 0;
let totalCompra = 0;

// Seleccionamos los elementos HTML donde mostraremos los resultados.
const cantidadCarrito = document.getElementById("cantidadCarrito");
const totalCarrito = document.getElementById("totalCarrito");

// Obtenemos todos los botones que tienen la clase btn-comprar.
const botonesComprar = document.querySelectorAll(".btn-comprar");

// Recorremos cada botón y esperamos el clic del usuario.
botonesComprar.forEach((boton) => {
  boton.addEventListener("click", () => {

    // Leemos el nombre y el precio guardados en los atributos data del botón.
    const nombreJuego = boton.dataset.juego;
    const precioJuego = Number(boton.dataset.precio);

    // Actualizamos la cantidad de productos y el monto acumulado.
    cantidadProductos++;
    totalCompra += precioJuego;

    // Mostramos los nuevos valores en la página.
    cantidadCarrito.textContent = cantidadProductos;
    totalCarrito.textContent = "Bs " + totalCompra.toFixed(2);

    // Cambiamos temporalmente el texto y el color del botón.
    const textoOriginal = boton.innerHTML;
    boton.innerHTML = '<i class="bi bi-check-circle"></i> Agregado';
    boton.classList.remove("btn-purple");
    boton.classList.add("btn-success");
    boton.disabled = true;

    // Informamos al usuario qué juego agregó y el total acumulado.
    alert(
      "¡Producto agregado al carrito!\n\n" +
      "Videojuego: " + nombreJuego + "\n" +
      "Precio: Bs " + precioJuego.toFixed(2) + "\n" +
      "Cantidad de productos: " + cantidadProductos + "\n" +
      "Total acumulado: Bs " + totalCompra.toFixed(2)
    );

    // Después de 1.5 segundos, el botón vuelve a su estado original.
    setTimeout(() => {
      boton.innerHTML = textoOriginal;
      boton.classList.remove("btn-success");
      boton.classList.add("btn-purple");
      boton.disabled = false;
    }, 1500);
  });
});
