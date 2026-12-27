## Come misurare un tracciato SVG

Copia il testo nell’attributo `d` di un singolo elemento `<path>`. Incollalo senza le virgolette. Il browser stima la lunghezza totale in unità utente SVG locali con `getTotalLength()`. L’anteprima viene adattata senza modificare le misure. Il riquadro indica i limiti geometrici prima di spessore del tratto, marcatori e trasformazioni.

Prova `M0 0 H3 V4 Z`. I primi due lati misurano 3 e 4 unità. Il comando di chiusura `Z` aggiunge una diagonale di 5 unità per un perimetro di 12. Senza `Z` la lunghezza scende a 7.

## Trovare un punto su una curva

Sposta il cursore per posizionare un indicatore a una percentuale della distanza totale. Al 50% del triangolo chiuso si trova a 6 unità dall’inizio in `(3, 3)`. Su una curva di Bézier metà distanza può differire dal punto con parametro 0,5. Il browser usa `getPointAtLength()`. Un nuovo comando di movimento avvia un sottotracciato separato. Il vuoto non aggiunge lunghezza e l’indicatore può saltare.

## Usare la lunghezza per animare un tratto

Per un tracciato continuo imposta `stroke-dasharray` e `stroke-dashoffset` alla lunghezza copiata e anima lo scostamento fino a zero con i [fotogrammi chiave CSS](/it/tools/css-animation-generator/). Usa valori senza unità. Se l’elemento imposta `pathLength`, usa quella scala per i trattini. Ogni sottotracciato riavvia il motivo.

Lo stesso tracciato può apparire più grande o piccolo secondo viewBox, dimensione CSS e trasformazioni. Un’unità utente non equivale necessariamente a un pixel dello schermo. Controlla l’opera completa nel [visualizzatore SVG](/it/tools/svg-viewer/). Curve e archi possono dare stime leggermente diverse tra browser.
