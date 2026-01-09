// do while es una estructura de control que ejecuta un bloque de código al menos una vez y 
// luego repite la ejecución mientras una condición sea verdadera.

let count = 0;

do {
    console.log(count); // -> 0, 1, 2, 3, 4
    count++;
} while (count < 5);

// ejemplo con while do while

let result = '';
let i = 0;

do {
    i += 1;
    result += i + ' ';
} while (i < 5);

console.log(result); // "1 2 3 4 5 "


//ejemplo de do while que solicita al usuario ingresar un número mayor que 10.

let userNumber;

do {
    userNumber = parseInt(prompt("Please enter a number greater than 10:"), 10); // parseInt convierte la cadena ingresada en un número entero
} while (isNaN(userNumber) || userNumber <= 10); // isNaN verifica si el valor no es un número

console.log("You entered: " + userNumber);