## Trasforma un elenco di URL in segnalibri del browser

Incolla un indirizzo web completo per riga oppure apri un file TXT, CSV o TSV in UTF-8. In un elenco semplice ogni URL diventa il titolo del segnalibro. Per dare un nome ai link e organizzarli in cartelle, copia una tabella da Excel o Google Sheets includendo la riga di intestazione.

### Converti CSV in segnalibri con cartelle

Usa i nomi di colonna `URL`, `Title` e `Folder` in qualsiasi ordine. Solo `URL` è obbligatorio. Separa le colonne con virgole, punti e virgola o tabulazioni. In un file separato da virgole, racchiudi tra virgolette doppie i titoli che contengono una virgola.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Viene creata una cartella Work contenente News e una sottocartella Reading con la guida. Usa `/` tra i nomi delle cartelle, fino a 20 livelli. Lascia vuota la cartella per un segnalibro al livello principale. I percorsi uguali condividono una cartella. Gli URL ripetuti vengono mantenuti, così la stessa risorsa può apparire in cartelle diverse.

### Importa il file HTML scaricato

Controlla i record ignorati prima di scaricare `bookmarks.html`. Sono accettati solo URL HTTP e HTTPS completi senza credenziali incorporate. L’anteprima mostra fino a 50 segnalibri. Il download contiene tutti i segnalibri accettati nel formato Netscape Bookmarks HTML.

Su computer, apri la gestione dei segnalibri o dei preferiti di Chrome o Edge e scegli l’importazione da un file HTML. In Firefox, apri «Gestisci segnalibri», poi «Importa e salva» e «Importa segnalibri da HTML». Una nuova importazione può creare duplicati.

Per raccogliere indirizzi dagli appunti, [estrai gli URL dal testo](/it/tools/url-extractor/). Per controllare un foglio prima dell’importazione, apri l’[editor CSV](/it/tools/csv-editor/).
