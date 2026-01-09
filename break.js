// break es una instrucción que se utiliza para salir de un bucle o una estructura de control antes de que haya terminado su ejecución normal.

// ejemplo de break en un bucle for

for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break; // sale del bucle cuando i es igual a 5
    }
    console.log(i); // -> 0, 1, 2, 3, 4
}

// ejemplo de break en un bucle while

let i = 0;
// An infinite loop
while (true){
    console.log(i);
    i++;
    if (i >= 5) {
        break;
    }
}
 
console.log(`Exited the loop with a break (${i}).`);
