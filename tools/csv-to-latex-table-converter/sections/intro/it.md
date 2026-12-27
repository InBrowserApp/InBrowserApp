## Come creare una tabella LaTeX da CSV o Excel

Incolla dati CSV o celle di Excel o Fogli Google, oppure apri un file CSV o TSV in UTF-8. Il convertitore riconosce virgole, tabulazioni, punti e virgola e barre verticali. Se il numero di colonne non torna, scegli il separatore. Per una cartella di lavoro intera, [esporta prima un foglio in CSV](../spreadsheet-data-export/).

L’allineamento vale per tutte le colonne. Attivando le intestazioni, la prima riga appare in grassetto con una linea sotto. Incolla il risultato nel corpo del documento oppure salvalo come `table.tex` e includilo con `\input{table.tex}`. Il file contiene solo un frammento `tabular`. Per aggiungere una didascalia o un numero, inseriscilo in un ambiente `table`.

## Come vengono gestiti i caratteri speciali?

La riga di dati `"Research & development",25%` diventa `Research \& development & 25\% \\`. La prima & viene stampata, la seconda separa le colonne. Le virgolette che delimitano i campi vengono rimosse durante la lettura. Valori come `0012` mantengono gli zeri iniziali.

Dollari, trattini bassi e barre rovesciate sono testo. Gli a capo tra virgolette diventano spazi. Aggiungi le formule dopo la conversione. Per più lingue puoi usare XeLaTeX con font che includano i caratteri necessari.

## Linee standard o booktabs?

L’opzione predefinita usa `\hline` senza pacchetti aggiuntivi. Per ottenere la spaziatura più ampia e i diversi spessori tipici degli articoli scientifici, attiva **booktabs** e aggiungi `\usepackage{booktabs}` prima di `\begin{document}`. Il codice usa `\toprule` in alto, `\midrule` sotto le intestazioni e `\bottomrule` in basso.

Il testo lungo non va a capo automaticamente e la tabella non si divide tra le pagine. Rimuovi le colonne superflue con l’[editor CSV](../csv-editor/) e controlla il risultato nel documento o nell’[anteprima LaTeX](../latex-previewer/).
