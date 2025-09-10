//Crie um array, com pelo menos 10 elementos.
//Use o tema:
//o Filmes
let filmes = ['suspense','terror', 'aventura', 'comédia', 'ficção', 'documentário', 'fantasia', 'desenho animado', 'trilogia', 'ação'];
console.log('relação de filmes: ', filmes)

//exercicio2: Para o array criado, faça as seguintes operações:
// a)Exiba o primeiro e o último elemento.

console.log('primeiro gênero: ',filmes[0])
console.log('último gênero: ',filmes[filmes.length -1])
//b) Substitua o terceiro elemento por um novo valor.
filmes[2] = 'comédia pastel'
console.log('o terceiro elemento (aventura)  foi substituído por comédia pastel: ', filmes)
//c) Adicione um novo elemento ao final com .push()
filmes.push('anime')
console.log('adicinei anime no final do array', filmes)
//d) Remova o primeiro elemento com .shift()
let primeirofilme = filmes.shift()
console.log('o primeiro item foi removido: ', primeirofilme);
//e) Exiba o array atualizado no final de cada etapa.
