## Centrare elementi con CSS Flexbox

Scegli l’esempio centrato e copia il CSS. Applica la classe `.container` all’elemento padre o sostituisci il selettore con il tuo. I figli diretti diventano elementi flex. Per centrare verticalmente un modulo di accesso, assegna al padre un’altezza aggiuntiva, per esempio `min-height: 100dvh` per l’intero schermo.

Con `flex-direction: row` nella scrittura orizzontale, `justify-content` distribuisce lo spazio orizzontalmente e `align-items` posiziona gli elementi verticalmente. Passando a `column`, gli assi si scambiano. L’inizio di una riga segue la direzione del testo del documento. Invertire una riga cambia l’ordine visivo, ma la navigazione da tastiera mantiene l’ordine del documento.

## Distribuire una barra degli strumenti o mandare a capo le etichette

Per una barra con due gruppi, `space-between` li spinge alle estremità opposte quando c’è spazio disponibile. Un `gap` di 12px mantiene almeno 12 pixel tra elementi adiacenti. Non aggiunge spazio interno attorno al contenitore. Se i figli crescono fino a occupare tutto lo spazio, cambiare `justify-content` potrebbe non avere effetti visibili.

Prova l’esempio su più righe e cambia il numero di elementi. Con `flex-wrap: wrap`, gli elementi passano a una nuova riga quando non entrano più. Usa `align-content` per posizionare le righe come gruppo quando c’è spazio aggiuntivo sull’asse trasversale. Non ha effetto con `nowrap`.

Ogni riga flex distribuisce lo spazio indipendentemente. Se le schede devono allinearsi in colonne su più righe, prova il [generatore CSS Grid](/it/tools/css-grid-generator/).
