## Trasformare una risposta API in righe SQL

Incolla un oggetto JSON o un array di oggetti oppure apri un file UTF-8. Scegli il database che eseguirà le istruzioni e inserisci il nome di una tabella esistente senza virgolette esterne. Inserisci lo schema separatamente se necessario. Controlla l’anteprima prima di copiare o scaricare SQL. Il convertitore funziona localmente e non si connette al database.

Per esempio, con SQLite e la tabella `users`, questo input

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

produce

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## Come i valori JSON diventano SQL

Ogni chiave distinta di primo livello diventa un nome di colonna tra virgolette. Una chiave mancante e JSON `null` producono entrambi SQL `NULL`, quindi un campo mancante non attiva il valore predefinito della colonna. Le stringhe vuote rimangono vuote. SQLite considera identici i nomi di colonne ASCII che differiscono solo per maiuscole.

I numeri vengono emessi come scritti. Database e tipo di colonna determinano la precisione memorizzata. Mantieni identificativi come `"0012"` come stringhe nelle colonne di testo. I booleani diventano `TRUE` o `FALSE` in PostgreSQL e `1` o `0` in SQLite.

Oggetti e array annidati rimangono insieme come testo JSON. Per dividere proprietà annidate in colonne usa prima lo [strumento per appiattire JSON](../json-flattener/). Per dati di fogli di calcolo usa il [convertitore da CSV a SQL](../csv-to-sql-insert-converter/).

L’output usa gruppi fino a 500 righe. Controlla tipi di colonna, vincoli e permessi prima dell’esecuzione. Ripetere un inserimento può duplicare dati o violare un vincolo di unicità.
