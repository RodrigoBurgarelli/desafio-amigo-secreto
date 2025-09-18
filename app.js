//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let nomes = [];


function adicionarAmigo() {
    let inputNome = document.getElementById('amigo');
    let inserido = inputNome.value;
    if (inserido == '') {
        alert('Por favor, insira um nome válido.');

    }else {
        nomes.push(inserido);
        inputNome.value = '';
        listagemAmigos();
    }
}

function listagemAmigos (){
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML= '';
    for (let i = 0; i < nomes.length; i++){
        let item = document.createElement('li');
        item.innerHTML = nomes[i];
        lista.appendChild(item);
    }
}

function sortearAmigo() {
    if (nomes.length == 0){
        alert('Insira nomes para que o sorteio possa ser realizado.')
    } else{
        let numeroSorteado = Math.floor( Math.random() * nomes.length);
        let sorteado = document.getElementById('resultado');
        sorteado.innerHTML = `O amigo sorteado é: ${nomes[numeroSorteado]}`;

    }
}