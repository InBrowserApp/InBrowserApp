## Riunisci le icone SVG in un unico sprite

Scegli almeno due file SVG oppure prova l’esempio. Il generatore inserisce ogni icona in un elemento `<symbol>` e le assegna un ID univoco a partire dal nome del file. Mantiene il viewBox e le proporzioni di ogni icona e rinomina i riferimenti interni per tenere separati gradienti, maschere e tracciati di ritaglio. Controlla le anteprime e rimuovi le icone che non vuoi includere.

## Scarica lo sprite e riutilizza le icone in HTML

Scarica `sprite.svg` e mettilo sullo stesso sito del tuo HTML. Usa il pulsante di copia accanto a un’icona per ottenere un elemento `<svg>` con un riferimento `<use>` come `sprite.svg#home`. Adatta il percorso del file, la larghezza e l’altezza alla tua pagina. Il codice copiato indica che l’icona è decorativa. Se l’icona comunica un significato da sola, dai un’etichetta testuale all’SVG esterno e rimuovi `aria-hidden`.

## Prepara gli SVG per un set di icone riutilizzabili

Usa icone SVG autonome con un `viewBox` o con dimensioni esplicite. Le regole CSS statiche possono essere trasferite direttamente agli elementi a cui si applicano. Se gli stili dipendono da media query o interazioni, converti l’icona in attributi SVG statici o stili in linea prima di aggiungerla. Script, metadati dell’editor e HTML incorporato vengono omessi. I file vengono elaborati nel browser.
