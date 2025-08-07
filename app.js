let numeroSecreto = 0;
let intentos=1;
let listaNumerosSorteados = [];
let numeroMaximo = 100;

console.log(numeroSecreto);

function asignarTextoElemento(elemento,texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1)? 'vez':'veces'} `);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //el usuaruio no acertó
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p','El número secreto es menor');
        } else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
        limpiarCaja(); 
    }
    return;
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
    
}

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else 

    //si el numero generado esta incluido en la lista

    if (listaNumerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();
         } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    // <-- Add this closing brace to properly end the function
}

function condicionesIniciales(){
    asignarTextoElemento('h1',"Juego del número secreto");
    asignarTextoElemento('p',`Adivina el número secreto entre 1 y ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;


 }

function reiniciarJuego(){
   // Limpia la caja 
   limpiarCaja();
   //Indicar mensaje de número de intervalos
   //generar número aleatorio
    //Inicializar intentos
    condicionesIniciales();
   // desahabilitar botón reiniciar
   document.querySelector('#reiniciar').setAttribute('disabled','true');
 }

condicionesIniciales();