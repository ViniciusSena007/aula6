/*
LEIA O NOME, A NOTA E O SEXO DE N ALUNO
INFORME AO FINAL A MÉDIA DE TODOS OS ALUNOS E A QUATIDADE
DE PESSOAS DO SEXO DO MASCULINO
DEFINA UMA SAIDA PARA O PROGRAMA (condição while)
*/
let nome, sexo;
let nota, soma = 0, total = 0, masc = 0, media;
nome = prompt("Informe o nome");
while (nome != "sair"){
    nota = parseFloat(prompt('Informe a nota'));
    total ++;
    soma += nota;
    sexo = prompt('Informe o sexo <f/m>');
    if (sexo == 'm') { masc ++; }
    nome = prompt("informe o nome");
}
media = soma / total;
document.write("A média das notas dos alunos é: " + media);
document.write("A quantidade de homens é: " + masc);