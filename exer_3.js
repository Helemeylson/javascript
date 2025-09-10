// 1. Array com 12 temperaturas
const temperaturas = [18, 22, 25, 30, 15, 28, 35, 19, 21, 29, 31, 17];

// 2. Arrays vazios para classificação
const frios = [];
const agradaveis = [];
const quentes = [];

// 3. Laço para percorrer temperaturas
for (let i = 0; i < temperaturas.length; i++) {
  const temp = temperaturas[i];

  // 4. Condições para adicionar no array correto
  if (temp < 20) {
    frios.push(temp);
  } else if (temp >= 20 && temp <= 29) {
    agradaveis.push(temp);
  } else {
    quentes.push(temp);
  }
}

// 5. Exibir os arrays no console
console.log("Frios:", frios);
console.log("Agradáveis:", agradaveis);
console.log("Quentes:", quentes);
