## Eksporter Discord-meldinger til et regneark

Be om dataene dine under **data og personvern** i Discord, og inkluder meldinger. Last ned ZIP-filen fra e-posten fra Discord. [Discords veiledning](https://support.discord.com/hc/en-us/articles/360004957991) forklarer forespørselen og mappene. Velg ZIP-filen eller åpne en kanals `messages.json`. Kontroller forhåndsvisningen og last ned CSV i UTF-8. Filene leses i nettleseren; konverteren logger ikke på Discord eller åpner vedleggslenker.

## Innholdet i hver CSV-rad

Pakken inneholder meldingene du har sendt i servere, grupper og direktemeldinger, men ikke slettede meldinger eller andres svar. Tidsstempler, tekst og linjeskift beholdes; vedleggslenker kan utløpe. `Messages/c123456789012345678/messages.json` gir kanal-ID `123456789012345678`; en enkelt JSON-fil gir tomt felt. Importer begge ID-kolonnene som **tekst** i Excel eller Google Sheets for å unngå avrunding. En apostrof beskytter celler som begynner med formeltegn.

## Grenser og personvern

Bruk gjeldende JSON-format; eldre pakker med bare CSV-transkripsjoner støttes ikke. Grenser: 512 MiB per ZIP eller totalt, 32 MiB per meldingsfil og 500 000 meldinger. CSV-filen kan inneholde private samtaler og lenker. Kontroller den i [CSV-redigereren](../csv-editor/) eller [sladd kolonner](../csv-column-redactor/) før deling.
