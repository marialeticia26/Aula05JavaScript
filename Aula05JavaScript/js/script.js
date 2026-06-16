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

/*Exemplo 5 - while*/
let opcao = "não"
while(opcao != "sim"){
    alert("Olá, seja bem vindo!")

    opcao = prompt("Quer parar? 'sim' - para - 'não' - continua")
}


