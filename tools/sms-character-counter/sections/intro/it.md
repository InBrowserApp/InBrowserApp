## Quanti caratteri entrano in un SMS?

Incolla una bozza per vedere la codifica e il numero stimato di segmenti. Un telefono può mostrare più segmenti come un messaggio, mentre il provider può addebitare ogni segmento.

| Codifica         | Un SMS | Ogni segmento di un SMS più lungo |
| ---------------- | -----: | --------------------------------: |
| GSM-7            |    160 |                               153 |
| Unicode (UTF-16) |     70 |                                67 |

I limiti sono espressi in unità codificate. Un messaggio più lungo richiede un’intestazione in ogni segmento per consentire al telefono di ricomporlo. Per esempio, 161 lettere inglesi semplici occupano due segmenti, lasciando 145 unità nel secondo.

## Perché un’emoji o una virgoletta curva cambia il conteggio

La maggior parte delle lettere inglesi, delle cifre e degli spazi usa un’unità GSM-7. I caratteri di estensione come `€`, `^`, `{` e `}` ne usano due. Dopo 159 ripetizioni di `A`, `€` richiede due segmenti.

Un carattere fuori da GSM-7 converte tutta la bozza in Unicode. Per esempio, sostituire l’apostrofo diritto con `’` in un messaggio inglese di 80 caratteri può trasformare un segmento in due. Ogni carattere cinese in `你好` usa un’unità UTF-16. L’emoji 🙂 ne usa due e un’emoji composta può usarne di più.

Seleziona un carattere elencato per trovare la prima occorrenza. Il contatore mostra fino a sei esempi distinti. Per gli spazi nascosti, usa il [Verificatore di caratteri invisibili Unicode](/it/tools/unicode-invisible-character-checker/).

## Cosa comprende la stima

Il contatore tiene insieme i caratteri di due unità e conta una volta ogni interruzione di riga nell’editor. Usa l’alfabeto GSM predefinito e conta Unicode in unità UTF-16, distribuendo un punto di codice alla volta. I provider possono gestire diversamente le emoji composte, sostituire la punteggiatura, aggiungere testo di disiscrizione o usare altre intestazioni. Verifica il messaggio finale con il provider prima di un invio massivo.
