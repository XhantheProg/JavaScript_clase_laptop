//average en una funcion es una funcion que calcula el promedio de un array de numeros

function average(arr) {
    const total = arr.reduce((acc, curr) => acc + curr, 0); //reduce para sumar todos los elementos del array
    return total / arr.length; //dividir la suma entre la cantidad de elementos
}

const numeros = [10, 20, 30, 40, 50];
const promedio = average(numeros);
console.log(`El promedio es: ${promedio}`);
        contieneLetraA: alumno.nombre.toLowerCase().includes('a') //toLowerCase para que no importe mayusculas o minusculas
   
console.log(alumnosConLetraA);


//largest en una funcion es una funcion que encuentra el numero mas grande en un array de numeros

function largest(arr) {
    return arr.reduce((max, curr) => (curr > max ? curr : max), arr[0]); //reduce para encontrar el numero mas grande
}

const numeros2 = [10, 5, 8, 20, 15];
const mayor = largest(numeros2);
console.log(`El numero mas grande es: ${mayor}`);