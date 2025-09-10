let meuArrayVazio = [];
console.log('Exemplo 1 - Array Vazio:', meuArrayVazio);
let frutas = ['Maça', 'Laranja', 'Banana', 'uva'];
console.log('Exemplo 2 - Array de Frutas', frutas);

let numeros = [10,20,30,40,50];
console.log('Exemplo 2 - Array de número', numeros);

let misto = ['Texto',123, true, null];
console.log('Exemplo 2 - Array Misto', misto);
// Exemplo 3: Acessando Array pelo índice
console.log('exemplo 3 - Primeira fruta:',frutas[0]); 

console.log('exemplo 3 - terceiro numero: ', numeros[2])

//exemplo 4: modificando elmento do Array
frutas[1] = 'Pera';
console.log('Exemplo 4 - Array de Frutas modificado:', frutas);


//exemplo 5 - obtendo tamanho de um Array

console.log('Exemplo 5 - Tamanho do Array de frutas', frutas.length);

//exemplo 6 - adicionando elementos ao final de um Array
frutas.push('Morango');
console.log('Exemplo 6 - Array de Frutas adicionando:', frutas)

//Exemplo 7 - removendo último elemento de um Array

let ultimaFruta =  frutas.pop();
console.log('Exemplo 7 - Array de Frutas removendo:',ultimaFruta);

//Exemplo 8: Adicionar elemento ao início de um Array
frutas.unshift('Abacaxi');
console.log('Exemplo 8 - Array de Frutas Adicionando:', frutas);

//exemplo 9: revomer o primeiro elemento de um Array
let PrimeiraFruta = frutas.shift();
console.log('exemplo 9 - remover primeiro item:',PrimeiraFruta);

//Exemplo 10: Interando sobre umArray com um loop tradicional
console.log('Exemplo 10 - Interando sobre um array de números');

for (let i = 0; i < numeros.length; i++);
{
    console.log('numeros[i]');
}
//exemplo 11: Iterando sobre um array com for...of(mais moderno e simples)
console.log('exemplo 11- Iterando sobre um array de frutas com for...of');
for (let fruta of frutas) {
    console.log(fruta);
}