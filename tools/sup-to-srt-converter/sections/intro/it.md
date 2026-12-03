## Come convertire i sottotitoli Blu-ray SUP o PGS in SRT con l’OCR

1. Apri un file `.sup` o `.pgs` a sé stante, estratto da una traccia di sottotitoli Blu-ray. Lo strumento legge le immagini e i codici temporali sul tuo dispositivo.
2. Scegli la lingua del testo nelle immagini e seleziona **Riconosci il testo**. Il browser carica il motore OCR e i dati della lingua, quindi elabora le immagini sul dispositivo.
3. Usa **Precedente**, **Successivo** o **Vai al sottotitolo** per controllare ogni immagine e correggere il testo. Seleziona **Scarica SRT** per salvare i sottotitoli corretti con i tempi originali.

## Perché serve il riconoscimento del testo per i sottotitoli PGS?

Il formato PGS memorizza ogni sottotitolo come immagine bitmap. Le parole fanno parte dell’immagine. L’OCR riconosce i caratteri nelle immagini per poterli scrivere nel file SRT. Controlla l’ortografia, la punteggiatura e le interruzioni di riga, soprattutto quando compaiono caratteri decorativi, scritte sui cartelli o titoli di testa e di coda. Se l’OCR salta un sottotitolo, puoi trascriverlo a mano. Ripetere l’OCR riempie le voci vuote e conserva il testo già presente.

## Come vengono conservati i tempi dei sottotitoli?

Il convertitore riprende i tempi originali in cui ogni sottotitolo compare e scompare e li scrive nel file SRT con precisione al millisecondo. Ad esempio, un’immagine mostrata da `00:00:01,023` a `00:00:03,017` conserva lo stesso intervallo nel file esportato. I sottotitoli senza testo o senza un tempo di fine vengono saltati. Il formato SRT salva testo e codici temporali. Durante l’esportazione si perdono posizione delle immagini, colori e stili tipografici.
