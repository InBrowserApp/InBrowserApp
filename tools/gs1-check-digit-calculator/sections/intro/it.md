## Calcolare una cifra di controllo mancante

Scegli il formato del numero completo. Incolla un identificativo per riga, inclusi gli zeri iniziali. Ad esempio, seleziona **GTIN-13 (EAN-13) / GLN** e inserisci `400638133393`. Il calcolatore aggiunge `1` e restituisce `4006381333931`. Inserisci il numero completo per verificarne l’ultima cifra.

Un numero di 12 cifre può essere un UPC-A completo o le prime 12 cifre di un EAN-13. Il formato scelto determina l’operazione. Per un elenco di formati misti, verifica ogni formato separatamente.

## Quale formato GS1 scegliere?

- **GTIN-8 (EAN-8)**: 7 cifre più una cifra di controllo. Un codice UPC-E compresso segue regole diverse.
- **GTIN-12 (UPC-A)**: 11 cifre più una cifra di controllo.
- **GTIN-13 (EAN-13)** e **GLN**: 12 cifre più una cifra di controllo. Un GLN identifica un soggetto o un luogo.
- **GTIN-14**: 13 cifre più una cifra di controllo; spesso identifica una cassa di prodotti.
- **SSCC**: 17 cifre più una cifra di controllo per identificare un’unità logistica, come un pallet. Ometti l’identificatore di applicazione `(00)`.

## Come funziona la cifra di controllo GS1

Partendo dalla cifra più a destra **prima** della cifra di controllo, moltiplica alternativamente per 3 e 1, quindi somma i prodotti. Per `400638133393` la somma è 89. Aggiungendo 1 si ottiene 90, il multiplo di dieci successivo. Se la somma termina già con zero, la cifra di controllo è 0.

Una discrepanza può trovarsi in qualsiasi posizione. Confronta l’intero numero con la fonte prima di modificarlo. Una cifra di controllo corretta non dimostra che GS1 abbia assegnato il numero o che appartenga a una determinata azienda.

Quando incolli i risultati in un foglio di calcolo, imposta la colonna di destinazione come testo per conservare gli zeri iniziali e i numeri lunghi. Usa il [generatore di codici a barre](/it/tools/barcode-generator/) per creare un codice o l’[analizzatore di codici GS1](/it/tools/gs1-barcode-parser/) per separare i campi di una scansione.
