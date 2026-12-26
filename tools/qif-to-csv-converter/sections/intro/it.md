## Come aprire un file QIF in Excel

Scegli un file Quicken Interchange Format o prova l’esempio. Controlla date, beneficiari e importi, poi scarica il CSV. La conversione avviene nel browser e non richiede l’accesso alla banca.

In Excel importa tramite **Dati → Da testo/CSV**. Seleziona UTF-8 e la virgola come separatore. Importa le date come testo se l’ordine non è chiaro: `03/04/2025` può indicare il 4 marzo o il 3 aprile. Per gli importi usa i separatori decimale e delle migliaia del conto di origine. Aprendo direttamente il CSV, il foglio di calcolo potrebbe modificare i valori.

## Cosa succede alle transazioni suddivise?

Un record QIF termina con `^`. La riga D contiene la data, P il beneficiario e T l’importo totale. Un acquisto di **−45,00**, suddiviso tra alimentari per −30,00 e articoli per la casa per −15,00, produce una riga CSV con −45,00 nella colonna dell’importo. La cella dei dettagli conserva insieme categoria, nota e importo. Sommando la colonna, l’acquisto viene contato una sola volta.

## Conti supportati e limiti

Usa esportazioni da conti bancari, contanti, carte di credito, attività o passività. I nomi dei conti vengono letti quando presenti; gli elenchi, come le categorie, vengono ignorati. Esporta gli investimenti separatamente. La tabella non è un backup di tutte le impostazioni di Quicken: conserva il file originale.

Il file può contenere fino a 50.000 transazioni ed essere grande fino a 8 MiB. UTF-8 è supportato con o senza indicatore dell’ordine dei byte (BOM); UTF-16 richiede il BOM. Se la decodifica UTF-8 fallisce, controlla attentamente l’anteprima Windows-1252. Al testo simile a una formula di un foglio di calcolo può essere aggiunto un apostrofo iniziale. Per altri estratti usa [OFX o QFX in Excel](../ofx-to-excel/). Modifica le colonne prima dell’importazione nell’[editor CSV](../csv-editor/).
