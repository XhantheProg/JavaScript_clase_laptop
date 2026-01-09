//while es una estructura de control que permite ejecutar un bloque de código repetidamente mientras una condición sea verdadera.let n = 0;
let n = 0;

while(n < 91) {
    console.log(n); // -> 0, 10, 20, 30, 40, 50, 60, 70, 80, 90
    n += 10;
}


//ejemplo se trata de un bucle que se ejecuta hasta que el usuario decide detenerlo mediante una confirmación.

let isOver = false;
let counter = 1;

while (!isOver) {
    let continueLoop = confirm(`[${counter}] Continue the loop?`);
    
    // operador ternario simplificado
    isOver = continueLoop ? false : (console.log("acción cancelada"), true);

    counter++;
}

