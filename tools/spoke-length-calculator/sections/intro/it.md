## Misurare cerchio e mozzo

Usa i millimetri per tutte le misure. Il **diametro effettivo del cerchio (ERD)** è il diametro tra le estremità previste di due raggi opposti. Verifica se il dato del produttore tiene conto dei nipple e delle rondelle previsti. Per misurarlo, inserisci due raggi di lunghezza nota in fori opposti, avvita i nipple alla profondità prevista, avvicina i raggi e aggiungi la distanza tra l’interno dei loro gomiti alle loro due lunghezze.

Misura il **diametro del cerchio dei fori della flangia (PCD)** tra i centri di due fori opposti della stessa flangia. Il diametro del foro è la larghezza di un singolo foro. Per ogni lato misura lungo l’asse dal punto medio tra le superfici di contatto del mozzo con i forcellini al piano centrale della flangia. Al posteriore la cassetta lascia spesso meno spazio a destra.

## Una ruota da 32 raggi con tre incroci

Con ERD di 600 mm e fori del mozzo di 2,6 mm, inserisci 32 raggi e 3 incroci per lato. Una flangia sinistra con PCD di 58 mm e distanza dal centro di 35 mm dà **290,9 mm**. A destra, PCD di 52 mm e distanza di 18 mm danno **290,3 mm**. Ogni lato richiede 16 raggi.

Per ogni lato, siano `R = ERD / 2`, `r = PCD / 2`, `d` la distanza dal centro e `h` il diametro del foro del mozzo. L’angolo in gradi è `a = 360 × incroci / raggi per lato`. Il [teorema del coseno](/it/tools/triangle-calculator/) dà la distanza sul piano. Includendo la distanza assiale e sottraendo il raggio del foro si ottiene `√(R² + r² − 2Rr cos(a) + d²) − h/2`.

## Scegliere la lunghezza da ordinare

Il calcolo presuppone fori equidistanti e uno schema alternato convenzionale. Zero incroci indica una raggiatura radiale. Anche uno schema entro il limite di calcolo di 90° può interferire con le teste dei raggi vicini. Rispetta le indicazioni del produttore del mozzo, soprattutto per freni a disco e ruote motrici.

Confronta il risultato con le misure disponibili e verifica la presa della filettatura nei nipple prima di arrotondare. Mozzi straight pull, cerchi asimmetrici e numeri di raggi diversi richiedono una geometria diversa. Per confrontare i rapporti usa il [calcolatore dei rapporti per bici](/it/tools/bike-gear-calculator/).
