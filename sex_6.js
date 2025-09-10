// Calculadora - operadores
let num1 = 10;
let num2 = 0;

let operacao = "/";


if (operacao === "+"){
    console.log("O Resultado da soma de", num1, "+", num2, "=", num1 + num2);

} else if (operacao === "-"){
    console.log("O Resultado da subtração de", num1, "-", num2, "=", num1 - num2);

} else if (operacao === "*"){
    console.log("O Resultado da multiplicação de", num1, "*", num2, "=", num1 * num2);

} else if (operacao === "/" && num2 !== 0){
    console.log("O Resultado da soma de", num1, "/", num2, "=", num1 / num2);

} else {
    console.log("Erro!");
}
