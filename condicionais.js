
// IF   -> SE (se chover ....)
// ELSE -> SENÃO (se não chover.....)
// ELSE IF -> SENÃO SE 
// SWITCH ->  SWITCH (  como se fosse um menu de opções)

/*
let nome = prompt("Digite o nome")
console.log(nome);

// Exemplos 
// 1. Sistema de verificação de temperatura
let temperatura = Number(prompt("Digite a temperatira atual:"));

if(temperatura< 20) {
     console.log("Está frio!");
} else {
    console.log("Está calor!");
}
*/
/*
// 2. Verificar o nivel da bateria 
let bateria = Number(prompt("Digite o nivel da bateria(%):"));

if (bateria <= 30){
    alert("Bateria fraca!!");
}else{
    alert ("bateria carregada!");
}
*/

/*
// 3. Sistema de acesso 

let tipoUsuario = prompt("Digite o tipo do usuário (admin, cliente):")

if (tipoUsuario == "admin") { 
     console.log("Acesso total ao sistema.");
}
else if(tipoUsuario == "Cliente");
{
    console.log("Acesso limitado.");
} 
 else { 
 console.log("Tipo inválido");
}

// 4. Clasifficar quantidade da conexão com a internet 
let velocidade = Number(prompt("Digite a velocidade da internet."));

if (velocidade >= 100) {
    console.log("Internet rápida.");
} 
else if(velocidade >= 50) {
    console.log ("Internet é média.");
}
else{
    console.log("Internet lenta.");
}


// OPERADORES LÓGICOS
/* 
 AND -> && -> OPERADOR E
 OR -> || -> OPERADOR OU 
 NOT -> NÃO (negação)

 */

 /*
 // AND - E -> Retorna verdadeiro se todas as condições forem verdadeiras 

 let operadorAND = (5 > 3 ) && (2 < 4)
 // 5 maior que 3 ? true
 // 2 menor que 4? true

 console.log (operadorAND); // true


 // OR - OU -> Retornar verdadeiro se pelo menor uma das opções forem verdadeiras 
 let operadorOu = (5 < 3) || (2 < 4) 
 // 5 menor que 3? false 
 // 2 menor que 4? true

 console.log(operadorOu); // verdadeiro

// NOT - NÃO 
let operadorNao = ! (5 > 3) //false
//  (5 > 3) true
// !(5 > 3) false 

console.log(operadorNao); // false

let diferente = !(5 != 3) // true
// (5 != 3) -> 5 é diferente de 3? true 
// !(5 != 3) ->  negando a expressão false
console.log(diferente); 
*/

/*
// 5. Analisar volume de itens 
let quantidade = 4; 

if(quantidade === 0) {
    console.log ("Nenhum item selecionado"); 
}
else if (quantidade < 5) {
    console.log("Poucos itens.");
}
else if(quantidade <= 5 && quantidade < 10) {
    console.log("Quantidade media de itens"); 
}
else {
    console.log("Muitos itens");
}
    */


// Condicional Aninhada
// uma condicional dentro de outra

/*
const nota = 10; 

if(nota >= 7) {
    if(nota === 10) {
        console.log("Aprovado com premiação.")
    }
    else {
        console.log("Aprovado!");
    }
}
else {
console.log("Reprovado!");
}
*/

/*
// 7. Adptação de tela de dispositivo
let dispositivo = prompt("Você está usando celular, tablet ou computador?");

if(dispositivo == "Celular" || dispositivo == "Tablet") {
    console.log("Modo mobile foi ativado.");
}
else if(dispositivo == "computador") {
    console.log("Modo desktop ativado!");
}
else {
    console.log("Dispositivo Desconhecido.");
}


// 8. SWITCH / CASE 
// mudar o tema do sistema

let tema = prompt("Digite um tema: Claro, Escuro, Azul");

switch(tema) {
    case "claro":
        console.log("Tema claro ativado.");
        break;

        case "escuro":
        console.log("Tema escuro ativado.");
        break;

    case "azul":
    console.log("Tema azul ativado")   
break;
default:
    console.log("Tema inválido.");
}
*/
