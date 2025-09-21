// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo() {
    let amigoInformacion = document.querySelector("#amigo");
    amigoInformacion.innerHTML = "XD";
    let amigoNombre = amigoInformacion.value;
    if (amigoNombre == ''){
        alert("Por favor, inserte un nombre.");
    }
    else{
        amigos.push(amigoNombre);
        amigoInformacion.value = "";
        mostrarListaAmigos();
    }

    return;
}

function mostrarListaAmigos(){
    let listaDesordenada = document.querySelector("#listaAmigos");
    listaDesordenada.innerHTML = "";

    for (let indice = 0; indice < amigos.length; indice++) {
        const amigoNombre = amigos[indice];
        listaDesordenada.insertAdjacentHTML("beforeend", `<li>${amigoNombre}</li>`);
    }

    return

}

function sortearAmigo(){
    let longitudListaAmigos = amigos.length;
    if(longitudListaAmigos == 0){
        alert("No hay amigos para sortear");
    }
    else{
        const indiceAleatorio = Math.floor((Math.random()*longitudListaAmigos));
        const nombreSorteado = amigos[indiceAleatorio];

        let listaDesordenada = document.querySelector("#listaAmigos");
        listaDesordenada.innerHTML = "";
        amigos = [];

        let nombreMostrado = document.querySelector("#resultado");
            nombreMostrado.innerHTML = `El amigo sorteado es ${nombreSorteado}`;
    }
}

function limpiarResultado(){
    let nombreMostrado = document.querySelector("#resultado");
        nombreMostrado.innerHTML = ``;
}