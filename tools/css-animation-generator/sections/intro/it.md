## Creare un’animazione CSS con due fotogrammi chiave

Scegli una preimpostazione e modifica separatamente l’inizio e la fine. Per far comparire gradualmente una scheda mentre sale, parti da uno spostamento verticale di 40 px e un’opacità dello 0%. Termina con uno spostamento di 0 px e un’opacità del 100%. Gli spostamenti positivi muovono l’elemento verso destra o verso il basso. Una scala del 100% mantiene le dimensioni originali.

Imposta la durata e la funzione di temporizzazione, poi avvia l’anteprima. Puoi metterla in pausa per esaminare il movimento o riavviarla dall’inizio. Quando modifichi un valore, la riproduzione si interrompe per mostrare il fotogramma chiave selezionato. Usa «Ripristina preimpostazione» per recuperare i valori del modello scelto.

## Applicare l’animazione a un elemento

Copia il CSS nel foglio di stile e aggiungi la classe `animated` a un elemento, ad esempio `<div class="animated">Hello</div>`. La regola `@keyframes` definisce i due stati. La proprietà abbreviata `animation` li applica alla classe. Per usare più animazioni generate nella stessa pagina, assegna un nome diverso a ogni classe e a ogni regola dei fotogrammi chiave e aggiorna il riferimento nella proprietà abbreviata.

Finché è attiva, l’animazione sostituisce la trasformazione e l’opacità esistenti. Se una trasformazione serve già a posizionare l’elemento nella pagina, racchiudilo in un contenitore e anima quest’ultimo. L’esempio presuppone una direzione di scrittura da sinistra a destra. In un contesto di scrittura da destra a sinistra, la rotazione CSS può cambiare verso.

## Ritmo, ripetizione e riduzione del movimento

Usa `ease-out` per un’entrata o `linear` per una rotazione a velocità costante. La riproduzione singola mantiene l’ultimo fotogramma chiave. In ciclo, l’animazione torna di scatto all’inizio dopo ogni passaggio. In modalità avanti e indietro, il movimento cambia verso a ogni passaggio, quindi un’andata e un ritorno richiedono il doppio della durata scelta.

L’anteprima parte solo su richiesta. La classe copiata avvia l’animazione automaticamente solo se la condizione `prefers-reduced-motion: no-preference` è soddisfatta. Assicurati che l’elemento resti utilizzabile senza animazione e offri un modo per mettere in pausa i movimenti continui sulla pagina.

Prova il [generatore di trasformazioni CSS](/it/tools/css-transform-generator/) per esplorare diverse origini di trasformazione o il [generatore di curve di Bézier cubiche CSS](/it/tools/css-cubic-bezier-generator/) per creare una funzione di temporizzazione personalizzata per il foglio di stile.
