## Come generare testo da righe CSV

Incolla un intervallo di un foglio di calcolo o apri un file CSV o TSV UTF-8. Includi i nomi delle colonne nella prima riga. Scrivi il messaggio e seleziona una colonna per inserire il segnaposto al cursore. Ogni riga compila una volta lo stesso modello, nell’ordine originale.

Ad esempio, inizia con questa tabella.

```csv
Name,Order
Mina,0042
Alex,0075
```

Con `Ciao {{Name}}, il tuo ordine {{Order}} è pronto.`, il primo messaggio è **Ciao Mina, il tuo ordine 0042 è pronto.** Il successivo usa Alex e 0075. Scegli una riga vuota tra gli avvisi o un solo a capo per un elenco prodotti. Copia i risultati o scarica un file TXT.

## Come funzionano i segnaposto

I nomi delle colonne distinguono maiuscole e minuscole. Gli spazi attorno al nome vengono rimossi. Sono ammessi spazi interni, come in `{{First name}}`. Mantieni le intestazioni univoche e senza parentesi graffe o interruzioni di riga. Le celle vuote non inseriscono nulla. I valori restano testo, quindi gli zeri iniziali si conservano e un valore contenente un altro segnaposto non viene espanso di nuovo.

Usa le virgolette per le celle CSV che contengono virgole o interruzioni di riga. Le righe vuote tra record vengono ignorate. Se le colonne non sono corrette, controlla il separatore o correggi i dati nell’[editor CSV](/it/tools/csv-editor/).

## Stampa unione in testo semplice

Usa lo strumento per promemoria, descrizioni di catalogo o elenchi di riferimento. L’elaborazione resta nel browser. Lo strumento non invia messaggi né esegue codice del modello. Controlla il risultato prima di condividerlo. Per creare un documento formattato separato per ogni riga, usa il [compilatore di modelli Word](/it/tools/word-template-filler/).
