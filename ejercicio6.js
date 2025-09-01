/*Pide al usuario que ingrese su edad y verifica si es mayor o menor de
edad. Muestra un mensaje personalizado según el caso.*/

const prompt = require('prompt-sync')();

let edad = prompt ("Ingrese su edad ");
let resultado = "";

if ( edad >= 18){
    resultado = "Usted es mayor de edad";
} else {
    resultado = "Usted es menor de edad" ; 
}

console.log(resultado);