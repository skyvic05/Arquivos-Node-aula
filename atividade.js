// tipo numero


var n1 = '3';
var n2 = '5';

var resultado = n1 * n2;

console.log(resultado);

// tipo string

var cpf = "999.999.999-99";
const mensagem = 'seu cpf é';

console.log (mensagem+cpf);

const usuarioLogado = true;
const idadeUsuario = 18;
const idadeDigitadaNoFormulario = "18";

const validoComTipoSolto = (idadeDigitadaNoFormulario == idadeUsuario);
const validoComTipoEstrito = (idadeDigitadaNoFormulario === idadeUsuario);


console.log("Validação de Idade:");
console.log("usando == :", validoComTipoSolto); // true
console.log("usando === :", validoComTipoEstrito); // false

if (usuarioLogado && validoComTipoEstrito) {
    console.log ("Cadastro atualizado com sucesso!");
} else {
    console.log("Erro: os dados digitados não são válidos ou o tipo está incorreto.");
}


