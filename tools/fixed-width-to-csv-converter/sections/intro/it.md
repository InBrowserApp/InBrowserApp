## Dividere un rapporto a larghezza fissa in colonne

Un file a larghezza fissa memorizza ogni campo in una posizione nota. Un nome può contenere spazi e un valore mancante può occupare un’intera colonna di riempimento. Usa le larghezze del tracciato per dividere ogni riga senza indovinare dove finiscono i valori.

Incolla i record o apri un file UTF-8. Inserisci le larghezze in caratteri, incluso il riempimento. Con `4,12,*` il primo campo occupa i caratteri da 1 a 4, il secondo da 5 a 16 e l’ultimo tutto dalla posizione 17.

## Esempio con una virgola nel nome

Dopo aver rimosso gli spazi attorno ai campi, il CSV appare così.

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

Il convertitore racchiude tra virgolette i campi con virgole e raddoppia le virgolette interne. Disattiva la rimozione degli spazi per conservare il riempimento. Le righe vuote sono ignorate. Le righe brevi conservano il testo disponibile e lasciano vuoti i campi mancanti. Se un record è troppo lungo, modifica le larghezze o aggiungi una colonna jolly finale prima di esportare.

## Controllare la struttura del file

Le larghezze contano i punti di codice Unicode. Un carattere largo può occupare due posizioni sullo schermo e un accento combinato può usare un punto di codice aggiuntivo. I tracciati basati su byte possono avere confini diversi. Per una codifica precedente usa prima il [convertitore di codifica testo](/it/tools/text-encoding-converter/). Per dati separati da tabulazioni usa il [convertitore delimitatori CSV](/it/tools/csv-delimiter-converter/).

La conversione è locale. I fogli di calcolo possono eliminare gli zeri iniziali o eseguire formule. Importa identificativi e campi non attendibili come testo. Usa l’[editor CSV](/it/tools/csv-editor/) per esaminare i record convertiti.
