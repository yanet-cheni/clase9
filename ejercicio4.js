/*Declara una variable nombre y pide al usuario que ingrese su nombre.
Verifica si el nombre ingresado es igual a tu nombre.*/

const prompt = require ('prompt-sync')();

let nombre = "Yanet"; 
let nombreUsario = prompt("Ingrese su nombre: "); 

let texto = "";

if (nombre === nombreUsario) {
    texto = "Somos tocayas "
} else {
    texto = "Mucho gusto mi nombre es " + nombre; 
}

console.log(texto);
