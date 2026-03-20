// FUNÇÕES NATIVAS DO JS
// ajudam manter um codigo limpo e organizado 
// evita muita repetição de código
// usamos principalmente quando trabalhamos com listas (array)

// MAP -> Percorre uma lista e cria uma nova lista com base na condição.

/*


let numeros = [1,2,3,4];

// num é uma variável auxiliar para me ajudar a pegar cada um desses números da lista
let numerosDobrados = numeros.map(function(num){
 return num * 2;
});

console.log(numerosDobrados); // [2,4,6,8]

// mesma função, mas agora como arrow function
let numerosDobradosArrow = numeros.map(num => num * 2);
console.log(numerosDobradosArrow); 

// quando precisamos usar o return?
// quando a função precisa ter mais de uma linha
numeros.map(num => {
    let resultado = num * 2;
    return resultado;
}) 



// FILTER -> Filtra os elementos de uma lista com base em uma condição 

let numeros = [5,10,15,20];
 
let maioresQueDez = numeros.filter(num => num >10);
console.log(maioresQueDez); // [15,20]





// REDUCE => Reduz os valores de um array(lista) para um único valor.
function reduce(){
let numeros = [1, 2, 3, 4];

// acumulador se chama total
//variavel auxiliar se chama num
// esse 0 é o valor inicial do acumulador (total)

// reduce (acumulador, auxiliar)

let soma = numeros.reduce((total, num) => total + num, 0);
console.log(soma);

}


 
// FIND -> Retorna o primeiro elemento que atende a condição.]
let produtos = [
    {id: 1, nome: "Teclado", preco: 50 }, // Produto
    {id: 2, nome: "Mouse", preco: 30} // Produto

]

let item = produtos.find(produto => produto.id === 2 );
console.log(item);





// SPLIT -> Divide uma String em partes, transformando em uma lista 

let frase = "JS é muito bom!!!"

// criando array de palavras usando split 
let palavras = frase.split(" ");

console.log(palavras);





// TRIM -> remove espaços no inicio e final de uma string

let nome = " João ";
let nomeLimpo = nome.trim();

console.log(nome);
console.log(nomeLimpo);




// INCLUDES ->  Verifica se existe um valor dentro de uma lista ou string
let frutas = ["maçã", "banana"];

let frutasIncludes = frutas.includes("uva")
console.log(frutasIncludes); // true (verdadeiro)


// toLowerCase -> transforma o texto em minúsculo
// toUpperCase -> transforma o texto em maiúsculo

let nome = "LUCAS";
let cargo = "estudante";

console.log(nome.toLowerCase());  // kessia
console.log(cargo.toUpperCase()); // ESTUDANTE

// FOREACH - Percorre todos os elementos do array
// diferente do map. ele não retorna um novo array
let nomes = ["André", "Paulo", "Gustavo"];

nomes.forEach(nome => console.log("Seu nome é: ", nome));



// SOME -> Verifica se pelo menos um item atende a condição 
let numeros = [1, 3, 5, 8];

// se eu dividir um número por 2 e o resto for igual a 0, então o número é par
// o operador % significa resto da divisão 
// num % 2 === 0 -> se o resto da divisão for igual a 0, então atende a condição
let temPar = numeros.some(num => num % 2 === 0);

console.log(temPar); // true (verdadeiro)



// EVERY -> Verifica se todos os elementos atendem a uma condição 
let numeros = [1, 3, 5, 8];

let todosPares = numeros.every(num => num % 2 === 0);
console.log(todosPares); // false



// SORT -> Ordena os elementos array 
let numeros = [3, 5, 2, 4,]

numeros.sort((a, b) => a - b);
console.log(numeros); // [2, 3, 4, 5]



// REVERSE -> Inverte a ordem de uma array (lista)
let numeros = [1, 2, 3];

numeros.reverse();
console.log(numeros); // [3, 2 , 1]

// JOIN -> Junta os elementos de um array em uma string
let palavras = ["JS", "É", "MUITO", "BOM"];

let frase = palavras.join(" ");
console.log(frase); // JS é muito bom



// PUSH -> Adiciona elemnetos no final do array(lista)
// POP -> Remove elementos no final do array (lista)

let lista = ["A", "B"]; 
lista.push("C"); // adicionar 
lista.pop(); // remove
console.log(lista);



//SHIFT -> remove do início do array
// UNSHIFT -> adiciona no início do array

let lista = ["B", "C"];

lista.unshift("A"); // adiciona
lista.shift(); // remove

console.log(lista);

*/

// SLICE -> Cría uma cópia de uma parte do array
/*
array.slice(inicial, final)

inicial -> onde começ
final -> onde para(não inclue a posição(indice e index))

*/

/*
let numeros = [1, 2, 3, 4]
let parte = numeros.slice(1, 3); // 1 e 3 são as posições do array

console.log(parte); // [2, 3] não pega a posição final (3)

*/

// SPLICE -> Remove ou adiciona elementos em qualquer posição 
/*
array.splice (index, count, item1, ..., itemX )

index -> indice (posição do element no array)
count -> numero de itens a serem removidos (pode ser 0) 
item1 -> itens a serem adicionados



// removendo elementos e adicionando mais dois elementos

let numeros = [1, 2, 3, 4]

numeros.splice(1, 1);
console.log(numeros); // [1, 3, 4]

// removendo elementos e adicionando mais dois elementos
let frutas = ["Banana", "Pera", "Uva", "Manga"]

frutas.splice(0, 1, "Maça", "Maracúja"); // no 0 ele não remove se não começar na posição 0
console.log(frutas) 

// adicionar dois elementos sem remover nenhum 
let frutasNovas = ["Banana", "Pera", "Uva", "Manga"];

frutas.splice(2, 0, "Maça", "Maracúja");
console.log(frutasNovas);


// REPLACE -> Substitui uma parte da string
let texto = "Olá mundo!";

let novoTexto = texto.replace("mundo", "cliente");
console.log(novoTexto);




// SPOILER.............
let textoP = document.getElementById('texto');

let saudacao = prompt("Digite a saudação")

if(saudacao == "Bom dia") {
    textoP.textContent = saudacao;
} else {
    textoP.textContent = "SEXTOUUUUU";
}


*/
