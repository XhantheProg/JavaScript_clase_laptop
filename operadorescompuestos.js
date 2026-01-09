//operadoes compuestos

let h = 10;
h = h + 1 ; // operador de asignación simple

// ciclo decremento de 8 6 4 2 0


for (let i = 8; i >= 0; i = i - 2) {
    console.log(i);
}


// mismo cilco usando el while

let j = 8;
while (j >= 0) {
    console.log(j);
    j = j - 2;
}


let a ;

a&&= false; // equivalente a a = a && false; &&= significa "asignar si es verdadero"
a||= true;  // equivalente a a = a || true;
a ??= 42;   // equivalente a a = a ?? 42;

console.log(a);


// != significa "no es igual a", !== significa "no es idéntico a" y !=== significa "no es idéntico en tipo y valor"