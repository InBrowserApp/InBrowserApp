## Come creare un tracciato di ritaglio CSS

Scegli una forma iniziale e trascina i punti numerati. Seleziona un punto per regolare le coordinate X e Y con i cursori, oppure selezionalo e premi una freccia per spostarlo di un punto percentuale. Scegli di nuovo la stessa forma per reimpostarla.

**Aggiungi punto** inserisce un punto a metà strada verso il successivo, anche sul bordo di chiusura tra l’ultimo e il primo. Spostalo per creare una tacca o un nuovo angolo. **Rimuovi punto** elimina il punto selezionato fino a lasciarne tre. Usa il selettore dei punti per raggiungere quelli sovrapposti.

## Come funzionano le coordinate del poligono

Copia la dichiarazione in una regola CSS per un’immagine, un banner o un altro elemento. Per esempio, questo triangolo ha una punta al centro del bordo superiore e una base lungo quello inferiore:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Ogni coppia indica la distanza orizzontale da sinistra e quella verticale dall’alto. Il browser collega i punti in ordine e chiude il poligono. Se i bordi si incrociano, riporta i punti nell’ordine del contorno. Le percentuali si adattano alla larghezza e all’altezza dell’elemento, quindi un’anteprima quadrata si allunga su un banner largo.

Il ritaglio nasconde l’area esterna al poligono, incluso il testo presente. Il riquadro rettangolare originale continua a occupare spazio nel layout. Per angoli arrotondati, prova il [generatore CSS di bordi arrotondati](/it/tools/css-border-radius-generator/). Per riempire la forma con una sfumatura, usa il [generatore di sfumature CSS](/it/tools/css-gradient-generator/).
