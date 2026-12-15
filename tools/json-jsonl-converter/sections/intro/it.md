## Convertire un array JSON in JSON Lines

Scegli **JSON → JSONL** e incolla un array JSON. Seleziona **Converti in JSONL** per mettere ogni elemento su una riga separata. La conversione parte subito quando apri un file con codifica UTF-8 o carichi l’esempio. Se il file ha estensione `.jsonl` o `.ndjson`, il convertitore seleziona automaticamente la direzione inversa.

Per esempio, un’API può restituire due eventi in un unico array.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

Il file JSONL contiene due record, senza parentesi quadre attorno all’insieme né virgole tra le righe.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## Convertire JSONL o NDJSON in un array JSON

Scegli **JSONL → JSON** per riunire voci di log o record esportati in un unico array. Ogni riga non vuota deve contenere un solo valore JSON completo. Un record può essere un oggetto, una stringa, un numero, un valore booleano, `null` o un array. Un array annidato rimane un unico elemento.

Il convertitore salta le righe vuote e, se un record è incompleto, indica il numero di riga del file originale. Correggi la riga e ripeti la conversione oppure apri il [Visualizzatore e validatore JSONL](/it/tools/jsonl-viewer/) per esaminare i singoli record.

## Che cosa rimane invariato durante la conversione?

Il convertitore conserva l’ordine dei record, tutte le cifre degli ID numerici come `9007199254740993` e gli spazi nelle stringhe. Per mantenere il record su una sola riga, rappresenta gli a capo nelle stringhe con la sequenza di escape `\n`. Un singolo oggetto JSON occupa una riga. Se riconverti questa riga in JSON, ottieni un array che contiene l’oggetto. Un array vuoto produce un file JSONL vuoto.

I file restano nel browser. Puoi copiare o scaricare il risultato completo anche quando l’anteprima ne mostra solo una parte. Se ti serve un foglio di calcolo con una riga per oggetto, usa il [Convertitore da JSONL a CSV](/it/tools/jsonl-to-csv-converter/).
