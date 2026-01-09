let saludo = 'Hola, bienvenido a nuestro sitio web' instanceof String; //instanceof es un operador que verifica si un objeto es una instancia de una clase específica
console.log(saludo);

//datos compuesto

let nombres = ['Ana', 'Luis', 'Carlos', 'Marta'];
console.log(nombres instanceof Array); //verifica si nombres es una instancia de Array

let nombre1 = nombres[0];
let nombre2 = nombres[1];

console.log(nombre1 instanceof String); //verifica si nombre1 es una instancia de String

//imprimir primer caracter de espacio 0 y se reemplaze a por A

console.log(nombre1.charAt(0).replace('A', 'a'));

console.log(nombre1);



//dato compuestos 

//arreglos
let frutas = ['Manzana', 'Banana', 'Cereza', 'Durazno']; //los arreglos en sistemas de gestion sirve para almacenar listas de datos relacionados
console.log(frutas[2]); //acceder a un elemento del arreglo por su indice

//listas
let vehiculos = new Array('Auto', 'Moto', 'Camioneta', 'Bicicleta'); //otra forma de crear un arreglo usando el constructor Array
console.log(vehiculos[1]); //acceder a un elemento del arreglo por su indice

//vectores

let paises = Array.of('Argentina', 'Brasil', 'Chile', 'Uruguay'); //crear un arreglo usando el metodo Array.of
console.log(paises[3]); //acceder a un elemento del arreglo por su indice

//objetos

let persona = {
    nombre: 'Juan',
    edad: 30,
    profesion: 'Desarrollador'
};

console.log(persona.nombre);

// funciones
let suma = (a, b) =>{ return a + b; }; //funcion flecha para sumar dos numeros con funcion de flecha
console.log(suma(5, 10)); //llamar a la funcion suma con argumentos 5 y 10  



hola = false;

try{
    hola
}catch(error){

    if (hola === false) {
        console.log('La variable hola no esta definida');
    }
    
}