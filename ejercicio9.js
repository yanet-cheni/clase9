/* Define una constante PI con el valor de pi (3.14159). Pide al usuario
que ingrese el radio de un círculo y calcula su área y perímetro
utilizando la constante PI */

const prompt = require('prompt-sync')();

const pi = 3.14159; 

let radio = parseFloat(prompt ("Ingrese el RADIO de un círculo "));

let area = pi * radio * radio;

let perimetro = 2 * pi * radio;

console.log( "El area del circulo es: " + area + " y su perimetro es: " + perimetro);