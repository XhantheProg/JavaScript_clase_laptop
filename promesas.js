/**
 * @fileoverview Módulo educativo sobre Promesas en JavaScript
 * 
 * Las Promesas son objetos que representan el resultado eventual (éxito o fracaso)
 * de una operación asincrónica. Son fundamentales para manejar código asincrónico
 * de forma legible y organizada.
 * 
 * @typedef {Object} Promise
 * @property {Function} then - Maneja la resolución exitosa de la promesa
 * @property {Function} catch - Maneja el rechazo de la promesa
 * @property {Function} finally - Se ejecuta siempre, sin importar el resultado
 * 
 * Estados de una Promesa:
 * - Pending (Pendiente): La operación aún está en curso
 * - Fulfilled (Cumplida): La operación se completó exitosamente
 * - Rejected (Rechazada): La operación falló
 * 
 * Teoría:
 * Las promesas fueron introducidas para resolver el "callback hell" (pirámide del doom),
 * permitiendo encadenar operaciones asincrónicas de manera más legible. Una promesa
 * es inmutable una vez resuelta o rechazada, garantizando comportamiento predecible.
 */

/**
 * Retorna una promesa resuelta con un saludo
 * @returns {Promise<string>} Promesa que se resuelve con un mensaje de saludo
 */
const saludar = () => {
    return new Promise((resolve) => {
        resolve('¡Hola desde una promesa!');
    });
}

/**
 * Retorna una promesa que se resuelve después de un tiempo especificado
 * @param {number} segundos - Tiempo en segundos a esperar
 * @returns {Promise<string>} Promesa que se resuelve con un mensaje descriptivo
 */
const esperar = (segundos) => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(`Esperé ${segundos} segundos`), segundos * 1000);
    });
}

/**
 * Valida si una edad cumple con el requisito de mayoría de edad
 * @param {number} edad - Edad a validar
 * @returns {Promise<string>} Promesa que se resuelve si es mayor de 18, se rechaza en caso contrario
 * @throws {string} "Debes ser mayor de 18 años" si la edad es menor a 18
 */
const validarEdad = (edad) => {
    return new Promise((resolve, reject) => {
        if(edad >= 18) {
            resolve('Eres mayor de edad');
        } else {
            reject('Debes ser mayor de 18 años');
        }
    });
}


//ejemplo de una funcion asincrona con async await 




/**
 * Ejemplo de manejo de promesas con async/await (sintaxis moderna)
 * @async
 * @returns {Promise<void>}
 */
const ejemploAsyncAwait = async () => { //async indica que la funcion es asincrona osea que 
// puede tener operaciones que toman tiempo
    try {
        const resultado = await esperar(1);
        console.log(resultado);
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}

/**
 * Ejecuta múltiples operaciones asincrónicas en secuencia
 * @async
 * @returns {Promise<void>}
 */
const operacionesMultiples = async () => {
    try {
        const msg1 = await saludar();
        console.log(msg1);
        const msg2 = await esperar(1);
        console.log(msg2);
        const validacion = await validarEdad(20);
        console.log(validacion);
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}

/**
 * Ejecuta múltiples promesas en paralelo usando Promise.all
 * Todas las promesas se ejecutan simultáneamente (más eficiente que secuencial)
 * @async
 * @returns {Promise<void>}
 */
const promesasEnParalelo = async () => {
    try {
        const [saludo, espera, validar] = await Promise.all([
            saludar(),
            esperar(1),
            validarEdad(30)
        ]);
        console.log(saludo, espera, validar);
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}

/**
 * Realiza una división entre dos números
 * @param {number} num1 - Dividendo
 * @param {number} num2 - Divisor
 * @returns {Promise<number>} Promesa que se resuelve con el resultado de la división
 * @throws {string} "No se puede dividir por cero" si num2 es 0
 */
    // const dicision = (num1, num2) => {
    // return new Promise((resolve, reject) => {
    //     if(num2 === 0){
    //         reject('No se puede dividir por cero');
    //     } else {
    //         resolve(num1 / num2);
    //     }
    // });
    // }

    // validarEdad(25)
    // .then(msg => console.log(msg))
    // .catch(error => console.log(`Error: ${error}`));

    // const dicision =(num1,num2) => {

    // return new Promise((resolve,reject) => {
    //     if(num2 === 0){
    //         reject('No se puede dividir por cero');
    //     } else {
    //         resolve(num1 / num2);
    //     }
    // });
    // }

    // dicision (10,2)
    // .then(resultado => {
    //     console.log(`El resultado es: ${resultado}`);
    // })
    // .catch(error => {
    //     console.log(`Error: ${error}`);
    // });


    //en resumenlas promesas son una forma de manejar operaciones asincrónicas en JavaScript, osea mas simple
    // son operaciones que no se completan de inmediato y permiten manejar el éxito o fracaso de esas operaciones 
    // de manera más organizada.