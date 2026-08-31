// JS creo nodi HTML per la manipolazione e strazione dei dati


const userForm = document.getElementById("form-biglietteria");

const nomeUtenteI = document.getElementById("nome-completo");

const chilometriDaPercorrereI = document.getElementById("chilometri");

const selectEtaI = document.getElementById("eta");


//inizializzo le variabili per la restituzione del biglietto erogato

const displayName = document.getElementById('display-name');

const displayKm = document.getElementById('display-distanza');

const displayEta = document.getElementById('display-età');

const displayCosto = document.getElementById('display-costo');

//collego il nodo del codice PNR

const codicePnr = document.getElementById('display-pnr');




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

    const costoBigliettoBase = (km) => km * 0.21;

    const prezzoBase = costoBigliettoBase(chilometriDaPercorrere);

    // Creo parte di logica per lo sconto, in base all'età dell'utente

    const costoTotale = (prezzoBase, eta) => {
        if (eta === 'minorenne') {
            return (prezzoBase * 0.8)

        }

        else if (eta === 'over-65') {
            return (prezzoBase * 0.6)
        }

        else { return prezzoBase }

    }


    //popolo i dati nel biglietto

    displayName.innerHTML = nomeCompleto;
    displayKm.innerHTML = chilometriDaPercorrere;
    displayCosto.innerHTML = costoTotale(prezzoBase, eta).toFixed(2) + "$";

    //mostro il biglietto solo al submit del form

    const displayBiglietto = document.getElementById('bigliettoErogato');

    displayBiglietto.classList.remove('d-none');

    //creao la generazione di un codice PNR del biglietto

    const generaPnr = (Math.floor(Math.random() * 900000) + 100000);

    //Assegno codice PNR al displayBiglietto

    codicePnr.innerHTML = generaPnr;




})

/* creo hamburger menu, dichiaro variabili per collegare nodo HTML*/

const hambMenu = document.querySelector('.hamburger-menu');

const menuButton = document.getElementById('hamburger-btn');


/* mostro il menu solo quando cliccato, aggiunto un ascoltatore di eventi al button*/

menuButton.addEventListener('click', function () {
    hambMenu.classList.toggle('d-none')

})

/*utilizzo la stessa logica per chiudere il menù*/

const exitMenuBtn = document.querySelector('.exit-menu-btn')

exitMenuBtn.addEventListener('click', function () {

    hambMenu.classList.toggle('d-none')

})


/*inzializzo logica per apertura e chiusura chat assistenza*/

const chatAssistenza = document.querySelector('.service-chat');

const openChatButton = document.getElementById('chat-button');

const closeChatButton = document.querySelector('.close-button');

/*toggle classe D-none per mostrare chat solo quando clicco*/

openChatButton.addEventListener('click', function () {
    chatAssistenza.classList.toggle('d-none');

})

closeChatButton.addEventListener('click', function () {

    chatAssistenza.classList.toggle('d-none');
})


