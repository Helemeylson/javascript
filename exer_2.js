/*Você recebeu a lista de temperaturas registradas durante um dia, de hora em hora. Seu
objetivo é classificar cada temperatura como:
• "Frio" se for menor que 20°C
• "Agradável" se estiver entre 20°C e 29°C
• "Quente" se for 30°C ou mais*/
const temperaturas = [18, 22, 25, 30, 15, 28, 35]; // exemplo de temperaturas

for (let i = 0; i < temperaturas.length; i++) {
  const temp = temperaturas[i];
  let classificacao;

  if (temp < 20) {
    classificacao = "Frio";
  } else if (temp >= 20 && temp <= 29) {
    classificacao = "Agradável";
  } else {
    classificacao = "Quente";
  }

  console.log(`Temperatura ${temp}°C: ${classificacao}`);
}
