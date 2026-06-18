/*Exemplo 1 - laços
for (let i=0; i<5; i++){
    alert("Bom dia!")
}


/*Exemplo 2
let soma = 0
for (let i=0; i<5; i++){
    soma = soma + 2;
    alert(soma)

}

/*Exemplo 3
for (let i=0; i<=15; i++){
    if(i%2 == 0){
        continue
    }else{
        console.log("Número ímpar: "+i)
    }
}

/*Exemplo 4
for (let i=0; i<=15; i++){
    if(i%2 == 0){
    console.log("Número par: "+i)
}else{
    console.log("Número ímpar: "+i)
}
}

/*Exemplo 5 - while
let opcao = "não"
while(opcao != "sim"){
    alert("Olá, seja bem vindo!")

    opcao = prompt("Quer parar? 'sim' - para - 'não' - continua")
}
*/

/*Desafio 1 - Reforço Vetores
for (let i=1; i<=10; i++){
    console.log(i)
}
*/

/*Desafio 2 - Reforço Vetores
for(let i=0; i<=20; i++){
    if(i%2 == 0){
        console.log(i)
    }
}
*/

/*Desafio 3 - Reforço Vetores
for(let i= 5; i>=0; i--){
    console.log(i)
}
console.log("Lançamento!🚀")
*/

/*Aplicação prática: Tabuada
let numero =7;
for(let i = 1; i <=10; i++){
    console.log(numero+" x "+i+" = "+(numero*i))
}
*/

/*While*/

/*Bateria
let bateria = 100;
while(bateria > 0){
    console.log("Bateria: "+bateria+"%")
    bateria -= 20;
}
*/

/*Exemplo Sistema
let senha = "";
while(senha !== "123"){
    senha = prompt("Digite a senha: ")
}
alert("Acesso liberado!")
*/ 

/*Desafio 4
let energia = 100
while(energia >= 0){
    console.log("Energia: "+energia)
    energia-= 10
}
*/

/*Do While*/

/*Desafio 5
let opcao

do{
  opcao= Number(prompt("Menu: 1- Jogar; 2- Ranking; 3- Sair"))

switch(opcao){
    case 1: 
        alert("Jogando")
        break
    case 2:
        alert("Ranking")
        break
    case 3:
        alert("Saindo")
        break
    default:
        alert("Opção inválida")
}

}while(opcao !==3)
*/
    
