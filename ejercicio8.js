/*Pide al usuario que ingrese las longitudes de los tres lados de un
triángulo. Determina y muestra si el triángulo es equilátero, isósceles o
escaleno. (Investiga sobre los triángulos para determinar la formula)*/

const prompt = require('prompt-sync')();

let ladoA = parseFloat(prompt ("Ingrese el lado A de su triángualo "));

let ladoB = parseFloat(prompt ("Ingrese el lado B de su triángualo "));

let ladoC = parseFloat(prompt ("Ingrese el lado c de su triángualo "));

let resultado = "";

if ( ladoA == ladoB && ladoA == ladoC  ){
    resultado = "El triangulo es EQUILATERO" ;
} else if (ladoA == ladoB || ladoB == ladoC || ladoA == ladoC) { 
    resultado = "El triangulo es ISÓSCELES"
} else {
    resultado = "El triangulo es ESCALENO ";
}

console.log(resultado);
