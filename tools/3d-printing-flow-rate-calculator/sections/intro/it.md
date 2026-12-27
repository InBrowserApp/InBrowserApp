## Quanto materiale viene estruso al secondo?

Usa la larghezza della linea indicata nello slicer, che può differire dal diametro dell’ugello. Inserisci l’altezza dello strato e la velocità in mm/s durante la stampa di una linea. Escludi gli spostamenti senza estrusione. La portata volumetrica in mm³/s indica il volume di plastica fusa estrusa ogni secondo. Con il moltiplicatore di estrusione al 100% lo slicer usa il volume nominale. Cambiando la percentuale varia la quantità estrusa.

Per una sezione rettangolare moltiplica la larghezza per l’altezza e poi l’area per la velocità. Con 0,45 mm di larghezza, 0,2 mm di altezza e 100 mm/s, l’area è di 0,09 mm² e la portata richiesta è di 9 mm³/s.

## Calcolare la velocità in base all’hotend

Dividi la portata massima misurata per l’area. A parità di dimensioni, 12 mm³/s corrispondono a circa 133,33 mm/s. Nel modello rettangolare, raddoppiando solo l’altezza dello strato la velocità si dimezza. Controlla a parte le linee di riempimento più larghe e i primi strati più spessi.

Il limite è un esempio. Fai una prova con l’ugello, il filamento e la temperatura previsti e lascia un margine per un’estrusione uniforme. Accelerazione, raffreddamento e percorsi brevi possono ridurre la velocità effettiva. Controlla i percorsi dello slicer nel [Visualizzatore G-code](../gcode-viewer/) o verifica la bobina con il [Calcolatore del filamento residuo](../remaining-filament-calculator/).

## Quando usare le estremità arrotondate

Alcuni slicer modellano la sezione di una linea schiacciata sullo strato precedente come un rettangolo con un semicerchio per lato. Per larghezza w e altezza h l’area è `(w − h) × h + π × h² / 4`. Nell’esempio si ottengono circa 8,14 mm³/s. Scegli il modello del tuo slicer. Un filo sospeso durante la stampa di un ponte ha una sezione diversa.
