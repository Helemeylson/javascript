const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite a cor do semáforo (verde, amarelo, vermelho): ", function(cor) {
  console.log("cor recebida: ", cor);

  if (cor === "verde") {
    console.log("Siga em frente!");
  } else if (cor === "amarelo") {
    console.log("Atenção! Prepare-se para parar.");
  } else if (cor === "vermelho") {
    console.log("Pare!");
  } else {
    console.log("cor inválida");
  }

  rl.close();
});
