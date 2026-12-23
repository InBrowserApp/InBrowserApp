## Converti record XML in righe di un foglio di calcolo

Incolla XML o apri un file UTF-8. Il convertitore suggerisce un elemento ripetuto. Controlla percorso e numero di corrispondenze, poi scegli virgola, punto e virgola o tabulazione e scarica il risultato. L’elaborazione resta nel browser.

Ad esempio, con due elementi `<item>` dentro `<catalog>`, seleziona `/catalog/item` per ottenere due righe. Una voce come `<item id="007"><name>Tea</name></item>` produce `item/@id` e `item/name` con i valori `007` e `Tea`. Importa la colonna ID come testo nel foglio di calcolo per conservare gli zeri iniziali.

## Come vengono gestiti i campi XML annidati?

- I nomi degli elementi formano percorsi separati da `/`. Gli attributi iniziano con `@`. I prefissi dei namespace rimangono nei nomi. Le dichiarazioni dei namespace sono omesse.
- I campi ripetuti usano colonne separate come `item/tag` e `item/tag[2]`. Valori mancanti e campi vuoti appaiono come celle vuote. Le colonne seguono l’ordine di prima comparsa dei campi.
- Scegliere un elemento di riga più profondo esclude i suoi antenati e fratelli. Ad esempio, `/catalog/item/tag` produce una riga per tag, senza l’ID dell’elemento.

## Cosa controllare prima di aprire il CSV?

I campi con separatori, virgolette o interruzioni di riga vengono automaticamente racchiusi tra virgolette. Per valori che potrebbero essere eseguiti come formule, il convertitore offre un prefisso apostrofo, attivo per impostazione predefinita. Mantienilo attivo per dati sconosciuti.

Il CSV funziona meglio con record regolari. Non può conservare l’ordine del testo mescolato a elementi figli né distinguere valori mancanti da vuoti. Per dati gerarchici prova il [convertitore da XML a JSON](/it/tools/xml-to-json-converter/). Per modificare la tabella risultante apri l’[editor CSV](/it/tools/csv-editor/).
