## Convertire una colonna di testo in un elenco YAML

Incolla una colonna di nomi, codici prodotto o dati di test, oppure apri un file TXT UTF-8. La modalità predefinita crea una sequenza YAML con una stringa per ogni riga non vuota. Mantiene l’ordine, i duplicati e gli spazi di ogni riga, anche alle estremità.

Per esempio, incolla queste tre righe.

```text
001
true
North: blue
```

Un lettore YAML vedrà tre stringhe, equivalenti a `["001", "true", "North: blue"]`. Il convertitore aggiunge le virgolette dove necessario, così gli zeri iniziali sono conservati, `true` rimane testo e i due punti non creano una chiave. Puoi copiare il risultato in un file di configurazione o scaricarlo come `.yaml`.

## Mantenere insieme un messaggio o un modello

Scegli l’opzione per una stringa unica per un modello di email, note di rilascio o un paragrafo. L’intero input diventa un solo valore YAML. Le righe vuote e l’interruzione di riga finale sono significative. In entrambe le modalità, i fine riga di Windows e dei vecchi Mac vengono normalizzati in LF.

## E se il testo contiene già delle chiavi?

Questo strumento tratta ogni riga come dato. Non ricava una struttura di configurazione dalla punteggiatura. Per mantenere chiavi e valori esistenti, usa il [convertitore da JSON a YAML](/it/tools/json-to-yaml-converter/), il [convertitore da TOML a YAML](/it/tools/toml-to-yaml-converter/) o il [convertitore .env](/it/tools/env-converter/).
