## Come invertire i colori di un’immagine

Scegli un PNG, JPEG o WebP statico, trascinalo qui oppure incolla un’immagine dagli appunti. Confronta l’originale con il negativo, poi scarica il PNG invertito alle dimensioni originali in pixel. L’elaborazione resta nel browser.

Usalo per trasformare una schermata scura in una stampa chiara, invertire un disegno al tratto in bianco e nero o visualizzare un negativo bianco e nero acquisito. Tutti i colori cambiano. Per modificare un solo colore, usa il [sostituto colore immagine](/it/tools/image-color-replacer/).

## Cosa succede a ogni pixel?

Per ogni canale rosso, verde e blu, sottrai il valore a 8 bit da 255. Il nero diventa bianco, il rosso ciano e `RGB(32, 100, 220)` diventa `RGB(223, 155, 35)`. L’immagine mantiene lo stesso orientamento.

L’opacità resta invariata. Le aree completamente trasparenti restano invisibili. La conversione dei colori del browser e gli arrotondamenti sui bordi traslucidi possono modificare leggermente i valori RGB. Il PNG contiene i pixel renderizzati. I metadati originali della fotocamera non vengono copiati.

## Posso trasformare un negativo fotografico in positivo?

Invertire una scansione monocromatica produce un’immagine positiva. La pellicola a colori ha spesso una maschera arancione che la semplice inversione non può correggere. Per una scansione monocromatica con neri sbiaditi, regola [luminosità e contrasto](/it/tools/image-brightness-contrast/) dopo l’inversione.

Usa file fino a 64 MiB e 16 megapixel, senza superare 8192 pixel per lato. Per file più grandi, [ridimensiona prima l’immagine](/it/tools/image-resizer/).
