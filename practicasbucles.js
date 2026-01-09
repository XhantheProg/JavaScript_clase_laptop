//ejercicios 1 de 100 a 0

for(let i=100; i>=0; i-=10){
    console.log(i);
}

//ejercicio 2 de 0 a 100 numeros pares

for(let i=0; i<=100; i+=2){
    console.log(i);
}


let upperLimit = Number(prompt("Ingrese el límite superior"));
let lowerLimit = Number(prompt("Ingrese el límite inferior"));

if (!Number.isNaN(upperLimit) && !Number.isNaN(lowerLimit) && upperLimit > lowerLimit) {
    for (let i = upperLimit; i >= lowerLimit; i -= 10) {
        console.log(i);
    }
}else {
    console.log("Por favor ingrese límites válidos. El límite superior debe ser mayor que el límite inferior.");
}


//wjwmplo 3 un programa que primero escriba todos estos números en la consola, luego solo aquellos que sean pares (pista: el resto de dividir un número par por 2 es igual a 0), luego solo aquellos que sean mayores que 10 y al mismo tiempo menores que 60.

let números = [21, 45, 100, 12, 11, 78, 61, 4, 39, 22];
console.log("Todos los números:");
for (let i = 0; i < números.length; i++) {
    console.log(números[i]);
}

console.log("Números pares:");
for (let i = 0; i < números.length; i++) {
    if (números[i] % 2 === 0) {
        console.log(números[i]);
    }
}

console.log("Números mayores que 10 y menores que 60:");
for (let i = 0; i < números.length; i++) {
    if (números[i] > 10 && números[i] < 60) {
        console.log(números[i]);
    }
}

//Escriba un programa usando un bucle que le pedirá al usuario el nombre de la película 
// (primer mensaje) y su calificación www.imdb.com (segundo mensaje). El programa le permitirá 
// ingresar tantas películas como desee en la matriz de películas. Cada elemento de la matriz será un objeto, 
// que constará de dos campos: título e imdb. La entrada se completa si el usuario presiona Cancelar en el cuadro 
// de diálogo del mensaje. Luego, el programa debe imprimir primero en la consola todas las películas que tengan 
// una calificación inferior a 7, luego aquellas cuya calificación sea mayor o igual a 7. Escriba el nombre de la 
// película y su calificación uno al lado del otro

let movies = [];
let isEntering = true;

while (isEntering) {
    let title = prompt("Enter the movie title (or press Cancel to finish):");
    if (title === null) {
        isEntering = false;
        break;
    }
    let imdb = parseFloat(prompt("Enter the IMDb rating for " + title + ":"));
    if (!isNaN(imdb)) {
        movies.push({ title: title, imdb: imdb });
    } else {
        console.log("Invalid rating. Please enter a number.");
    }
}

console.log("Movies with IMDb rating below 7:");
for (let i = 0; i < movies.length; i++) { //movies.length es la longitud del arreglo movies
    if (movies[i].imdb < 7) {
        console.log(movies[i].title + " - " + movies[i].imdb);
    }
}

console.log("Movies with IMDb rating 7 or above:");
for (let i = 0; i < movies.length; i++) {
    if (movies[i].imdb >= 7) {
        console.log(movies[i].title + " - " + movies[i].imdb);
    }
}