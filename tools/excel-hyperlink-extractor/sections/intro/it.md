## Come estrarre collegamenti da Excel

Scegli un file `.xlsx` o `.xlsm` non crittografato fino a 32 MiB. Seleziona un foglio o cerca per destinazione, indirizzo di cella o testo del link. Copia una destinazione, tutte le corrispondenze una per riga oppure scarica un CSV con foglio, cella, destinazione e testo. I link ripetuti conservano le posizioni originali.

Per esempio, un catalogo può mostrare **Manuale** in B7 mentre la destinazione reale è `https://example.org/manual.pdf`. Esportare solo il testo visibile perderebbe quell’indirizzo. Un link interno come `#Prices!A1` punta a una cella della stessa cartella di lavoro.

## Quali collegamenti sono inclusi?

Lo strumento legge link inseriti nelle celle e formule dirette come `=HYPERLINK("https://example.org","Guide")` con destinazione tra virgolette. Un intervallo collegato appare una volta con il testo della prima cella. I valori salvati possono differire dalla formattazione mostrata in Excel. I percorsi relativi rimangono relativi.

Le formule che costruiscono una destinazione da altre celle non vengono valutate. Esaminale nell’[estrattore di formule Excel](../excel-formula-extractor/). I link su immagini e forme sono esclusi. Per indirizzi in testo semplice, incolla le celle nell’[estrattore URL](../url-extractor/).

L’elaborazione rimane nel browser. Controlla le destinazioni prima di usarle. Per evitare che il testo venga interpretato come una formula, durante l’esportazione in CSV può essere aggiunto un apostrofo a inizio campo o dopo un separatore, anche all’interno di un indirizzo di destinazione. Per ottenere l’indirizzo originale, copialo dai risultati.
