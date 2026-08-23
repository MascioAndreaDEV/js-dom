// JS creo nodi HTML per la manipolazione e strazione dei dati


const userForm = document.getElementById("biglietteria");

const nomeUtenteI = document.getElementById("nome-completo");

const chilometriDaPercorrereI = document.getElementById("chilometri");

const selectEtaI = document.getElementById("eta");


//inizializzo le variabili per la restituzione del biglietto erogato

const displayName = document.getElementById('display-name');

const displayKm = document.getElementById('display-distanza');

const displayEta = document.getElementById('display-età');

const displayCosto = document.getElementById('display-costo');




//console.log(nomeUtenteI, cognomeUtenteI, chilometriDaPercorrereI, selectEtaI, userForm);


//lavoro sul submit del form usando prevent default per evitare il caricamento della pagine e conseguente perdita dei dati.

userForm.addEventListener('submit', function (event) {
    event.preventDefault();

    console.log('prendi i dati da qui')

    //Estrapolo i valori forniti dallo user

    const nomeCompleto = nomeUtenteI.value;

    const chilometriDaPercorrere = Number(chilometriDaPercorrereI.value);

    const eta = selectEtaI.value;

    //creo arrowFunction per il calcolo del prezzo del biglietto
    //JS doc funzione

    /**
     * 
     * @param {number} chilometriDaPercorrere 
     * @returns 
     */

    const costoBigliettoBase = (chilometriDaPercorrere) => chilometriDaPercorrere * 0.21;

    const costoBase = costoBigliettoBase(chilometriDaPercorrere)

    const costoTotale = (costoBigliettoBase, eta) => {
        if (eta === 'minorenne') {
            return (costoBigliettoBase * 0.8)

        }

        else if (eta === 'over-65') {
            return (costoBigliettoBase * 0.6)
        }

        else { return costoBigliettoBase }

    }


    //popolo i dati nel biglietto

    displayName.innerHTML = nomeCompleto;
    displayKm.innerHTML = chilometriDaPercorrere;
    displayCosto.innerHTML = costoTotale(costoBase, eta).toFixed(2) + "$";



    // Creo parte di logica per lo sconto, in base all'età dell'utente

})




