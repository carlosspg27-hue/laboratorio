// ==========================================
// PASO 2: Verificar conexión
// ==========================================
console.log("--- Archivo main.js conectado correctamente ---");

// ==========================================
// PASO 7: Creación de Funciones (Requerimientos 16 y 17)
// ==========================================
// Función para calcular el subtotal
function calcularSubtotal(precio, cantidad) {
    return precio * cantidad;
}

// Función para calcular el total final
function calcularTotal(subtotal, descuento) {
    return subtotal - descuento;
}

// ==========================================
// PASO 3 y 6: Datos básicos, Arrays y Objetos (Req 5, 6, 12 y 14)
// ==========================================
// Array de categorías (Requerimiento 12)
const categoriasProducto = ["Periféricos", "Gamer", "Accesorios"];

// Objeto producto que agrupa los datos (Requerimiento 14)
const producto = {
    nombre: "   teclado gamer   ", // Con espacios a los lados adrede para el Paso 5
    precio: 120000,
    cantidad: 2,
    descuento: 10000,
    disponible: true,
    categorias: categoriasProducto
};

// ==========================================
// PASO 4: Calcular valores usando las funciones
// ==========================================
// Usamos las propiedades del objeto dentro de las funciones
const subtotal = calcularSubtotal(producto.precio, producto.cantidad);
const totalFinal = calcularTotal(subtotal, producto.descuento);

// ==========================================
// PASO 5: Trabajar con cadenas (Req 9, 10 y 11)
// ==========================================
// Limpiar espacios en blanco (trim)
const nombreLimpio = producto.nombre.trim();

// Convertir a mayúsculas
const nombreMayusculas = nombreLimpio.toUpperCase();

// Validar si contiene la palabra clave 'gamer' (en minúsculas para asegurar coincidencia)
const tienePalabraClave = nombreLimpio.toLowerCase().includes("gamer");

// ==========================================
// PASO 8: Mostrar resumen final en consola (Req 13, 15 y 18)
// ==========================================
console.log("========== RESUMEN DE COMPRA ==========");
console.log("Producto: " + nombreMayusculas);
console.log("Precio unitario: $" + producto.precio);
console.log("Cantidad: " + producto.cantidad);
console.log("Subtotal: $" + subtotal);
console.log("Descuento: $" + producto.descuento);
console.log("Total a pagar: $" + totalFinal);
console.log("Producto disponible: " + producto.disponible);
console.log("Contiene palabra clave 'gamer': " + tienePalabraClave);

console.log("---------------------------------------");
// Requerimiento 13: Mostrar primera categoría y total de categorías
console.log("Primera categoría del producto: " + producto.categorias[0]);
console.log("Cantidad total de categorías: " + producto.categorias.length);

// ==========================================
// PASO 9 / MINI RETO: Validación de envío gratis
// ==========================================
console.log("---------------------------------------");
// Si el total es >= 200000 y el producto está disponible
if (totalFinal >= 200000 && producto.disponible === true) {
    console.log("🚚 ¡Aplica envío gratis!");
} else {
    console.log("❌ No aplica para envío gratis.");
}
console.log("=======================================");