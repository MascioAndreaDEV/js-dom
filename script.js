// JS creo nodi HTML per la manipolazione e strazione dei dati

const nomeUtenteI = document.getElementById("Nome");

const cognomeUtenteI = document.getElementById("cognome");

const chilometriDaPercorrereI = document.getElementById("chilometri");

const selectEtaI = document.getElementById("eta");


const userForm = document.getElementById("biglietteria");

console.log(nomeUtenteI, cognomeUtenteI, chilometriDaPercorrereI, selectEtaI, userForm);


//lavoro sul submit del form usando prevent default per evitare il caricamento della pagine e conseguente perdita dei dati.

userForm.addEventListener('submit', function (event) {
    event.preventDefault();
    console.log('prendi i dati da qui')

    //Estrapolo i valori forniti dal user

    const name = nomeUtenteI.value;

    const surname = cognomeUtenteI.value;

    const chilometriDaPercorrere = chilometriDaPercorrereI.value;

    const eta = selectEtaI.value;

    console.log(name, surname, chilometriDaPercorrere, eta);


})




