## Che cosa contiene un codice a barre GS1

Un codice a barre GS1 può contenere più valori in una sola scansione. Ogni Application Identifier (AI), detto anche identificatore di dati, indica il significato del valore che lo segue. In `(01)09521234543213(17)271231(10)LOT-204B(21)00042`, l’AI (01) indica il GTIN, il (17) la data di scadenza nel formato YYMMDD (AAMMGG), il (10) il numero di lotto e il (21) il numero di serie. Il risultato mostra ogni campo su una riga e conserva gli zeri iniziali.

## Incollare il testo dello scanner o un URL GS1 Digital Link

Incolla il testo ottenuto leggendo un codice GS1-128, GS1 DataMatrix o QR GS1, oppure usa i dati con parentesi stampati sotto il codice a barre. Puoi anche analizzare direttamente nel browser gli URL GS1 Digital Link come `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231`. Seleziona **Copia i campi** per conservare i valori decodificati in un formato leggibile.

## Controllare i separatori dei campi e le date

Nei dati grezzi, dopo un valore di lunghezza variabile come il numero di lotto, il lettore trasmette un separatore di gruppo se segue un altro campo. Se il lettore omette il separatore, usa i dati con parentesi oppure configura il lettore per trasmetterlo. Nei dati grezzi, l’analizzatore accetta anche `{GS}` come separatore di gruppo visibile. Per distinguere l’AI (15), termine minimo di conservazione, dall’AI (17), data di scadenza, consulta il riferimento ufficiale. [Riferimento degli Application Identifier GS1](https://ref.gs1.org/ai/)
