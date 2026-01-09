const alumnos = [
    {
        nombre: "Juan",

        edad: 20
    },
    {
        nombre: "María",

        edad: 23
    }
]

alumnos.map(alumno => { //se usa el arrow function dentro del map para recorrer el array o retornar un nuevo array
    console.log(`El nombre del alumno es: ${alumno.nombre} y su edad es: ${alumno.edad}`);
});

//el map retorna un nuevo array, por lo que se puede guardar en una variable
const nombresAlumnos = alumnos.map(alumno => alumno.nombre);

console.log(nombresAlumnos);


const nuevoalumnos= alumnos.map((alumnos) => { //se pueden usar paréntesis si hay más de un parámetro
    return {
        ...alumnos, //spread operator para copiar las propiedades del objeto original
    }
})

//usando map para crear un nuevo array con las edades de los alumnos incrementadas en 1
const edadesIncrementadas = alumnos.map(alumno => alumno.edad + 1);

console.log(edadesIncrementadas);

//usando map para crear un nuevo array de objetos con una propiedad adicional
const alumnosConCurso = alumnos.map(alumno => {
    return {
        ...alumno, //spread operator para copiar las propiedades del objeto original
        curso: "Matemáticas"
    }
});

console.log(alumnosConCurso);

//usando map para transformar el array de alumnos en un array de strings con su información
const infoAlumnos = alumnos.map(alumno => `Nombre: ${alumno.nombre}, Edad: ${alumno.edad}`);

console.log(infoAlumnos);

//usando map para crear un array de objetos con el nombre en mayúsculas
const alumnosMayusculas = alumnos.map(alumno => {
    return {
        nombre: alumno.nombre.toUpperCase(),
        edad: alumno.edad
    }
});

console.log(alumnosMayusculas);

//usando map para calcular el promedio de edad de los alumnos
const edades = alumnos.map(alumno => alumno.edad); //en tema de lectura se puede usar map para extraer una propiedad 
//                                                  de un array de objetos y se usa las arrow functions para mayor simplicidad
//se veria asi sin arrow functions:
//const edades = alumnos.map(function(alumno) {
//    return alumno.edad;
//});
const sumaEdades = edades.reduce((acumulador, edad) => acumulador + edad, 0); //reduce para sumar todas las edades, 
// acumulador inicia en 0 acumulador es la suma parcial y edad es el valor actual del array y el 0 es el valor inicial del acumulador
const promedioEdad = sumaEdades / alumnos.length;

console.log(`El promedio de edad de los alumnos es: ${promedioEdad}`);

//usando map para crear un array de objetos con una propiedad que indique si el alumno es mayor de edad
const alumnosMayorEdad = alumnos.map(alumno => {
    ( {
        nombre: alumno.nombre,
        edad: alumno.edad,
        esMayorDeEdad: alumno.edad >= 18 // se puede usar un if? si, pero es más sencillo usar una expresión booleana
    })
});

console.log(alumnosMayorEdad);

//usando map para crear un array de objetos con el nombre y la longitud del nombre
const alumnosConLongitudNombre = alumnos.map(alumno => {
    return {
        nombre: alumno.nombre,
        longitudNombre: alumno.nombre.length
    }
});

console.log(alumnosConLongitudNombre);

//usando map para crear un array de objetos con el nombre invertido
const alumnosNombreInvertido = alumnos.map(alumno => {
    return {
        nombre: alumno.nombre.split('').reverse().join(''),  //split convierte el string en un array de caracteres, 
        // reverse invierte el array y join une el array en un string las comillas vacías son para que no haya separador 
        // entre los caracteres
        edad: alumno.edad
    }
});

console.log(alumnosNombreInvertido);

//usando map para crear un array de objetos con una propiedad que indique si el nombre contiene la letra 'a'
const alumnosConLetraA = alumnos.map(alumno => {
    return {
        nombre: alumno.nombre,
        edad: alumno.edad,
        contieneLetraA: alumno.nombre.toLowerCase().includes('a') //toLowerCase para que no importe si es mayúscula o 
        // minúscula, upcase también funcionaría pero habría que checar ambas
    }
});

console.log(alumnosConLetraA);

//usando map para crear un array de objetos con el nombre y la edad en meses
const alumnosEdadEnMeses = alumnos.map(alumno => {
    return {
        nombre: alumno.nombre,
        edadEnMeses: alumno.edad * 12
    }
});

console.log(alumnosEdadEnMeses);

//usando map para crear un array de objetos con el nombre y si la edad es par o impar
const alumnosEdadParImpar = alumnos.map(alumno => {
    return {
        nombre: alumno.nombre,
        edad: alumno.edad,
        esEdadPar: alumno.edad % 2 === 0
    }
});

console.log(alumnosEdadParImpar); 

//EN RESUMEN map es un método de los arrays en JavaScript que permite transformar cada elemento de un array 
// aplicando una función a cada uno de ellos y retornando un nuevo array con los resultados. Es muy útil para 
// crear nuevos arrays basados en los datos existentes, realizando operaciones como modificaciones, filtrados o 
// extracciones de propiedades específicas.