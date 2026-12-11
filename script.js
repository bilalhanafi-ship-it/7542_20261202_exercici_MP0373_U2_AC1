// =========================================================================
// BLOC 1: PRIMERS CONTACTES (SENSE VARIABLES)
// =========================================================================

// TASCA 1: Finestra emergent (alert)
btnT1.addEventListener('click', executarTasca1);

function executarTasca1() {
    window.alert("HOLA MUNDO");
}

// TASCA 2: Escriure un missatge fix a la consola
btnT2.addEventListener('click', executarTasca2);

function executarTasca2() {
    console.log("HoLA MundO");
}

// TASCA 3: Modificar text del DOM directament
btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {
    outT3.innerHTML = "Texto modificado desde JS"
    // outT3.textContent = "Texto modificado desde JS"
}

// TASCA 4: Operació matemàtica directa al DOM
btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {
    outT4.textContent = 15 + 27;

}

// TASCA 5: Buidar un element del DOM
btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {
    outT5.textContent = "";
}

// TASCA 6: Canviar propietat CSS directa (.style)
btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {
outT6.style.backgroundColor = "yellow";
outT6.style.border = "3px solid purple";
}


// =========================================================================
// BLOC 2: VARIABLES, TIPUS I LECTURA D'INPUTS
// =========================================================================

// TASCA 7: Crear una variable (const) i mostrar-la al DOM
btnT7.addEventListener('click', executarTasca7);

function executarTasca7() {
let variable1 = "nuevo contenido"
outT7.textContent = variable1;
}

// TASCA 8: Variable que canvia (let) - Comptador de clics
btnT8.addEventListener('click', executarTasca8);
    let contador = 0;

function executarTasca8() {
    contador = contador + 1;
    outT8.textContent = contador;
}

// TASCA 9: Llegir una variable del DOM i mostrar-la al DOM
btnT9.addEventListener('click', executarTasca9);

function executarTasca9() {

    let variable = inT9.value
    outT9.textContent = variable
}

// TASCA 10: Llegir una variable i treure-la per consola
btnT10.addEventListener('click', executarTasca10);

function executarTasca10() {
    let variable = inT10.value;
    console.log(variable);

}

// TASCA 11: Llegir una variable del DOM i mostrar el seu tipus
btnT11.addEventListener('click', executarTasca11);

function executarTasca11() {
    let variable = inT11.value;
    outT11.textContent = typeof variable;
}

// TASCA 12: Llegir del DOM, convertir a número i mostrar nou tipus
btnT12.addEventListener('click', executarTasca12);

function executarTasca12() {
    let variable = inT12.value;
    let numero = Number(variable);
    outT12.textContent = typeof numero;
}

// TASCA 13: Llegir dues variables del DOM, sumar-les i mostrar resultat
btnT13.addEventListener('click', executarTasca13);

function executarTasca13() {
    let a = Number(inT13A.value);
    let b = Number(inT13B.value);
    outT13.textContent = a + b;
}


// =========================================================================
// BLOC 3: CONDICIONALS (PRESA DE DECISIONS)
// =========================================================================

// TASCA 14: Llegir edat i dir si és major o menor d'edat
btnT14.addEventListener('click', executarTasca14);

function executarTasca14() {
    let edat = Number(inT14.value);
    let missatge = "";

    if (edat >= 18) {
        missatge = "Eres mayor de edad";
    } else {
        missatge = "Eres menor de edad";
    }

    outT14.textContent = missatge;
}

// TASCA 15 (tu código, con los fallos corregidos)
btnT15.addEventListener('click', executarTasca15);

function executarTasca15() {
 let numerosecreto = Math.floor(Math.random() * 5) + 1;
 let numerousuario = Number(inT15.value);
 let mensaje = "";
 if (numerosecreto === numerousuario ) {
    mensaje = "has acertado";
 }
 else {
    mensaje = "has fallado";
 }
 outT15.textContent = mensaje;
}

// TASCA 16 (tu código, con los fallos corregidos)
btnT16.addEventListener('click', executarTasca16);

function executarTasca16() {
let ano = inT16.value;
let mensaje = "";
if(ano >= 2025){
    mensaje = " eres de generación beta";
}
else if (ano >= 2013){
    mensaje = "eres de generación alfa"
}
else if (ano >= 1997){
    mensaje = "eres de generación Z"
}
else if (ano >= 1981){
    mensaje = "eres millenial"
}
outT16.textContent = mensaje;
}


// =========================================================================
// BLOC 4: BUCLES I ITERACIONS
// =========================================================================

// TASCA 17 (tu código, con el fallo de la condición corregido)
btnT17.addEventListener('click', executarTasca17);

function executarTasca17() {
let numero = inT17.value;
for (let i = numero ; i >= 0 ; i--){
console.log(i);
}
}

// TASCA 18: Compte enrere per consola amb for...in i rang creat
btnT18.addEventListener('click', executarTasca18);

function executarTasca18() {
    let numero = Number(inT18.value);
    let rang = [];

    for (let i = numero; i >= 0; i--) {
        rang.push(i);
    }

    for (let posicio in rang) {
        console.log(rang[posicio]);
    }
}

// TASCA 19: Compte enrere al DOM sense setInterval
btnT19.addEventListener('click', executarTasca19);

function executarTasca19() {
    let numero = Number(inT19.value);
    let text = "";

    for (let i = numero; i >= 0; i--) {
        text = text + i + " ";
    }

    outT19.textContent = text;
}