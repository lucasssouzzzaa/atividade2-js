// EX 1 Básicos

/*
let idade = prompt("Digite sua idade.")
console.log(idade);

if(idade > 18) {
   alert ("Você é maior de idade!.");
} else {
    alert ("Você é menor de idade!");
}
*/

//EX 2
/*

let numero = Number(prompt("Digite um numero:"));

if(numero <10) {
     console.log("negativo");
} else {
    console.log("positivo!");
}
*/

//EX 3
/*
const nota = 60; 

if(nota >= 60) {
    if(nota === 100) {
        console.log("Aprovado com mérito.")
    }
    else {
        console.log("Aprovado!");
    }
}
else {
console.log("Reprovado!");
}
*/

// EX 4
/*
let numero = Number(prompt("Digite um numero:"));

if(numero >= 1 ) {
     console.log("Positivo");
} else if(numero === 0){
    console.log("Número é 0.");
} else{
    console.log("Negativo");
}
*/

//EX 5
/*
let idade = prompt("Digite sua idade.")
console.log(idade);

if (idade <= 12) {
    alert("Você é uma Criança!.");
}
else if (idade <= 17) {
    prompt("Digite sua idade")
    console.log(idade);
        alert("Você é um adolesente!")
}

 else {
    prompt("Digite sua idade")
    console.log(idade);

    alert("Você é adulto!")
 }

 */

// EX 6

/*
  const numeroDaDivisao = Number(prompt("Insira um número que seja positivo:"))
 const resultadoDaDivisao = (numeroDaDivisao % 2)

 if (resultadoDaDivisao === 1) {
    console.log(`O Número ${numeroDaDivisao}, não é divisível por 2`);
 }
 else {
     console.log(`O Número ${numeroDaDivisao}, é divisível por 2`);
 }

 */


/*
 // EX 1 Intermediario

let Usuario = prompt("Digite o tipo do usuário (admin, usuário):")

if (Usuario == "admin") { 
     console.log("Acesso liberado a proxíma etapa.");
}
else("Acesso negado ao sistema");

let Senha = prompt("Insira a senha:")

if (Senha == 12345) { 
    console.log("Acesso liberado ao sistema.")

}
 git   
// Ex. 2 Intermediário
function calcularDesconto() {
    let valor = parseFloat(prompt("Digite o valor da compra:"));

    if (valor > 100) {
        let desconto = valor * 0.10;
        let valorFinal = valor - desconto;
        alert("Valor com desconto: R$ " + valorFinal.toFixed(2));
    } else {
        alert("Valor sem desconto: R$ " + valor.toFixed(2));
    }
}

*/