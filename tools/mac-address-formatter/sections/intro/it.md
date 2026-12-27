## Convertire gli indirizzi MAC tra formati

Incolla un indirizzo MAC a 48 bit per riga. Puoi usare formati diversi nelle varie righe. Scegli un formato di output e passa al minuscolo se necessario. Copia la colonna formattata in un foglio di calcolo o scarica un file di testo. L’elenco rimane nel browser.

Per esempio, un’esportazione dell’inventario Windows può mostrare `00-00-5E-00-53-AB`, mentre uno switch Cisco indica lo stesso indirizzo come `0000.5e00.53ab`. Per confrontare i due elenchi, applica a entrambi lo stesso formato e usa il [confronto di elenchi](../list-comparer/).

## Quattro modi di scrivere lo stesso indirizzo

- I **due punti** separano sei byte, come in `00:00:5E:00:53:AB`.
- Anche i **trattini** separano i byte, come in `00-00-5E-00-53-AB`.
- I **punti Cisco** separano tre gruppi di quattro caratteri, come in `0000.5E00.53AB`.
- Il formato **esadecimale senza separatori** usa tutti i 12 caratteri, come in `00005E0053AB`.

La modifica dei separatori o delle maiuscole e minuscole mantiene intatti tutti i 48 bit. Gli zeri iniziali, i duplicati e l’ordine delle righe non vuote vengono conservati. Formatta le celle del foglio di calcolo come testo prima di incollare per evitare la conversione automatica in numeri.

## Perché una riga non è valida?

Usa le cifre `0–9` e le lettere `A–F` o `a–f`. Controlla se mancano zeri, se ci sono separatori misti o colonne aggiuntive. Un prefisso del produttore o un identificatore a 64 bit non è un indirizzo completo a 48 bit. Seleziona la prima riga non valida per correggerla prima dell’esportazione. Ogni gruppo può contenere fino a 5.000 indirizzi e 100.000 caratteri.

Lo strumento controlla solo la sintassi. Non verifica la proprietà del dispositivo né modifica le impostazioni di rete. Per controllare un prefisso registrato, usa la [ricerca di indirizzi MAC](../mac-address-lookup/).
