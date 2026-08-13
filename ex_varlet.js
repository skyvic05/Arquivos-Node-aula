var n1 = 3;
var n2 = 1;

if (true){
    let n2 = 10;
    var n1 = 15;
    var resultadoEscopo = n1 + n2;
}

var resultado = n1 + n2;

console.log("resultado fora do escopo:", resultado);
console.log("resultado dentro do escopo:", resultadoEscopo);