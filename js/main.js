
// El usuario carga los puntos de cada ronda y el simulador los suma.

const TOTAL_RONDAS = 3;

let puntajeTotal = 0;
let rango = "";

alert("Bienvenido/a al contador de puntos.\nVas a cargar los puntos de " + TOTAL_RONDAS + " rondas.");

// Bucle: pide los puntos de cada ronda
for (let ronda = 1; ronda <= TOTAL_RONDAS; ronda++) {
    const puntos = Number(prompt("Ronda " + ronda + ": ¿cuántos puntos hiciste?"));


    // Evalúa el dato ingresado
    // Si el dato no es un número, suma 0 puntos y muestra un mensaje de alerta pasando a la siguiente ronda.

    if (isNaN(puntos)) {
        alert("Eso no es un número. La ronda " + ronda + " suma 0 puntos.");
        console.log("Ronda " + ronda + ": dato inválido, suma 0.");
    } else {
        puntajeTotal = puntajeTotal + puntos;
        console.log("Ronda " + ronda + ": " + puntos + " puntos. Acumulado: " + puntajeTotal);
    }

     // Si ingresa numero, lo suma al puntaje total y muestra un mensaje en la consola con el puntaje de la ronda y el acumulado.
     
}

// Calcula el rango final según el puntaje total
if (puntajeTotal >= 200) {
    rango = "ORO";
} else if (puntajeTotal >= 100) {
    rango = "PLATA";
} else {
    rango = "BRONCE";
}

console.log("Puntaje total: " + puntajeTotal);
console.log("Rango obtenido: " + rango);

alert("Puntaje total: " + puntajeTotal + "\nRango obtenido: " + rango);

// Se puede ver todo mediante la consola del navegador
