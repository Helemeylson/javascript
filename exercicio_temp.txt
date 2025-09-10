// 1. Array com 12 temperaturas
 temperaturas = [18, 22, 25, 30, 15, 28, 35, 19, 21, 29, 31, 17];

// 2. Arrays vazios para classificação
 frios = [];
 agradaveis = [];
 quentes = [];

// 3. Laço para percorrer temperaturas
for (let temperatura of temperaturas){
  
  // 4. Condições para adicionar no array correto
  if (temperatura < 20) {
    frios.push(temperatura);

  } else if (temperatura < 29) {
    agradaveis.push(temperatura);
  } else {
    quentes.push(temperatura);
  }
}

// 5. Exibir os arrays no console
console.log("Frios:", frios);
console.log("Agradáveis:", agradaveis);
console.log("Quentes:", quentes);
