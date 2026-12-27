## Eliminare gli spazi in eccesso mantenendo gli a capo

Incolla testo da una pagina web, da un PDF o da un foglio di calcolo. Per impostazione predefinita lo strumento elimina gli spazi iniziali e finali di ogni riga e riduce a uno gli spazi normali consecutivi. Ad esempio, `Tè   verde` diventa `Tè verde`. Restano invariati l’ordine delle righe, le righe vuote e l’ultimo a capo. Copia il risultato o scarica un file di testo UTF-8. L’elaborazione avviene nel browser.

## Ripulire le celle senza spostare le colonne

Quando copi un intervallo da Excel o Fogli Google, negli appunti le celle sono di solito separate da tabulazioni e le righe da un a capo. Lascia disattivata la conversione delle tabulazioni per ripulire ogni cella separatamente. Due tabulazioni consecutive continuano a indicare una colonna vuota, così puoi incollare il risultato nello stesso intervallo. Poiché i dati vengono trattati come testo semplice, controlla l’anteprima se una cella contiene una tabulazione o un a capo.

Per ottenere semplici righe di testo, converti le tabulazioni in spazi e mantieni attiva la riduzione degli spazi consecutivi. Per togliere solo gli spazi iniziali e finali, disattiva sia la riduzione sia la sostituzione degli spazi unificatori. Controlla nell’anteprima i rientri del codice e l’allineamento dei dati a larghezza fissa.

## Perché rimangono spazi dopo ANNULLA.SPAZI?

La funzione ANNULLA.SPAZI di Excel (TRIM in inglese) agisce sugli spazi normali (`U+0020`). Le pagine web usano spesso uno spazio unificatore (`U+00A0`) per tenere un numero e la sua unità sulla stessa riga. Prima di ripulire le estremità, lo strumento può sostituire questo carattere e lo spazio unificatore stretto (`U+202F`). Disattiva l’opzione per conservare questi vincoli di impaginazione.

Gli altri caratteri, compresi gli spazi a larghezza intera e i segni a larghezza zero, restano invariati. Usa il [Verificatore di caratteri invisibili Unicode](../unicode-invisible-character-checker/) per trovare i segni nascosti o [Rimuovi le interruzioni di riga](../remove-line-breaks/) per riunire le frasi spezzate.
