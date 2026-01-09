// ============================================
// CLASE: SPREAD OPERATOR
// ============================================

/**
 * El spread operator (...) expande iterables
 * en lugares donde se espera cero o más elementos
 */

// 1. SPREAD CON ARRAYS
// =====================

// Copiar arrays
const arr1 = [1, 2, 3];
const arr2 = [...arr1]; // Copia superficial
console.log(arr2); // [1, 2, 3]

// Combinar arrays
const frutas = ['manzana', 'banana'];
const verduras = ['zanahoria', 'lechuga'];
const alimentos = [...frutas, ...verduras];
console.log(alimentos); // ['manzana', 'banana', 'zanahoria', 'lechuga']

// Agregar elementos
const numeros = [1, 2, 3];
const conExtra = [0, ...numeros, 4, 5];
console.log(conExtra); // [0, 1, 2, 3, 4, 5]


// 2. SPREAD CON OBJETOS
// =====================

// Copiar objeto
const persona = { nombre: 'Juan', edad: 30 };
const personaCopia = { ...persona };
console.log(personaCopia); // { nombre: 'Juan', edad: 30 }

// Fusionar objetos
const datosPersonales = { nombre: 'María', edad: 25 };
const datosLaborales = { empresa: 'TechCorp', cargo: 'Developer' };
const empleado = { ...datosPersonales, ...datosLaborales };
console.log(empleado);
// { nombre: 'María', edad: 25, empresa: 'TechCorp', cargo: 'Developer' }

// Sobrescribir propiedades
const usuario = { id: 1, nombre: 'Ana', estado: 'activo' };
const usuarioActualizado = { ...usuario, nombre: 'Ana García', estado: 'inactivo' };
console.log(usuarioActualizado);
// { id: 1, nombre: 'Ana García', estado: 'inactivo' }


// 3. SPREAD EN FUNCIONES
// ======================

function sumar(a, b, c) {
    return a + b + c;
}

const numeros2 = [5, 10, 15];
console.log(sumar(...numeros2)); // 30

// Rest parameters (opuesto al spread)
function multiplicar(...args) {
    return args.reduce((acc, val) => acc * val, 1);
}
console.log(multiplicar(2, 3, 4)); // 24


// ============================================
// EJEMPLOS APLICATIVOS PARA LA VIDA REAL
// ============================================

// 4. CASO REAL: Carrito de compras
// ==================================
const carrito = [
    { producto: 'Laptop', precio: 1000, cantidad: 1 },
    { producto: 'Mouse', precio: 25, cantidad: 2 }
];

// Agregar producto sin mutar el original
const nuevoProducto = { producto: 'Teclado', precio: 75, cantidad: 1 };
const carritoActualizado = [...carrito, nuevoProducto];
console.log(carritoActualizado);


// 5. CASO REAL: Actualizar perfil de usuario
// =============================================
const perfil = {
    id: 1,
    nombre: 'Carlos',
    email: 'carlos@email.com',
    ciudad: 'Madrid',
    telefono: '123456789'
};

// Actualizar solo ciudad sin mutar original
const perfilActualizado = { ...perfil, ciudad: 'Barcelona' };
console.log(perfilActualizado);


// 6. CASO REAL: Clonar y modificar configuración
// ================================================
const configPorDefecto = {
    idioma: 'es',
    tema: 'oscuro',
    notificaciones: true,
    privacidad: 'público'
};

const miConfiguracion = { ...configPorDefecto, tema: 'claro', privacidad: 'privado' };
console.log(miConfiguracion);


// ============================================
// EJERCICIOS
// ============================================

// EJERCICIO 1: Combina dos arrays de números y ordena
const nums1 = [3, 1, 4];
const nums2 = [1, 5, 9];
// Tu solución aquí
// const resultado = [...nums1, ...nums2].sort((a, b) => a - b);

// EJERCICIO 2: Copia un objeto persona y añade 'profesion'
const personaOriginal = { nombre: 'Elena', edad: 28 };
// Tu solución aquí
// const personaConProfesion = { ...personaOriginal, profesion: 'Ingeniera' };

// EJERCICIO 3: Fusiona dos objetos de configuración
const config1 = { ancho: 1920, alto: 1080 };
const config2 = { fps: 60, resolucion: '4K' };
// Tu solución aquí
// const configFusionada = { ...config1, ...config2 };

// EJERCICIO 4: Crea una función que acepte múltiples arrays y los combine
// Tu solución aquí
// function combinarArrays(...arrays) {
//   return arrays.flat();
// }

console.log('=== FIN DE SPREAD OPERATOR ===');