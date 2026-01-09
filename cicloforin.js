// for...in es una estructura de control que permite iterar sobre las propiedades enumerables de un objeto.
// ejemplo de for...in que itera sobre las propiedades de un objeto
let user = {
    name: "Calvin",
    surname: "Hart",
    age: 66,
    email: "CalvinMHart@teleworm.us"
};
 
for (let key in user) {
    console.log(key); // -> name, surname, age, email porque son las claves del objeto
    console.log(`${key} -> ${user[key]}`); // -> name -> Calvin, surname -> Hart, age -> 66, email -> CalvinMHart@teleworm.us
};


// la diferencia entre for...in y for...of es que for...in itera sobre las claves 
// de un objeto, mientras que for...of itera sobre los valores de un objeto iterable como un array o una cadena de texto.
// ejemplo de for...in que itera sobre los índices de un array
let values = [10, 30, 50, 100];
 
for (let index in values) {
    console.log(index); // -> 0, 1, 2, 3 porque son los índices del array
    console.log(`${index} -> ${values[index]}`); // -> 0 -> 10, 1 -> 30, 2 -> 50, 3 -> 100
}
