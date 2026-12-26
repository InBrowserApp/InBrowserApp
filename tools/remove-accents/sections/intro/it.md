## Come rimuovere gli accenti dalle lettere latine

Incolla un elenco o un paragrafo e copia il risultato. Per esempio, `Crème brûlée, São Paulo, Hà Nội` diventa `Creme brulee, Sao Paulo, Ha Noi`. Maiuscole, minuscole, punteggiatura e interruzioni di riga rimangono invariati. La conversione avviene nel browser.

Può aiutarti a confrontare nomi nei fogli di calcolo o a preparare termini di ricerca per un sistema che ignora gli accenti. Conserva la grafia originale per la visualizzazione. Parole distinte come gli spagnoli `año` e `ano` possono diventare identiche: verifica le corrispondenze prima di unire i record.

## Perché alcune lettere rimangono invariate?

In Unicode, lettere come `ø` e `ł` non si scompongono in una lettera base e un accento. Attiva le sostituzioni aggiuntive per trasformare `Łódź` in `Lodz` e `Straße` in `Strasse`. Questa opzione usa le seguenti approssimazioni, comprese le forme maiuscole ove applicabili.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Queste sostituzioni non garantiscono un risultato ASCII. Gli altri sistemi di scrittura e le emoji rimangono invariati. Per un componente URL in minuscolo con separatori, usa il [generatore di slug](../slug-generator/).

## Perché due accenti identici possono essere memorizzati in modo diverso

La lettera `é` può essere un unico carattere oppure una `e` seguita da un accento acuto combinante. Lo strumento usa la decomposizione canonica Unicode per separare gli accenti dalle lettere latine e rimuovere i segni in entrambe le rappresentazioni. Per confrontare i punti di codice senza perdere gli accenti, prova il [normalizzatore Unicode](../unicode-normalizer/).
