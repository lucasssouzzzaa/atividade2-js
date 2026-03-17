const nome = "Burgerqueen"
const cliente = "David"
const produto = "chesseburger"
let preco = 37
let quantidade = 2
let total = (preco * quantidade)
const mensagemfinal = "Pedido enviado com sucesso."

console.log(`Olá ${cliente} bem vindo ao ${nome} qual seria seu pedido? opção ${produto} 
    Perfeito! qual seria a quantidade? ${quantidade}. 
    Ótimo, cada um custa o valor de ${preco} 
    o total a pagar é ${total}.
     ${mensagemfinal}`)
