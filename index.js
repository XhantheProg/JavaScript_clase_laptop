let nombre = "Shrek";

console.log("Hola, " + nombre + "!");


let nombre2 = 'Fiona';

console.log(`Hola, ${typeof(nombre2)}!`);

let suma = 2 + '2'; 
console.log(suma);


// interaccion con la funcion alert. alert es una funcion que muestra un cuadro de dialogo

alert('Hola, ' + nombre + '!');

// interaccion con la funcion prompt. prompt es una funcion que muestra un cuadro de dialogo con un campo de texto en la que el usuario puede escribir
let name = window.prompt("What is your name?", "John Doe");
name = name ? name : "anonymous";
 
let age = prompt("Hello " + name + " how old are you?");
alert(name + " is " + age + " years old");



alert("Hello, World!")
window.alert("Hello, World! for the second time"); //window es el objeto global en los navegadores
 
alert(4 * 7);
alert(true);
 
alert("text 1", "text 2"); // only "text 1" will be displayed


//confirm es una funcion que muestra un cuadro de dialogo con dos botones: Aceptar y Cancelar

let decision = window.confirm("Is it OK?");
console.log(decision);

// ejemplo con confirm 
let remove = confirm("Remove all data?");
let message = remove ? console.log("Deleting Data") : "Cancelled"
 
console.log(message);



