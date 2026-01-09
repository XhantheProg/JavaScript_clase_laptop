
//funciones son bloques de código que se pueden reutilizar y ejecutar cuando se les llama.
let temperatures;
let sum;
let meanTemp;
function getMeanTemp() {
     sum = 0;
     for (let i = 0; i < temperatures.length; i++) {
         sum += temperatures[i];
     }
     meanTemp = sum / temperatures.length;    
}

//Funciones de llamada

let temperatures1;
let sum1;
let meanTemp1;
function getMeanTemp() {
     sum1 = 0;
     for (let i = 0; i < temperatures1.length; i++) {
      sum1 += temperatures1[i];
     }
     meanTemp1 = sum1 / temperatures1.length; 
}
temperatures1 = [12, 12, 11, 11, 10, 9, 9, 10, 12, 13, 15, 18, 21, 24, 24, 23, 25, 25, 23, 21, 20, 19, 17, 16];
getMeanTemp();
console.log(`mean: ${meanTemp1}`); // -> mean: 16.666666666666668 sale eso porque es un promedio
temperatures1 = [17, 16, 14, 12, 10, 10, 10, 11, 13, 14, 15, 17, 22, 27, 29, 29, 27, 26, 24, 21, 19, 18, 17, 16];
getMeanTemp();
console.log(`mean: ${meanTemp1}`); // -> mean: 18.083333333333332


// callbacks es una funcion que se pasa a otra funcion como argumento y se ejecuta despues de que se 
// complete alguna operacion asincronica

function fetchData(callback) {
    setTimeout(() => {
        const data = { name: 'John', age: 30 };
        callback(data);
    }, 2000);
}

//settimeout y setinterval

fetchData((data) => {
    console.log('Datos recibidos:', data);
});

//setInterval ejecuta una funcion repetidamente con un intervalo de tiempo especifico

let count = 0;
const intervalId = setInterval(() => {
    count++;
    console.log(`Contador: ${count}`);
    if (count === 5) {
        clearInterval(intervalId); //detener el intervalo despues de 5 ejecuciones
    }
}, 1000); //ejecutar cada 1 segundo

//setTimeout ejecuta una funcion una vez despues de un retraso especifico

setTimeout(() => {
    console.log('Esto se muestra despues de 3 segundos');
}, 3000); //ejecutar despues de 3 segundos



//funcion flecha es como un returno rapido de una funcion anonima

const sumar = (a, b) => a + b;
console.log(sumar(5, 3)); // -> 8

const saludar = nombre => `Hola, ${nombre}!`;
console.log(saludar('Ana')); // -> Hola, Ana!

const numeros = [1, 2, 3, 4, 5];
const cuadrados = numeros.map(n => n * n);
console.log(cuadrados); // -> [1, 4, 9, 16, 25]