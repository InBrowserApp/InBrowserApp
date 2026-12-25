## Come mantenere o rimuovere righe che contengono testo

Incolla un registro, una colonna di ID ordine o un elenco di percorsi. Inserisci il testo da cercare e scegli **Mantieni** per estrarre le righe corrispondenti o **Rimuovi** per escluderle. L’originale rimane intatto. Copia il risultato o salvalo come file di testo UTF-8.

Per esempio, cerca `error` in queste tre righe.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

La ricerca predefinita mantiene le ultime due righe perché `error` compare anche in `errors`. Cerca `ERROR` con **Distingui maiuscole e minuscole** attivo per mantenere solo la riga del timeout.

## Cercare all’inizio o alla fine di una riga

Scegli **Rimuovi**, **Inizia con** e `#` per rimuovere le righe di commento. Uno spazio prima di `#` impedisce la corrispondenza. Scegli **Mantieni**, **Termina con** e `.pdf` per mantenere i percorsi PDF. Il punto è letterale e uno spazio dopo l’estensione conta.

Il filtro conserva ordine, spazi e duplicati delle righe selezionate. Le righe vuote contano, ma un’interruzione di riga finale non aggiunge un’altra riga. Per rimuovere i duplicati o ordinare il risultato, usa [Ordinatore di righe di testo](/it/tools/text-line-sorter/).
