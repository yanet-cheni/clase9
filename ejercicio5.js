/*Escribe un programa que pida al usuario que ingrese tres números y
determine cuál es el mayor de los tres.*/

const prompt = require ('prompt-sync')();

let num1 = prompt ("Ingrese el 1er número: ");
let num2 = prompt ("Ingrese el 2do número: ");
let num3 = prompt ("Ingrese el 3er número: ");

let resultado = ""; 

if ( num1 > num2 && num1 > num3 ) {
    resultado = num1;
} if (num2 > num1 && num2 > num3) {
    resultado = num2;
} else {
    resultado = num3
} 

console.log("El numero mayor es: " + resultado); 