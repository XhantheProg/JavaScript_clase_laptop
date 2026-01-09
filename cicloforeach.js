// for each en JavaScript es una estructura de control que permite iterar sobre los elementos de una colección, 
// como un array o un objeto iterable. A continuación, se muestra un ejemplo de cómo usar "forEach" con un array:
const students = ['Ana', 'Luis', 'Carlos', 'María']; //se usa const para declarar un array que no va a cambiar de referencia
console.log(students.length);

for (let i=0; i < students.length; i++) {
    console.log(students[i]);
}


students.forEach(function(item) {
    console.log(item);
});

students.forEach((student, index) => { //dentro del foreach podemos tener acceso al índice
    console.log(`${index + 1}: ${student}`);
});


const persona = [

    {

        persona: 'Juan',

        edad: 28
    },

    {

        persona: 'Ana',

        edad: 22
    }



]



const listadeclases = [];

persona.forEach(item=> { //se puede borrar los parentesis porque se unsa un parametro 
    listadeclases.push(`Nombre: ${item.persona}, Edad: ${item.edad}`); //se usa backticks para concatenar
});

console.log(`Su nombre es: ${persona.persona} y su edad es ${persona.edad}`); //no funciona porque listadeclases es un array y no tiene esas propiedades

while (listadeclases.length > 0) {
    console.log(listadeclases.shift()); //shift elimina el primer elemento del array y lo retorna
}


console.log(listadeclases);


const nombredeestudiante = [];

persona.forEach(function(persona) { //foreach recibe una función como parámetro
    nombredeestudiante.push(persona.persona);
});

console.log(nombredeestudiante);
