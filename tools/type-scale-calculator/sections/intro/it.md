## Creare una scala tipografica per il web

Parti dal corpo del testo. Prova un rapporto di 1,125 per una differenza lieve tra etichette e paragrafi o di 1,25 per distinguere meglio i titoli. Scegli quanti livelli aggiungere sopra e sotto la base. Inserisci un titolo reale per confrontare le dimensioni con i caratteri disponibili nel browser.

## Come funziona il rapporto di scala

Per salire di un livello moltiplica la dimensione per il rapporto, per scendere dividila per lo stesso valore. La formula è `size = base × ratio^step`. Con una base di 16 px e un rapporto di 1,25, i due livelli superiori sono 20 px e 25 px. Il primo livello inferiore è 12,8 px. Verifica che il testo più piccolo sia leggibile con lo zoom previsto.

## Usare le variabili CSS

La dimensione del carattere dell’elemento radice html può differire da quella di base del testo. Con una radice di 16 px, 20 px corrispondono a `1.25rem`. Portando la radice a 20 px, gli stessi 20 px diventano `1rem`. Per confrontare singoli valori usa il [Convertitore di PX, REM ed EM](../px-rem-em-converter/).

Incolla il blocco `:root` nel foglio di stile. Usa `font-size: var(--step-0);` per il testo e `font-size: var(--step-2);` per un titolo se la scala comprende quel livello. I livelli negativi hanno nomi come `--step--1`. Le variabili lasciano invariata la dimensione alla radice. Per far crescere un titolo con la larghezza della finestra, interpola fra due dimensioni con il [Calcolatore CSS clamp()](../css-clamp-calculator/).
