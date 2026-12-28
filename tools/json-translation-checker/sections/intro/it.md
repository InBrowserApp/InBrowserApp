## Confrontare due file di lingua JSON

Incolla il testo originale nel campo della lingua di origine e il testo tradotto nel campo della traduzione, oppure apri due file JSON UTF-8. Sugli schermi piccoli la lingua di origine appare per prima. Il rapporto si aggiorna durante la modifica. Scegli una categoria per filtrare l’elenco, poi copia tutti i risultati corrispondenti, compresi quelli oltre le righe visibili. Entrambi i file restano nel browser.

## Trovare le chiavi di traduzione mancanti

Se l’origine contiene `{"menu":{"save":"Save"}}` e la traduzione contiene `{"menu":{}}`, il percorso mancante è `$["menu"]["save"]`. Una chiave chiamata `menu.save` appare come `$["menu.save"]`. Maiuscole e minuscole sono distinte. Gli indici degli array partono da zero. Se manca un intero gruppo, il rapporto lo elenca una sola volta.

Una chiave aggiuntiva appare solo nella traduzione. Una traduzione vuota è una stringa vuota o composta solo da spazi quando l’origine contiene testo. Sostituire una stringa con un numero, un oggetto, un array o `null` ne cambia il tipo. Le chiavi duplicate nello stesso oggetto vanno corrette prima del confronto.

## Controllare i segnaposto nei messaggi tradotti

Cambiare `Hello, {{name}}!` in `Bonjour, {{nom}} !` cambia anche la variabile cercata dall’applicazione. Il controllo confronta segnaposto semplici come `{{name}}`, `{count}` e `{0}`. Possono spostarsi, ma nomi, tipo di parentesi graffe e numero di occorrenze devono coincidere.

Le normali modifiche al testo vengono ignorate. Controlla separatamente grammatica, regole del plurale e messaggi ICU complessi. Per confrontare tutti i valori usa [JSON Diff Path](/it/tools/json-diff-path/). Per i file di traduzione bilingui usa la [verifica traduzioni XLIFF / PO](/it/tools/xliff-po-translation-checker/).
