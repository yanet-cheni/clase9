/* Define dos constantes, RANGO_MINIMO y RANGO_MAXIMO, con
valores numéricos de tu elección. Pide al usuario que ingrese un
número y verifica si está dentro del rango definido por las constantes*/

const prompt = require ('prompt-sync')();

const RANGO_MINIMO = 10;
const RANGO_MAXIMO = 90;

let resultado = ""; 

const numero = parseFloat (prompt ("Ingrese un número "));

if (numero < RANGO_MAXIMO && numero > RANGO_MINIMO ) {
    resultado = numero + " se encuentra en el intervalo ";
} else {
    resultado = numero + " no se encuentra en el intervalo ";
}
ejercicio
console.log(resultado); 