## Gjør Audacity-kommentarer om til kapitteltidsstempler

Eksporter et kommentarspor fra Audacity som en standard TXT-fil. Åpne den her eller lim inn radene. Konvertereren finner formatet fra den første ikke-tomme linjen og beholder rekkefølgen. Alt skjer i nettleseren.

I en [standard kommentarfil fra Audacity](https://manual.audacityteam.org/man/importing_and_exporting_labels.html) skiller tabulatorer startsekunder, sluttsekunder og valgfri tekst. En punktkommentar har like tider. Et område har en senere slutt. Området nedenfor starter ved 65.25 sekunder.

```text
65.250000	80.500000	Opptakstips
```

Resultatet er `01:05.25–01:20.5 Opptakstips`. Velg starter i hele sekunder for å få `01:05 Opptakstips` til en beskrivelse. Dette fjerner slutten og runder ned. Behold originalfilen hvis du trenger nøyaktige tider.

## Importer tidsstempler til Audacity

Lim inn én oppføring per linje, for eksempel `00:00 Velkommen` eller `1:02:03 Spørsmål`. For et område setter du bindestrek eller tankestrek uten mellomrom mellom tidene. Bruk opptil seks desimaler. Last ned TXT-filen og importer den som kommentarer i Audacity. Kapittelstarter blir punktkommentarer.

Bruk faktiske tabulatorer mellom kolonnene. Bruk standardeksport uten frekvensrader. Lydfiler, prosjektfiler og SRT-undertekstblokker er ikke del av formatet.

## Før du publiserer kapitler

For [YouTube-kapitler](https://support.google.com/youtube/answer/9884579) må du starte på `00:00`, oppgi minst tre tidsstempler i stigende rekkefølge og gi hvert kapittel minst ti sekunder, også det siste. Kontroller slutten mot videoens varighet. Send kapittelstartene til [kapittelgeneratoren for podkast](/no/tools/podcast-chapter-generator/) for programnotater og JSON.
