function mufuncioncallback (valor1,valor2,funcionrecibida){
    return funcionrecibida(valor1,valor2);
}

const resultado = mufuncioncallback (5,3,function(a,b){
    return a + b;
});

console.log (resultado);

const resultado2 = mufuncioncallback (10,4,(a,b) => a * b); //usando arrow function como callback
console.log (resultado2);

const nombres = ["Luis","Ana","Pedro","Maria"];

nombres.forEach(function(nombre){
    console.log(`Hola, ${nombre}`);
});

nombres.forEach(nombre => console.log(`Hola de nuevo, ${nombre}`)); //usando arrow function como callback

const numeros = [1,2,3,4,5];

const cuadrados = numeros.map(function(num){
    return num * num;
});

console.log(cuadrados);

const cuadradosFlecha = numeros.map(num => num * num); //usando arrow function como callback
console.log(cuadradosFlecha);

//callback es una funcion que se envian como parametro a otra funcion y se ejecuta dentro de esa funcion

function procesarArray(arr, callback) { //arr es el array que se va a procesar, callback es la funcion que se va a 
// aplicar a cada elemento
    const resultado = [];
    for (let i = 0; i < arr.length; i++) {
        resultado.push(callback(arr[i]));
    }
    return resultado;
}

const numerosDoblados = procesarArray([1, 2, 3, 4], function(num) {
    return num * 2;
});

console.log(numerosDoblados);

const numerosTriplicados = procesarArray([1, 2, 3, 4], num => num * 3); //usando arrow function como callback
console.log(numerosTriplicados);


//EN RESUMEN LAS FUNCIONES CALLBACK SON FUNCIONES QUE SE PASAN COMO ARGUMENTOS A OTRAS FUNCIONES Y 
// SE EJECUTAN DENTRO DE ESA FUNCION. LAS FUNCIONES FLECHA SON UNA SINTAXIS MAS CORTA PARA ESCRIBIR FUNCIONES ANONIMAS Y 
// SON MUY UTILIZADAS COMO CALLBACKS DEBIDO A SU SINTAXIS CONCISA.


//ejemplo nuevo con callback

const alumnos = [
    { nombre: 'Luis', edad: 20 },
    { nombre: 'Ana', edad: 17 },
    { nombre: 'Pedro', edad: 22 },
    { nombre: 'Maria', edad: 16 }
];

//usando map para crear un array de objetos con los alumnos mayores de edad
const alumnosMayorEdad = alumnos.map(alumno => {
    return {
        nombre: alumno.nombre,
        esMayorEdad: alumno.edad >= 18
    }
});

//usando filter para obtener solo los alumnos mayores de edad
const alumnosFiltradosMayorEdad = alumnos.filter(alumno => alumno.edad >= 18);

console.log(alumnosFiltradosMayorEdad);