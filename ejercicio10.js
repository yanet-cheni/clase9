/* Pide al usuario que ingrese un número del 1 al 7 y muestra el día de la
semana correspondiente. Si el número no está dentro de ese rango,
muestra un mensaje de error.*/

const prompt = require('prompt-sync')();

let dia = parseFloat(prompt ("Ingrese un número del 1 al 7: "));

let nombre = "";

switch (dia) {
    case 1:
        nombre = "LUNES"
        
        break;
    case 2:
        nombre = "MARTES"

        break;

    case 3:
        nombre = "MIERCOLES"
        
        break;

    case 4:
        nombre = "JUEVES"
        
        break;

    case 5:
        nombre = "VIERNES"
        
        break;

    case 6:
        nombre = "SABADO"
        
        break

    case 7:
        nombre = "DOMINGO"
        
        break
    default:
        nombre = "Opcion no válida"
        break;
}

console.log(nombre);