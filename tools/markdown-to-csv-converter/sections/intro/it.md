## Come convertire una tabella Markdown in CSV

Incolla il Markdown originale di un README, di una nota o di una risposta in chat. Puoi anche aprire un file `.md` in UTF-8. Se ci sono più tabelle, scegli quella che ti interessa in base alle intestazioni delle colonne. L’anteprima mostra fino a 10 righe. La copia e il download includono tutta la tabella selezionata, compresa l’intestazione.

Questa tabella ha due colonne. In Markdown i due punti allineano a destra le quantità.

```markdown
| Articolo  | Quantità |
| --------- | -------: |
| Tè, verde |        2 |
| Caffè     |        3 |
```

Il CSV omette la riga di allineamento. La virgola nel nome del primo articolo rimane nel campo tra virgolette.

```csv
"Articolo","Quantità"
"Tè, verde","2"
"Caffè","3"
```

## Perché manca una tabella o compaiono colonne in più?

Usa la sintassi di GitHub con barre verticali, una riga di intestazione e una riga di separazione corrispondente. Lascia una riga vuota prima e dopo la tabella per separarla dal testo. Le tabelle nei blocchi di codice sono considerate esempi. Rimuovi gli accenti gravi che delimitano il blocco per convertire la tabella. Se hai copiato una tabella visualizzata su una pagina web, usa il [convertitore da tabella HTML a CSV](/it/tools/html-to-csv-converter/).

Scrivi `A \| B` per mantenere una barra verticale in una cella. Anteponi alla barra verticale una barra rovesciata anche nel codice in linea. Il convertitore conserva il testo dei link e del codice in linea, elimina i marcatori di enfasi e raddoppia le virgolette nei campi CSV.

## Aprire il file in un foglio di calcolo

Il file scaricato include il marcatore dell’ordine dei byte (BOM) UTF-8 per facilitare il riconoscimento di lettere accentate e altri alfabeti. I valori che sembrano formule sono preceduti da un apostrofo. Importa gli identificativi come testo per conservare gli zeri iniziali. Usa l’[editor CSV](/it/tools/csv-editor/) per modificare i valori o l’[editor di tabelle Markdown](/it/tools/markdown-table-editor/) per la conversione inversa.
