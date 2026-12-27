## Aprire un estratto MT940 in Excel

Scegli un estratto conto bancario SWIFT MT940 in testo semplice, spesso salvato come `.sta`, `.mt940` o `.txt`. Controlla l’anteprima e scarica il CSV. La conversione avviene nel browser. Usa UTF-8 quando disponibile. Se lo strumento rileva una codifica diversa, prova Windows-1252. Confronta nomi e accenti con l’originale.

In Excel importa il CSV come UTF-8 con la virgola come delimitatore. Imposta conti, date e riferimenti come **Testo** per conservare gli zeri iniziali. Gli importi usano il punto decimale. Filtra per conto e valuta prima di sommarli.

## Come leggere le transazioni

Ogni registrazione `:61:` produce una riga. Dal punto di vista del titolare, un addebito `D12,50` diventa **-12.50** e un accredito `C25,00` diventa **25.00**. Un addebito stornato (`RD`) è positivo e un accredito stornato (`RC`) è negativo. I saldi iniziale e finale sono esclusi.

- `:25:` identifica il conto. Il saldo iniziale fornisce la valuta dell’estratto.
- La data valuta mantiene il formato **YYMMDD**. La data di registrazione facoltativa mantiene **MMDD**. Il file non specifica il secolo.
- Il CSV conserva il codice della transazione, i riferimenti e gli eventuali dettagli `:86:`. I codici specifici della banca restano testo. Un apostrofo iniziale può proteggere il testo simile a una formula di un foglio di calcolo.

## Quali file sono supportati?

Usa estratti completi con saldi iniziali `:60F:` o `:60M:` e saldi finali `:62F:` o `:62M:`. Il limite è 8 MiB e 50.000 transazioni. Il convertitore non riconcilia i saldi né elabora rapporti infragiornalieri MT942. Conserva l’estratto originale per la verifica.

Per estratti XML ISO 20022 usa [CAMT.053 in CSV](/it/tools/camt-to-csv-converter/). Per creare una cartella di lavoro usa [CSV in XLSX](/it/tools/csv-to-xlsx-converter/).
