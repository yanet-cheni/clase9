/*Declara dos variables numéricas numero1 y numero2. Pide al usuario
que ingrese dos números y muestra cuál es mayor o si son iguales.*/
const prompt = require ('prompt-sync')();

const numero1 = parseFloat(prompt ("Ingrese primer numero ")); 
const numero2 = parseFloat(prompt ("Ingrese segundo numero "));

let imprimir = ""; 

if (numero1 == numero2) {
    imprimir =  numero1 + " y " + numero2 + " son iguales";
} else if (numero1 > numero2) {
    imprimir = numero1 + " es mayor a " + numero2;
} else {
    imprimir = numero2 + " es mayor a " + numero1; 
}

console.log(imprimir);