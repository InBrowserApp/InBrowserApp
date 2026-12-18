## Convertire celle di un foglio di calcolo in una tabella HTML

Copia un intervallo da Excel o Google Sheets e incollalo qui. Puoi anche aprire un file CSV o TSV UTF-8. Le celle dei fogli di calcolo usano generalmente tabulazioni. Se l’anteprima divide un valore nel punto sbagliato, scegli manualmente un delimitatore. Sono supportati virgole, tabulazioni, punti e virgola e barre verticali.

Ad esempio, il record CSV `001,"Tea, green",4` ha tre campi. Le virgolette mantengono la virgola nel secondo campo. Gli zeri iniziali di `001` rimangono intatti. Usa due virgolette doppie per una virgoletta letterale in un campo tra virgolette. Le righe vuote vengono saltate, ma le celle vuote contano. Ogni record deve avere lo stesso numero di campi. Per correggere un campo mancante, usa l’[editor CSV](/it/tools/csv-editor/).

## Creare intestazioni significative

Usa la prima riga per i nomi delle colonne e la prima colonna per le etichette delle righe quando identificano il resto di ogni riga. Il convertitore aggiunge `scope="col"` o `scope="row"` alle celle `<th>` corrispondenti. Un breve `<caption>` può identificare la tabella per chi usa uno screen reader, ad esempio «Prezzi del caffè in euro». Consulta la [guida W3C alle tabelle con due intestazioni](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Copiare il codice o salvare una pagina

**Copia HTML** copia solo la tabella per un sito o CMS. **Scarica HTML** salva una pagina UTF-8 completa. L’anteprima usa gli stili del sito. La tabella generata non ha stili incorporati, quindi può ereditare il CSS della pagina. Le interruzioni di riga tra virgolette diventano `<br>` e il testo come `<b>` viene sottoposto a escape anziché interpretato come markup.

La conversione avviene nel browser. Il limite è 64 KiB, 2.000 celle e 50 colonne. Per un README GitHub, prova l’[editor di tabelle Markdown](/it/tools/markdown-table-editor/).
