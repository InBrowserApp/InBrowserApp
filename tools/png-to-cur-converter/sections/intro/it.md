## Come creare un cursore Windows da un PNG

Scegli un PNG con sfondo trasparente. Per un puntatore standard inizia con 32 × 32 pixel; per un disegno più grande prova 48 o 64 pixel. Il convertitore centra l’intera immagine in un quadrato e aggiunge spazio trasparente al lato più corto. Se il puntatore sembra minuscolo, [ritaglia prima i margini vuoti](../transparent-image-trimmer/).

Nell’anteprima ingrandita seleziona la punta della freccia o il centro del mirino. Sposta il mouse sull’area di prova per verificare l’allineamento, quindi scarica il file `.cur` statico. L’immagine rimane nel browser.

## Dove posizionare il punto di clic?

Il punto di clic è il singolo pixel che Windows usa per i clic. Le coordinate iniziano da (0, 0) in alto a sinistra. X aumenta verso destra e Y verso il basso. Per esempio, se la punta della freccia si trova a quattro pixel dal bordo sinistro e due da quello superiore, imposta X su 4 e Y su 2. In un cursore di 32 × 32 pixel, ogni coordinata va da 0 a 31.

## Come usare un file CUR in Windows

Salva il file in una posizione permanente. Premi **Win + R**, digita `main.cpl` e apri la scheda **Puntatori**. Seleziona un ruolo come **Selezione normale**, scegli **Sfoglia**, apri il file CUR e fai clic su **Applica**. Windows può ridimensionare il puntatore in base alle impostazioni dello schermo e di accessibilità.

Rinominare un file PNG o ICO non aggiunge un punto di clic. Usa il [convertitore ICO](../image-to-ico/) per le icone delle applicazioni. I puntatori animati usano un formato diverso: ANI.
