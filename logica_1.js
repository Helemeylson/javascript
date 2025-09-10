// 1. STRING - Nome de um usuario, mensagens, textos
let usuario = "Maria";
let mensagem = "Bem vinda, " + usuario + "!";

console.log("1. String: ", mensagem, "Tipo:", typeof(mensagem));

// 2. NUMBER - Idade, notas, calculos
let preco = 19.99;
let quantidade = 3;
let total = preco * quantidade;

console.log("2. Number: Total da compra = R$", total, "Tipo:", typeof(total));

// 3. BigInt - Trabalhar com valores financeiros enormes ou IDs
let IDblockChain = 1234567890;

console.log("3. BIGINT:", IDblockChain, "Tipo:", typeof(IDblockChain));

// 4. BOOLEAN - Controle de fluxo, condições e status.
let estaLogado = true;

if (estaLogado) {
    console.log("4. BOOLEAN: Usuário está logado");
} else {
    console.log("4. BOOLEAN: Usuário não está logado.");
}

// 5. UNDEFINED - Variável ainda não definida (ex: cadastro incompleto)
let telefone;

console.log("5. UNDEFINED: Telefone =", telefone, "Tipo:", typeof(telefone));

// 6. SYMBOL - Usado para criar identificadores (ex: chave de objeto)
let chave1 = Symbol("chaveAPI");
let chave2 = Symbol("chaveAPI");

console.log("6. SYMBOL: São iguais?", chave1 == chave2); // False

// 7. NULL - Valor intencionalmente vazio (ex: campo sem resposta)
let resposta = null;

console.log("7. NULL: Resposta ainda não recebida.", resposta, "Tipo:", typeof(resposta));

// Exemplo prático combinado
let aluno = {
    nome: "Lucas",
    idade: 17,
    matricula: 1234567890,
    ativo: true,
    telefone: undefined,
    token: Symbol("token"),
    responsavel: null
};

console.log(aluno)