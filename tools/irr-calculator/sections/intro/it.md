## Calcolare il tasso interno di rendimento

Inserisci l’investimento iniziale come importo positivo. Il calcolatore lo considera un’uscita al tempo zero. Incolla i flussi di cassa netti successivi in ordine, un importo per riga, nella stessa valuta. Usa il segno meno per una spesa aggiuntiva e inserisci `0` per un periodo senza pagamenti. Eliminare uno zero anticipa i pagamenti successivi e modifica il rendimento.

Ogni riga rappresenta la fine di un periodo di uguale durata. Pagamenti annuali danno un TIR annuale; pagamenti mensili un TIR mensile. Per annualizzare un tasso mensile usa `(1 + r)^12 − 1`, dove r è il tasso mensile in forma decimale. Per date irregolari usa la funzione TIR.X di un foglio di calcolo.

## Formula ed esempio del TIR

Il TIR è il tasso di sconto che rende nullo il valore attuale netto. Per un investimento di 1.000 seguito da incassi annuali di 300, 400 e 528, il TIR annuale è **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

Gli incassi ammontano a 1.228, con un guadagno non attualizzato di 228. In Excel inserisci `-1000`, `300`, `400` e `528` nelle celle da A1 a A4 e usa `=TIR.COST(A1:A4)`. Il risultato può essere negativo. Investire 1.000 e ricevere solo 900 un anno dopo dà −10%.

## Quando il TIR è unico?

Questo calcolatore accetta un solo cambio di segno, dalle uscite alle entrate, ignorando gli zeri. Altri cambiamenti possono dare più TIR. Ad esempio, i flussi `-100, 230, -132` hanno due tassi, 10% e 20%. Usa il [calcolatore VAN](/it/tools/npv-calculator/) per confrontare progetti a un tasso di sconto scelto, soprattutto se hanno dimensioni diverse.

Se hai solo valori iniziali e finali senza pagamenti intermedi, prova il [calcolatore CAGR](/it/tools/cagr-calculator/).
