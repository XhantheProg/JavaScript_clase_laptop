// try es una estructura de control que permite manejar errores en JavaScript, permitiendo ejecutar 
// código que podría lanzar excepciones y capturarlas si ocurren.
//catch se utiliza para manejar el error que se lanza en el bloque try.
//finally se ejecuta siempre, independientemente de si se lanzó una excepción o no.

function dividir(num1, num2) {
    try {
        if (num2 === 0) {
            throw new Error('No se puede dividir por cero');
        }
        const resultado = num1 / num2;
        console.log(`El resultado de la división es: ${resultado}`);
    } catch (error) {
        console.error(`Error: ${error.message}`); //erro.message muestra solo el mensaje del error
    } finally {
        console.log('Operación de división finalizada.');
    }
}

dividir(10, 2); // Ejemplo sin error
dividir(10, 0); // Ejemplo con error

// En resumen, try, catch y finally son estructuras de control en JavaScript que permiten manejar errores 
// de manera efectiva, asegurando que el programa pueda continuar ejecutándose incluso cuando ocurren excepciones.