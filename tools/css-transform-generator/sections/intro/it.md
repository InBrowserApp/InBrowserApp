## Come generare una trasformazione CSS

Sposta un cursore o usa le frecce per piccole modifiche. Scegli un perno nella griglia a nove punti, poi copia le dichiarazioni in una regola CSS. L’anteprima riduce lo zoom quando necessario per mantenere visibili i riquadri originale e trasformato. Questo zoom è distinto dalla scala nel CSS.

Per esempio, queste dichiarazioni spostano una scheda di 24 pixel a destra e la ruotano di 15 gradi attorno all’angolo in alto a sinistra.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Perché l’ordine delle trasformazioni conta?

Il generatore scrive le funzioni in un ordine fisso e omette quelle senza effetto. Per seguire un punto dell’elemento, inizia da destra con `scale()`, `skewY()`, `skewX()`, `rotate()`, poi `translate()`. Mettere la traslazione per ultima in questo calcolo mantiene il movimento orizzontale e verticale allineato agli assi della pagina. Scambiare rotazione e traslazione può cambiare la posizione finale.

## Come funziona l’origine della trasformazione?

Il valore predefinito di `transform-origin` è `50% 50%` per un riquadro HTML. La prima percentuale si misura dal bordo sinistro e la seconda dall’alto. Scegli un angolo per ruotare l’elemento come un pannello incernierato. Cambiare l’origine non ha effetti visibili sulla sola traslazione.

Una trasformazione cambia il modo in cui l’elemento viene disegnato. Gli elementi circostanti continuano a usare il suo spazio originale nel layout. Per rendere graduale il passaggio tra due stati, prova il [generatore CSS di curve Bézier cubiche](/it/tools/css-cubic-bezier-generator/).
