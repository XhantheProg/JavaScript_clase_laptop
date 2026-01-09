

function mensaje () {
    console.log("Hola mundo");
}
mensaje();

// Arrow function
const mensajeFlecha = () => {
    console.log("Hola desde la función flecha");
}

mensajeFlecha();

// Arrow function con un parámetro
const saludar = nombre => {
    console.log(`Hola, ${nombre}`);
}

saludar("Carlos");

// Arrow function con múltiples parámetros
const sumar = (a, b) => {
    return a + b;
}

console.log(sumar(5, 3));

// Arrow function con retorno implícito
const multiplicar = (a, b) => a * b;

console.log(multiplicar(4, 2));

// Arrow function con un solo parámetro y retorno implícito
const elevarAlCuadrado = num => num * num;

console.log(elevarAlCuadrado(6));

// Uso de arrow functions con métodos de arrays
const numeros = [1, 2, 3, 4, 5];

// Usando map para crear un nuevo array con los números al cuadrado
const cuadrados = numeros.map(num => num * num); //map es un método que crea un nuevo array con los 
                                                 // resultados de la función aplicada a cada elemento
console.log(cuadrados);

// Usando filter para obtener solo los números pares
const pares = numeros.filter(num => num % 2 === 0);
console.log(pares);

// Usando reduce para sumar todos los números
const sumaTotal = numeros.reduce((acumulador, num) => acumulador + num, 0);
console.log(sumaTotal);