## Come leggere un report lcov.info

Apri il file di testo LCOV da un test locale o da un artefatto CI. Per esempio, un progetto JavaScript con Istanbul può scriverlo in `coverage/lcov.info`. Il visualizzatore lo legge nel browser senza recuperare file sorgente. Cerca un percorso o mostra solo i file con righe non coperte. Copia i numeri in un commento di revisione e apri la revisione corrispondente nell’editor.

## Cosa conta come riga coperta?

Un record `SF:` avvia un file sorgente. In `DA:5,0`, il primo numero è la riga e il secondo il numero di esecuzioni. La riga 5 non è mai stata eseguita. Un conteggio positivo copre la riga una volta, anche se il test la esegue migliaia di volte. Un intervallo come `5-6, 9` indica che mancano le righe 5, 6 e 9.

L’esempio copre 3 righe su 6, 3 su 4 e 2 su 2 in tre file. La copertura complessiva è 8 ÷ 12 ≈ 66,67%. Ogni riga riportata ha lo stesso peso. La media delle tre percentuali darebbe 75% e sovrastimerebbe la copertura.

## Perché il risultato può differire dalla CI?

Contano solo le righe nei record `DA:`. I file senza questi record sono esclusi. Le voci ripetute per lo stesso percorso e riga contano una volta; un’esecuzione in qualsiasi test la rende coperta. Percorsi scritti diversamente restano separati. Usa una sola revisione del codice. Una discordanza di versione o checksum interrompe il calcolo.

Questa vista esclude copertura di funzioni e rami. Eseguire una riga non dimostra che ogni condizione sia stata testata o che i test siano riusciti. Per esaminare errori e test ignorati apri i risultati nel [visualizzatore JUnit XML](/it/tools/junit-xml-viewer/).
