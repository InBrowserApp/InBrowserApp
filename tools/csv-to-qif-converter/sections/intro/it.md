## Convertire un estratto conto in QIF

Apri un’esportazione CSV o TSV relativa a un solo conto e a una sola valuta. Se sopra la tabella compare un titolo, seleziona la riga con i nomi delle colonne. Abbina data, beneficiario e importo. Se addebiti e accrediti sono in colonne separate, abbina gli addebiti alle uscite e gli accrediti alle entrate.

Confronta i totali con l’estratto conto. Un acquisto deve essere negativo e un accredito positivo. Se la banca indica gli acquisti con carta come positivi, inverti i segni della colonna unica degli importi. Per `1,234`, scegli esplicitamente il separatore decimale e controlla se l’anteprima mostra l’intero 1234 o il decimale 1.234.

## Scegliere separatamente le date di ingresso e uscita

In un CSV con il giorno per primo, `03/04/2026` significa 3 aprile. Scegliendo il mese per primo nell’output QIF, la data diventa `D04/03/2026`. Seleziona lo stesso ordine nel programma di destinazione. Controlla il primo record prima di importare tutto il file.

Per un pagamento di 48.25, `T-48.25` indica l’importo con segno. Le righe `P`, `M` e `L` contengono beneficiario, promemoria e categoria. Ogni movimento termina con `^`. Le interruzioni di riga nei campi diventano spazi. I due punti possono separare categoria e sottocategoria, come in `Food:Groceries`.

## Cosa posso importare?

Il file scaricato è un Quicken Interchange Format in UTF-8 per un conto bancario, di carta di credito o contanti. Scegli nel programma il conto di destinazione e la valuta corrispondenti. Il supporto varia secondo il programma e la versione. Controlla i duplicati prima di importare due volte le stesse date.

Sono consentiti fino a 50.000 righe di dati e 8 MiB. Ogni riga rappresenta un movimento. Operazioni di investimento, trasferimenti tra conti e categorie suddivise non sono supportati. Per correggere le righe usa l’[editor CSV](/it/tools/csv-editor/). Se il programma richiede dati del conto e codice valuta, prova [CSV in OFX](/it/tools/csv-to-ofx-converter/). Per esaminare un QIF esistente usa [QIF in CSV](/it/tools/qif-to-csv-converter/).
