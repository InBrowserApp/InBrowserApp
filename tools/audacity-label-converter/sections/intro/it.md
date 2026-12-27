## Convertire le etichette Audacity in timestamp per capitoli

In Audacity esporta una traccia etichette come file TXT standard. Aprilo qui o incolla le righe. Il convertitore rileva il formato dalla prima riga non vuota e conserva l’ordine originale. Tutto avviene nel browser.

In un [file di etichette Audacity standard](https://manual.audacityteam.org/man/importing_and_exporting_labels.html), le tabulazioni separano i secondi di inizio e fine e il testo facoltativo. Un’etichetta puntuale ha tempi uguali. Un intervallo termina più tardi. Il seguente intervallo inizia a 65.25 secondi.

```text
65.250000	80.500000	Consigli di registrazione
```

Il risultato è `01:05.25–01:20.5 Consigli di registrazione`. Per ottenere `01:05 Consigli di registrazione` in una descrizione, scegli gli inizi in secondi interi. La fine viene eliminata e l’inizio arrotondato per difetto. Conserva il file originale se serve precisione.

## Importare timestamp in Audacity

Incolla una voce per riga, ad esempio `00:00 Benvenuti` o `1:02:03 Domande`. Per un intervallo, unisci i due tempi con un trattino o una lineetta senza spazi. Usa fino a sei cifre decimali. Scarica il file TXT e importalo come etichette in Audacity. Gli inizi dei capitoli diventano etichette puntuali.

Usa tabulazioni effettive tra le colonne. Usa esportazioni standard senza righe di frequenza. File audio, progetti e blocchi di sottotitoli SRT non fanno parte di questo formato.

## Prima di pubblicare i capitoli

Per i [capitoli YouTube](https://support.google.com/youtube/answer/9884579), inizia da `00:00`, inserisci almeno tre timestamp in ordine crescente e prevedi almeno dieci secondi per capitolo, incluso l’ultimo. Verifica la durata finale rispetto al video. Per le note dei podcast e il JSON, invia gli inizi al [generatore di capitoli podcast](/it/tools/podcast-chapter-generator/).
