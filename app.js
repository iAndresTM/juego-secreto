
// let parrafo = document.querySelector("p");
// parrafo.innerHTML = "Escribe un numero del 1 al 10";
let numeroSecreto = 0;
let intentos = 1;
let listaNumerosSorteados = [];
let numMax = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroUsuario = document.getElementById("valorUsuario").value;
    if(numeroSecreto == numeroUsuario){
        asignarTextoElemento("p", `Acertaste el numero en ${intentos} ${(intentos == 1 ? "intento" : "intentos")}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    }else{
        if(numeroSecreto > numeroUsuario){
            asignarTextoElemento("p", "El mumero es mayor");
        }else{
            asignarTextoElemento("p", "El numero es menor");
        }
        intentos++;
        limpiarCaja();
    }
}

function limpiarCaja(){
    let valorCaja = document.querySelector("#valorUsuario");
    valorCaja.value = "";
}

function condicionesIniciales(){
    asignarTextoElemento("h1", "Adivina el numero secreto");
    asignarTextoElemento("p", `Escribe un numero del 1 al ${numMax}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    limpiarCaja();
    condicionesIniciales();
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numMax)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    if(listaNumerosSorteados.length == numMax){  //length es para el tamaño del la lista en este caso
        asignarTextoElemento("p", "Ya se sortearon todos los numeros posibles!")
    }else{
        if(listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        }else{
            listaNumerosSorteados.push(numeroGenerado);  //push es para agregar un elemento a la lista.
            return numeroGenerado;
        }
    }
}

condicionesIniciales();


