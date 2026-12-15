## Come creare una curva di andamento CSS

Scegli un valore predefinito o trascina i due punti di controllo. Puoi anche inserire direttamente le loro coordinate. Seleziona **Riproduci** per confrontare la curva con un movimento lineare della stessa durata. Copia il valore in una transizione CSS o usalo come valore di `animation-timing-function`.

Per esempio, `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` fa iniziare lentamente una modifica di `transform`, poi la accelera e la rallenta. Questa curva equivale a `ease-in-out`. Modifica `300ms` per regolare la durata senza cambiare la curva.

## Come leggere il grafico

L’asse orizzontale mostra il tempo trascorso come frazione della durata. L’asse verticale mostra l’avanzamento dal valore iniziale a quello finale. Un tratto più ripido indica una variazione più veloce. Il grafico descrive la temporizzazione, non il percorso dell’oggetto sullo schermo.

Gli estremi restano in `(0, 0)` e `(1, 1)`. I quattro numeri di `cubic-bezier(x1, y1, x2, y2)` descrivono i due punti di controllo intermedi. CSS richiede che entrambe le coordinate X siano tra 0 e 1. Y può uscire da questo intervallo. Prova `cubic-bezier(0.34, 1.56, 0.64, 1)` per vedere un oggetto superare la destinazione e tornare indietro. Le proprietà con intervalli limitati, come l’opacità, possono nascondere questo effetto.

## Quale valore predefinito usare?

Prova `ease-out` per un elemento che entra rapidamente nella vista e rallenta fino a fermarsi. Usa `ease-in` per un’uscita che accelera. Scegli `linear` per una velocità costante. Quando animi un’interfaccia, rispetta l’impostazione `prefers-reduced-motion` dell’utente. Per un effetto al passaggio del cursore su una scheda, usa il [generatore di ombre CSS](/it/tools/css-box-shadow-generator/) per progettare i due stati dell’ombra.
