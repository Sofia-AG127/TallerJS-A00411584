// 1. Tipos de variables

console.log("\n--- Ejercicio 1 ---");
//Ejercicio 1.1
var nombre = "Sofia";
console.log("Nombre con var: ", nombre);
nombre = "Ana";
console.log("Nombre reasignado: ", nombre);
//Ejercicio 1.2
try{
    const apellido = "Acosta";
    console.log("Apellido con const: ", apellido);
    apellido = "Garcia";
    console.log("Apellido reasignado: ", apellido);
    //Da error pq no se puede reasignar un const
} catch (e) {
    console.log("Error al reasignar const: ", e.message);
}
//Ejercicio 1.3
if (false) {
    let edad = 35;
}
try {
    console.log("Edad fuera del bloque: ", edad);
} catch (e) {
    console.log("Error: ", e.message);
    //Da error pq let tiene alcance de bloque
}

//2. Tipos de datos
console.log("\n--- Ejercicio 2 ---");
//2.1
let str = "Holi";
let num = 127;
let bool = true;
let vacio = null;
let indefinido;
console.log(typeof str, typeof num, typeof bool, typeof vacio, typeof indefinido);
//2.2
let persona = {nombre: "Sofia", edad: 18};
let hobbies = ["crochet","cocinar","pintar"];
console.log("Tipo de persona: ", typeof persona);
console.log("Tipo de hobbies: ", typeof hobbies);

//3. Conversión de tipos
console.log("\n--- Ejercicio 3 ---");
//3.1
let num1 = 10;
let num2 = "2";
console.log("num1 + num2: ", num1 + num2);
console.log("numero1 * numero2: ", num1 * num2);
//3.2
console.log("String(25): ", String(25));
console.log("Number('100'): ", Number("100"));
console.log("Boolean(''): ", Boolean(""));
console.log("Boolean('hola'): ", Boolean("hola"));

//4. Operadores, condicionales, ciclos y excepciones
console.log("\n--- Ejercicio 4 ---");
//4.1
console.log("10 === '10': ", 10 === "10");
console.log("10 === '10': ", 10 === "10");
//4.2 
let numero = 7;
if (numero % 2 === 0) {
    console.log(numero, "es par");
} else {
    console.log(numero, " es impar");
}
//4.3
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
//4.4
try {
    throw new Error("Este es un error.");
} catch (error) {
    console.log("Ocurrió un error: ", error.message);
}

//5. Funciones y arrow functions
console.log("\n--- Ejercicio 5 ---");
//5.1
function multiplicar(a,b) {
    return a * b;
}
console.log("Multiplicar (función): ", multiplicar(3, 2));
//5.2
const multiplicarArrow = (a, b) => a * b;
console.log("Multiplicar (arrow): ", multiplicarArrow(5, 6));
//5.3
const saludo = () => "Hola a todos!";
console.log(saludo());

//6. Scope y contextos
console.log("\n--- Ejercicio 6 ---");
//6.1
let globalVar = "Variable global";
function mostrarScope() {
    let localVar = "Variable local";
    console.log(globalVar);
    console.log(localVar);
}
mostrarScope();
try {
    console.log(localVar);
} catch (e) {
    console.log("Error: ", e.message, ", la variable local no es accesible desde afuera.");
}
//6.2
let coche = {
    marca: "Toyota",
    mostrarMarca: function () {
        console.log("La marca es: ", this.marca);
    },
};
coche.mostrarMarca();

//7. Arrays
console.log("\n--- Ejercicio 7 ---");
//7.1
let frutas = ["Manzana", "Banana"];
console.log(frutas);
frutas.push("Naranja");
console.log(frutas);
frutas.pop();
console.log(frutas);
//7.2
let numeros = [1,2,3];
let multiplicados = numeros.map(n => n * 2);
let filtrados = numeros.filter(n => n > 1);
console.log("Lista original: ", numeros);
console.log("Numeros multiplicados: ", multiplicados);
console.log("Numeros filtrados: ", filtrados);
//7.3
frutas.forEach(f => console.log("Fruta: ", f));
console.log("Encontrar Banana: ", frutas.find(f => f === "Banana"));
console.log("Indice de Manzana: ", frutas.findIndex(f => f === "Manzana"));

//8. Objetos y clases
console.log("\n--- Ejercicio 8 ---");
//8.1
let libro = {
    titulo: "Cien Años de Soledad",
    autor: "Gabriel Garcia Marquez",
    mostrarInfo: function () {
        console.log("Libro: ", this.titulo, "Autor: ", this.autor);
    },
};
libro.mostrarInfo();
//8.2
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    saludar() {
        return(`Hola, soy ${this.nombre}`);
    }
}
let animalito = new Animal("Nina");
console.log(animalito.saludar());
//8.3
class Perro extends Animal {
    constructor(nombre,raza) {
        super(nombre);
        this.raza = raza;
    }
}
let miPerro = new Perro("Kiko", "Pug");
console.log(miPerro.saludar(), " y soy un", miPerro.raza)