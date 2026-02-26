
/* Función procesarSerie
 Lee el input, valida, calcula
 y finalmente mouestra los resultados en pantalla. */
function procesarSerie() {
    const divResultado = document.getElementById("resultado");

    // Leer el valor ingresado por el usuario y convertirlo a número.
    const valorTexto = document.getElementById("n").value;
    const valorNum   = parseFloat(valorTexto);

    // Validaciones:
    // isNaN devuelve true si el texto no puede interpretarse como número.
    if (valorTexto === "" || isNaN(valorNum)) {
        mostrarError(divResultado, "Error: debes ingresar un valor numérico.");
        return; // Salimos de la función si hay error
    }

    // Un número es entero si al restarle su parte entera el resultado es 0.
    if (valorNum !== Math.floor(valorNum)) {
        mostrarError(divResultado, "Error: el número debe ser entero (sin decimales).");
        return;
    }

    // Valida si es es mayor que 0
    if (valorNum <= 0) {
        mostrarError(divResultado, "Error: el número debe ser mayor que cero.");
        return;
    }

    // Si pasó las tres validaciones, ya podemos trabajar con él como entero
    const n = parseInt(valorNum, 10);

    /* Construir la serie y calcular la suma de los números del 1 al n.
       Usamos un array para acumular cada número de la serie.
       Recorremos desde 1 hasta n con un ciclo for. */
    let suma  = 0;
    let serie = []; // Arreglo que irá guardando los números

    for (let i = 1; i <= n; i++) {
        serie.push(i);  // Agregamos el número actual a la serie
        suma += i;      // Acumulamos la suma
    }

    // Un número es par si el residuo de dividirlo entre 2 es 0.
    // El operador % devuelve el residuo de la división.
    const paridad = (n % 2 === 0) ? "par" : "impar";

    // Mostrar los resultados
    // Construimos el HTML del resultado concatenando los datos.
    divResultado.classList.remove("error");
    divResultado.innerHTML =
        "<p>Serie del 1 al " + n + ":</p><br>" +
        serie.join(" , ") +
        "<br><br>" +
        "<p>Suma total:</p> " + suma +
        "<br>" +
        "<p>El número " + n + " es:</p> " + paridad;
}

/* Función mostrarError
   Escribe un mensaje de error en el div de resultado y le
   aplica la clase css "error" para que aparezca en rojo. */
function mostrarError(div, mensaje) {
    div.classList.add("error");
    div.innerHTML = mensaje;
}

/* Función limpiar
   Borra el campo de entrada y el resultado para dejar
   la página en su estado inicial.
*/
function limpiar() {
    document.getElementById("n").value          = "";
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("resultado").classList.remove("error");
}