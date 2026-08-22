// JS creo nodi HTML per la manipolazione e strazione dei dati


const userForm = document.getElementById("biglietteria");

const nomeUtenteI = document.getElementById("nome-completo");

const chilometriDaPercorrereI = document.getElementById("chilometri");

const selectEtaI = document.getElementById("eta");


//inizializzo le variabili per la restituzione del biglietto erogato

const dipslayName = document.getElementById('display-name');

const dipslayKm = document.getElementById('display-distanza');

const dipslayEta = document.getElementById('display-età');




//console.log(nomeUtenteI, cognomeUtenteI, chilometriDaPercorrereI, selectEtaI, userForm);


//lavoro sul submit del form usando prevent default per evitare il caricamento della pagine e conseguente perdita dei dati.

userForm.addEventListener('submit', function (event) {
    event.preventDefault();

    console.log('prendi i dati da qui')

    //Estrapolo i valori forniti dallo user

    const nomeCompleto = nomeUtenteI.value;

    const chilometriDaPercorrere = chilometriDaPercorrereI.value;

    const eta = selectEtaI.value;

    console.log(nomeCompleto, chilometriDaPercorrere, eta);


    //popolo i dati nel biglietto

    dipslayName.innerHTML = nomeCompleto;
    dipslayKm.innerHTML = chilometriDaPercorrere;
    dipslayEta.innerHTML = eta;


    // Creo parte di logica per lo sconto, in base all'età dell'utente

})




