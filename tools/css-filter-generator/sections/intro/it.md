## Come applicare filtri CSS a un’immagine

Regola i cursori sull’esempio o scegli un PNG, JPEG o WebP statico dal dispositivo. L’immagine rimane nel browser. Passa all’originale per confrontare l’effetto, poi copia la dichiarazione in una regola CSS per l’immagine. Il file originale non viene modificato.

Per una miniatura di prodotto più vivace, prova `filter: contrast(110%) saturate(125%);`. Per mostrare un’immagine monocromatica fino al passaggio del cursore, applica `filter: grayscale(100%);` all’immagine e `filter: none;` al passaggio del cursore. Mantieni visibili le informazioni importanti senza passaggio del cursore sui touchscreen.

## Perché conta l’ordine dei filtri

Il browser applica le funzioni da sinistra a destra. Per esempio, `grayscale(100%) sepia(100%)` produce una tonalità marrone calda. Invertendo l’ordine si ottiene infine un’immagine in scala di grigi. Il generatore usa l’ordine mostrato nei controlli e omette le impostazioni neutre. Reimposta ripristina `filter: none;`.

Luminosità, contrasto e saturazione restano invariati al 100%. Valori maggiori aumentano l’effetto. La rotazione della tonalità sposta i colori di un angolo, mentre la sfocatura usa pixel CSS. I bordi sfocati possono estendersi oltre l’immagine. L’anteprima li ritaglia al bordo.

## Su cosa agisce un filtro CSS?

Un filtro su un contenitore influisce anche sul testo e sugli elementi figli. Applica il filtro all’immagine stessa per mantenere nitide le didascalie. Per sfocare l’area dietro un pannello traslucido, usa `backdrop-filter` sul pannello. Gli effetti CSS sono reversibili, quindi non usare mai la sfocatura per nascondere informazioni private.

Per salvare i pixel modificati come PNG, usa lo [strumento per luminosità e contrasto](/it/tools/image-brightness-contrast/). Per cambiare il contorno visibile, prova il [generatore CSS clip-path](/it/tools/css-clip-path-generator/).
