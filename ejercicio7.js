/*Pide al usuario que ingrese su peso en kilogramos y conviértelo a
libras. Muestra el resultado con un mensaje. (Averigua como pasar de
kg a libras, Pista: 2.20462)*/

const prompt = require('prompt-sync')();

let kilos = prompt ("Ingrese su peso en Kg ");

const libras = kilos * 2.20462;

console.log ("Mi pesso en libras es " + libras);