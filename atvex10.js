const prompt = require ('prompt-sync') ();

var numero1= Number (prompt("Digite aqui o primeiro número:"));
var numero2= Number (prompt("Digite aqui o segundo número:"));
var continuar = true;
do{ 

var operação = prompt ("Digite aqui a operação desejada (+, -, *, /):");

switch (operação) {
    case "+":
        console.log ("O resultado da soma é:" + (numero1 + numero2));
        continuar = false;
        break;

    case "-":
        console.log ("O resultado da subtração é:" + (numero1 - numero2));
         continuar = false;
        break;

    case "*":
        console.log ("O resultado da multiplicação é:" + (numero1 * numero2));
          continuar = false;
       break;

    case "/":
        console.log ("O resultado da divisão é:" + (numero1 / numero2));
          continuar = false;
       break;

        default:
            console.log("Operação invalida.");
        break;
}
