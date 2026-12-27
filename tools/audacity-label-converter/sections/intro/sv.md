## Gör om Audacity-etiketter till kapitelstämplar

Exportera ett etikettspår som en standard-TXT-fil i Audacity. Öppna den här eller klistra in raderna. Konverteraren identifierar formatet från den första icke-tomma raden och behåller ordningen. Allt körs i webbläsaren.

I en [standardfil med Audacity-etiketter](https://manual.audacityteam.org/man/importing_and_exporting_labels.html) skiljer tabbar startsekunder, slutsekunder och valfri text åt. En punktetikett har samma tider. Ett intervall slutar senare. Följande intervall börjar vid 65.25 sekunder.

```text
65.250000	80.500000	Inspelningstips
```

Resultatet är `01:05.25–01:20.5 Inspelningstips`. Välj starter i hela sekunder för att få `01:05 Inspelningstips` till en beskrivning. Slutet tas bort och starten avrundas nedåt. Behåll originalfilen om du behöver exakt timing.

## Importera tidsstämplar till Audacity

Klistra in en post per rad, till exempel `00:00 Välkommen` eller `1:02:03 Frågor`. För ett intervall, sammanfoga tiderna med ett bindestreck eller tankstreck utan mellanslag. Använd högst sex decimaler. Ladda ner TXT-filen och importera den som etiketter i Audacity. Kapitelstarter blir punktetiketter.

Använd faktiska tabbar mellan kolumnerna. Använd standardexporter utan frekvensrader. Ljudfiler, projektfiler och SRT-undertextblock ingår inte i formatet.

## Innan du publicerar kapitel

För [YouTube-kapitel](https://support.google.com/youtube/answer/9884579), börja vid `00:00`, ange minst tre tidsstämplar i stigande ordning och låt varje kapitel vara minst tio sekunder, även det sista. Kontrollera sluttiden mot videon. Skicka kapitelstarterna till [kapitelgeneratorn för poddar](/sv/tools/podcast-chapter-generator/) för poddanteckningar och JSON.
