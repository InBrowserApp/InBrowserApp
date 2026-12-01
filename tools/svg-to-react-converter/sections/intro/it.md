## Converti codice SVG in un componente React

Incolla il codice SVG da uno strumento di progettazione o apri un file `.svg`. Prova l’esempio per vedere come vengono convertiti in React un gradiente e un tracciato con contorno. Il convertitore mantiene il `viewBox`, le forme e le definizioni dell’SVG, come gradienti, maschere e tracciati di ritaglio. Usa i nomi degli attributi di React, come `className`, `strokeWidth` e `fillRule`, e converte le dichiarazioni CSS in linea in un oggetto `style`.

## Scegli JSX o TSX e usa il componente

Assegna al componente un nome come `ArrowIcon`. Scegli JSX per JavaScript o TSX per TypeScript con prop SVG tipizzate. Copia il codice o scaricalo come file `.jsx` o `.tsx`. Il componente è l’esportazione predefinita. Importalo nel tuo progetto React e passa all’elemento SVG radice prop come `className`, `width`, `height` o `aria-label`. Il codice usa la trasformazione JSX moderna.

## Verifica stili e riferimenti nell’SVG

La conversione avviene nel browser. L’anteprima mostra l’SVG come immagine e può omettere font e immagini esterni. Il componente esclude gli script, i gestori di eventi in linea, i metadati dell’editor e il codice HTML incorporato in `foreignObject`. Gli ID locali e i selettori CSS rimangono invariati. Usa nomi univoci se più SVG nella stessa pagina condividono ID o selettori, oppure se usi più istanze di un componente che contiene ID.
