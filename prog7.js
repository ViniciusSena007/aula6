let numero, soma = 0;
for(let i=0; i<5; i++){
    numero = parseInt(prompt("Informe seu número"));
    soma += numero;
}
document.write("A soma total é: " + soma);