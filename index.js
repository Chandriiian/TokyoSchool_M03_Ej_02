let radioPantalla = prompt("Introduce el radio de la esfera:");

// Convertimos el texto introducido a un numero decimal
let radio = parseFloat(radioPantalla);

// Guardamos la formula
const formula = "4/3 * π * radio^3";

// Definimos la funcion para calcular el volumen usando el radio
function calcularVolumen(r) {
    return (4 / 3) * Math.PI * (r ** 3);
}

// Obtenemos el volumen llamando a nuestra funcion
let resultado = calcularVolumen(radio);

// Redondeamos el resultado final a dos decimales
let resultadoRedondeado = resultado.toFixed(2);

// Creamos el mensaje final con el formato requerido
let mensajeFinal = `El volumen de la esfera se calcula con la formula <strong> ${formula}</strong>; por lo  tanto una esfera de radio ${radio} tiene un volumen de <strong>${resultadoRedondeado}</strong>`;

// Mostramos la salida en la consola del navegador
console.log(mensajeFinal);

// Inyectamos los resultados directamente dentro de los divs del HTML
document.getElementById("esfera").innerHTML = "<p><strong>Radio introducido:</strong> " + radio + " cm</p>";
document.getElementById("mensaje").innerHTML = "<p>" + mensajeFinal + "</p>";