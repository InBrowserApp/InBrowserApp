## Hvilke Discord-meldinger kan jeg eksportere?

[Datapakken fra Discord](https://support.discord.com/hc/en-us/articles/360004957991-Your-Discord-Data-Package) inneholder meldinger **du selv har sendt** i direktemeldinger, gruppechatter og serverkanaler. Be om meldingene under Brukerinnstillinger → Data og personvern. Svar fra andre og meldinger du har slettet, mangler. Du kan derfor ikke gjenskape hele samtalen.

## Slå sammen kanaler eller eksporter én kanal

Åpne ZIP-filen for å slå sammen kanalmappene. Bare JSON-filene med meldinger leses. For én kanal pakker du ut `messages.json` fra kanalmappen og åpner filen separat. Eldre pakker med `messages.csv` inneholder allerede CSV-filer og behandles ikke.

Grenser: 512 MiB per ZIP eller totalt, 32 MiB per meldingsfil og 500 000 meldinger.

Hver rad beholder det opprinnelige tidsstempelet, meldings-ID-en, teksten og lenkene til vedlegg. En melding i `Messages/c123456789012345678/messages.json` får verdien `123456789012345678` i kolonnen `channel_id`. En separat JSON-fil mangler mappenavnet, så kolonnen blir tom. Lenkene kan utløpe. De tas med i CSV-filen uten at vedleggene lastes ned.

## Behold lange ID-er i Excel

Velg **Data → Fra tekst/CSV** og sett begge ID-kolonnene til **Tekst** før innlasting. Hvis du åpner CSV-filen direkte, kan Excel runde av ID-er med mer enn 15 sifre. UTF-8-filen bruker komma som skilletegn og anførselstegn for å bevare linjeskift i meldinger. En apostrof først beskytter celler som kan tolkes som formler.

Filtrer etter kanal i [CSV-redigeringsverktøyet](../csv-editor/). Før du deler et utdrag, sjekk teksten for private opplysninger og [fjern sensitive kolonner](../csv-column-redactor/) som lenker til vedlegg.
