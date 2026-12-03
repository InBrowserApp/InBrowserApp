## Come confrontare due file Excel o CSV tramite una chiave

Apri la versione precedente come file originale e quella più recente come file aggiornato. Puoi confrontare due cartelle di lavoro Excel, due file CSV oppure un file per tipo. Se una cartella di lavoro contiene più fogli, scegli quello da confrontare. Inserisci i nomi delle colonne nella prima riga compilata di ogni foglio o file CSV.

Scegli una colonna chiave in ogni file, ad esempio SKU, numero d’ordine o ID cliente. Le due colonne chiave possono avere nomi diversi. Ogni record deve avere una chiave univoca e non vuota nel proprio file. Lo strumento abbina le chiavi esattamente come sono scritte: `0012` e `12` sono diversi e l’ordinamento dei file non influisce sul confronto.

## Leggere ed esportare le differenze

Un record aggiunto compare solo nel file aggiornato; un record rimosso compare solo nel file originale. Per i record abbinati, il report mostra il valore originale e quello aggiornato di ogni campo modificato. Il riepilogo conta i record: tre campi modificati nello stesso record contano quindi come una sola modifica.

Prova l’esempio del listino prezzi per vedere un prezzo aggiornato, uno SKU non più disponibile e un nuovo prodotto. Filtra l’anteprima per tipo di modifica oppure scarica il report CSV completo. Apri il report in Excel, Google Sheets o LibreOffice e filtra per modifica, chiave o colonna.

## Cosa viene confrontato

I campi vengono abbinati in base alle intestazioni di colonna. Anche un valore non vuoto in una colonna presente in una sola versione compare nel report. Le celle Excel vengono confrontate usando i valori visualizzati, inclusi i risultati salvati delle formule. Per un confronto coerente, usa le stesse unità di misura e gli stessi formati numerici in entrambe le versioni. I file vengono letti localmente nel browser.
