//ciclo for es una estructura de control que permite repetir un bloque de código un número determinado de veces.

for (let i = 0; i < 5; i++) {
    console.log(i); // -> 0, 1, 2, 3, 4
}

// ejemplo de ciclo for que suma los valores de un arreglo

let values = [10, 30, 50, 100];
let sum = 0;
for (let i = 0; i < 4; i++) {
    sum += values[i];
}
console.log(sum); // -> es 190 porque 10 + 30 + 50 + 100 = 190

// ejemplo de ciclo for que itera sobre los caracteres de una cadena

let names = [];
let isOver = false;
while (!isOver) {
    let name = prompt("Enter another name or press cancel.");
    if (name != null) {
        names.push(name); //push es un metodo de los arreglos que agrega un elemento al final del arreglo
    } else {
        isOver = true;
    }
}
 
for (let i = 0; i < names.length; i++){
    console.log(names[i]);
}

// otro ejemplo de ciclo for que itera sobre los elementos de un arreglo
let values1 = [10, 30, 50, 100];
 
for (let i = 0; i < values1.length; i++) {
    console.log(values1[i]); // -> 10, 30, 50, 100
}
 
for (let i = values1.length - 1; i > 0; i--) {
    console.log(values1[i]); // -> 100, 50, 30, 10
}
 
for (let i = 0; i < values1.length; i += 2) {
    console.log(values1[i]); // -> 10, 50
}


