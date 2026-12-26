## Come trovare i numeri mancanti in una colonna

Incolla fino a 100.000 valori di Excel senza intestazione, in qualsiasi ordine. Usa interi non negativi di massimo 30 cifre, senza prefissi né separatori delle migliaia. La virgola separa i valori, quindi scrivi mille come `1000`. Il controllo procede di uno in uno dal minimo al massimo inclusi. **Inizio** e **Fine** possono estendere l’intervallo senza escludere valori. I campi vuoti si ricavano dall’elenco.

## Esempio con un numero di fattura ripetuto

In `0012, 0010, 0012, 0015` mancano `0011`, `0013`, `0014`. Il secondo `0012` viene ignorato. Imposta `0009` come inizio per includere anche quel numero. Gli zeri iniziali si conservano se tutti i numeri hanno la stessa lunghezza e almeno uno è completato con zeri.

Copia un numero per riga o raggruppa quelli consecutivi in intervalli come `0013–0014`. Oltre 50.000 numeri mancanti il raggruppamento è automatico. Prima di incollare, imposta la colonna di destinazione come testo per conservare gli zeri iniziali e i codici lunghi.

## Un salto indica sempre un documento mancante?

Controlla i documenti originali. Un numero può essere riservato o una fattura annullata. Per lettere o salti intenzionali, usa il [confronto elenchi](../list-comparer/) con l’elenco completo di riferimento. Per un passo costante diverso da uno usa la [calcolatrice di successioni](../sequence-calculator/).
