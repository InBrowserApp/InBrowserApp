## Cifrare un file nel formato age

Apri **Cifra** e scegli un file. Seleziona **Frase segreta** per proteggerlo con una frase che puoi ricordare, oppure usa **Chiavi pubbliche dei destinatari** per cifrarlo per chi possiede una chiave age. Inserisci un destinatario per riga o scegli un file di destinatari. Ogni destinatario elencato può decifrare il file `.age` risultante con la propria chiave privata. Dopo la cifratura, scegli **Scarica file**.

## Decifrare un file age nel browser

Apri **Decifra** e scegli un file age binario o con armatura ASCII. Inserisci la frase originale oppure scegli **Chiave privata** e inserisci la chiave o seleziona il relativo file di identità. Il browser controlla il file cifrato prima di rendere disponibile il risultato. Poiché age memorizza il contenuto del file, il nome decifrato viene suggerito in base al nome selezionato.

## Usare gli stessi file con la riga di comando age

Lo strumento supporta chiavi pubbliche native `age1` e ibride `age1pq1` e le relative chiavi private. Ad esempio, `age -p -o report.pdf.age report.pdf` crea un file cifrato con frase segreta e `age -d -i key.txt -o report.pdf report.pdf.age` apre un file cifrato per destinatari. I file con fattore di lavoro della frase segreta superiore a 18 richiedono la riga di comando age. Il browser elabora file e credenziali localmente.
