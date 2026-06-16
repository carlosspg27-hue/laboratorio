console.log("bienvenidos a java scrip"). 

const nombre = "Ana";

edad = 19;

console.log(nombre); //Ana
console.log(edad); //19 

const valor1 = 1;
 let edad = 18;
 edad = 30;
 const texto = "JavaScript";
 let flag_menor_edad = true;
 
 console.log(edad);
 console.log(valor1);
console.log(typeof valor1);
 console.log(typeof texto);
console.log(typeof flag_menor_edad);
 console.log(saludar());
console.log(typeof saludar());

 let valor2 = 100

 valor2 = valor2 + 100;
 valor2 += 100;
 
 function saludar(){
    salida = "Hola";
    return salida;
 }


const precioTexto = "15000";
const total = precioTexto * 3;
 console.log(total);

 const producto = "  teclado gamer  ";

producto.trim();        // "teclado gamer"
producto.toUpperCase(); // "  TECLADO GAMER  "
producto.includes("gamer"); // true
producto.trim().slice(0, 7); // "teclado"

const tecnologias = ["HTML", "CSS", "JavaScript"];

console.log(tecnologias[0]);    // HTML
console.log(tecnologias.length); // 3
console.log(tecnologias.includes("JavaScript")); // true

const producto = {
    nombre: "Teclado",
    precio: 120000,
    disponible: true
  };
  
  console.log(producto.nombre);
  console.log(producto.precio);
  console.log(producto.disponible);

  function calcularTotal(precio, cantidad) {
    return precio * cantidad;
  }
  
  const totalCalculado = calcularTotal(50000, 2);
  console.log(totalCalculado); // 100000

l<