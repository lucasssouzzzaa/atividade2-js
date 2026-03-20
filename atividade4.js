
const produtos = [
    { id: 1, nome: "Notebook", preco: 3500 },
    { id: 2, nome: "Mouse", preco: 250 },
    { id: 3, nome: "Teclado", preco: 520 },
    { id: 4, nome: "Monitor", preco: 1320 }
];

let acima = produtos.filter;
 
let produto = produtos.filter(num => num.preco > 500);
console.log(produto); 

let item = produtos.find(produto => produto.id === 2 );
console.log(item);


let soma = produtos.reduce((acumulador, aux) => acumulador + aux.preco, 0);
console.log(soma);