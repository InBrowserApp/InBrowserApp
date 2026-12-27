## Creare un indicatore di caricamento per una pagina web

Scegli un anello rotante, punti pulsanti o barre in movimento. Imposta la larghezza in pixel e la durata di un ciclo in millisecondi. Una durata inferiore rende più veloce l’animazione. Prova **24 px e 900 ms** per un indicatore compatto accanto a «Salvataggio delle modifiche…».

Usa lo sfondo scuro per controllare il colore su un’altra superficie. Lo sfondo dell’anteprima e il comando di pausa restano nel generatore. Solo il colore dell’indicatore viene incluso nel CSS. Il testo eredita il colore dalla pagina, quindi [verifica il contrasto](/it/tools/color-contrast-checker/) con lo sfondo effettivo.

## Dove inserire HTML e CSS

Incolla il CSS nel foglio di stile e inserisci l’HTML dove deve apparire lo stato. L’animazione usa fotogrammi chiave CSS e non richiede librerie JavaScript né file immagine. La tua applicazione controlla quando mostrare lo stato e quando rimuoverlo o sostituirlo con un risultato.

L’anello compie un giro per ciclo. Punti e barre usano tre elementi con ritardi sfalsati. Per usare più design sulla stessa pagina, assegna nomi distinti a ogni gruppo di classi e fotogrammi chiave e aggiorna i relativi riferimenti. Usa il [generatore di animazioni CSS](/it/tools/css-animation-generator/) per creare una transizione tra due stati.

## Rendere utile il messaggio anche senza movimento

L’HTML generato usa `role="status"` per una regione live con annunci non urgenti e `aria-hidden="true"` per la forma decorativa. Per annunci affidabili, inserisci prima una regione di stato vuota nella pagina e aggiornane il contenuto all’inizio dell’operazione. Evita di ripetere il messaggio a ogni ciclo.

L’animazione viene eseguita solo quando è soddisfatta la condizione `prefers-reduced-motion: no-preference`. Con movimento ridotto, la forma resta ferma e il messaggio visibile. Usa un indicatore quando il lavoro rimanente è sconosciuto. Se conosci la percentuale completata, un elemento `<progress>` con etichetta può offrire informazioni più utili.
