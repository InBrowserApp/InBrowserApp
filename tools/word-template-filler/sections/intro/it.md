## Come compilare un modello Word a partire da un CSV

Nel documento Word, digita un segnaposto come `{{Name}}` dove deve comparire un valore. Nel CSV, usa `Name` come intestazione di colonna e inserisci il valore di ogni destinatario in una riga distinta. Seleziona il **Modello Word** e i **Dati CSV**, poi scegli **Genera file Word** e **Scarica ZIP**.

Per esempio, scrivi `Congratulazioni, {{Name}}!` in un modello di attestato. Con `Name` come intestazione e una riga per `Alex` e una per `Mina`, otterrai due file Word con i rispettivi nomi. I file vengono numerati nell’ordine delle righe del CSV.

## Preparare il modello e i dati

Salva il modello come DOCX non crittografato. Puoi usare i segnaposto di testo nei paragrafi, nelle tabelle, nelle intestazioni e nei piè di pagina. Il testo inserito riprende la formattazione del segnaposto, che puoi impostare prima in Word.

Usa la prima riga del CSV per i nomi delle colonne e assegna un nome univoco a ciascuna. Rispetta maiuscole, minuscole e spazi di ogni segnaposto, come in `{{First name}}`. Puoi lasciare le colonne aggiuntive nel CSV. Se una cella è vuota, anche il campo corrispondente resta vuoto. Salva i fogli di calcolo come CSV con codifica UTF-8 per conservare i caratteri accentati e non latini. I valori di testo come `00123` mantengono gli zeri iniziali.

## Aprire e controllare i file Word generati

Estrai il contenuto dello ZIP e controlla uno dei DOCX generati prima di inviare gli altri. Il modello, i dati e i file creati restano nel browser. Puoi aprire un risultato con il [Visualizzatore Microsoft Word](../microsoft-word-viewer/) oppure usare [Confronta documenti Word](../compare-word-documents/) per verificare le differenze di testo tra due file.
