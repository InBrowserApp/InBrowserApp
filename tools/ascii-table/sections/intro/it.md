## Come leggere la tabella ASCII

Per trovare lo stesso carattere puoi cercare `A` oppure il suo codice in decimale (`65`), esadecimale (`0x41`), ottale (`0o101`) o binario (`0b01000001`). Per le singole lettere la ricerca distingue tra maiuscole e minuscole. La `a` minuscola ha codice 97. La cifra `7` ha codice 55, mentre il codice 7 corrisponde a BEL.

ASCII usa sette bit. Nella colonna dei valori binari, uno zero iniziale completa il byte. Per stringhe più lunghe, usa il [convertitore da testo a binario](/it/tools/text-to-binary-converter/).

## Tabulazioni, spazi e fine riga

I codici da 0 a 31 e il codice 127 (DEL) corrispondono a caratteri non stampabili. I caratteri stampabili vanno dallo spazio (32) a `~` (126). La tabulazione orizzontale (HT) è un solo carattere con codice 9, anche quando appare come una sequenza di spazi.

Nei sistemi Unix, LF (10) indica la fine della riga. Nei file di testo di Windows si usa spesso CR (13) seguito da LF (10). Nelle righe copiate questi caratteri e lo spazio sono indicati con le rispettive sigle, così restano visibili.

## Cosa indicano i codici superiori a 127?

Non esiste un’unica tabella ASCII estesa. Nella codifica Windows-1252 il byte 0x80 rappresenta il simbolo dell’euro, mentre in UTF-8 lo stesso simbolo occupa tre byte, `E2 82 AC`. UTF-8 mantiene invariati i 128 valori ASCII originali.
