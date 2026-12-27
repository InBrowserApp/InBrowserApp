## Trasformare una colonna in un filtro SQL

Copia una colonna senza intestazione e incolla un valore per riga. Scegli **IN** per le corrispondenze o **NOT IN** per escluderle. Copia il frammento dopo il nome della colonna nella query. Il generatore funziona localmente senza collegarsi a un database.

Questi tre codici producono la query mostrata in modalità testo.

```text
0012
O'Brien
ACME, West
```

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

L’apostrofo viene raddoppiato nel letterale SQL. La virgola resta parte dell’ultimo codice. Se i valori sono in una riga separata da virgole, usa prima il [convertitore di elenchi](/it/tools/comma-separated-list-converter/) per mettere ogni elemento su una riga.

## Quando usare gli interi?

Mantieni **Testo** per codici postali, numeri di conto con zeri iniziali e nomi. Inserisci valori grezzi senza virgolette SQL. La modalità interi accetta numeri interi con segno facoltativo e rimuove gli zeri iniziali. Conserva tutte le cifre degli ID grandi, ma la colonna del database deve supportarne l’intervallo.

Le righe vuote sono ignorate. Disattiva la rimozione degli spazi se quelli esterni contano. Rimuovendo i duplicati si conserva la prima occorrenza dopo la formattazione. Per elenchi lunghi metti ogni valore SQL su una riga e usa il [formattatore SQL](/it/tools/sql-formatter-and-linter/) per il resto della query.

## Come vengono gestiti NULL e le barre inverse?

In modalità testo NULL diventa la stringa `'NULL'`. Un valore nullo nel database richiede `IS NULL`. Per includere righe senza codice ed escludere determinati valori usa una condizione come `code NOT IN ('A', 'B') OR code IS NULL`.

Usa SQLite o PostgreSQL con `standard_conforming_strings` abilitato. Le barre inverse restano letterali. Altre impostazioni e database possono interpretarle diversamente. Nel codice applicativo associa i valori come parametri della query. Per grandi insiemi valuta una tabella di appoggio e una join.
