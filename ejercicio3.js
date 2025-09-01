/*Declara dos variables booleanas condicion1 y condicion2. Pide al
usuario que ingrese dos valores booleanos (true o false) y muestra el
resultado de diversas combinaciones lógicas.*/

const prompt = require ('prompt-sync')();

let condicion1 = prompt( "Ingrese primer valor booleano TRUE O FALSE ");
let condicion2 = prompt( "Ingrese segundo valor booleano TRUE O FALSE ");

let resultado = "";

console.log(resultado = condicion1 && condicion2);
console.log(resultado = condicion1 || condicion2);
console.log(resultado = !condicion1 && condicion2);
console.log(resultado = condicion1 && !condicion2);
console.log(resultado = !condicion1 || condicion2);
console.log(resultado = condicion1 || !condicion2);