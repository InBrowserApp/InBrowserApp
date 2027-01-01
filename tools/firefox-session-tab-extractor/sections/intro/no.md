## Finn sikkerhetskopien av Firefox-økten

Hvis Firefox starter uten fanene dine, prøv først **Historikk → Gjenopprett forrige programøkt**. Har du en sikkerhetskopi og vil beholde vinduene du har åpne nå, kan du hente ut de lagrede adressene som bokmerker. Verktøyet leser filen du velger, og lar Firefox-profilen være urørt.

På datamaskinen skriver du `about:support` i Firefox og åpner profilmappen. Åpne `sessionstore-backups` og se etter filer som `recovery.jsonlz4`, `recovery.baklz4` og `previous.jsonlz4`. Når Firefox er lukket, kan du også finne `sessionstore.jsonlz4` i profilmappen. Kopier filene til et trygt sted før du starter Firefox på nytt. Nyere økter kan overskrive sikkerhetskopiene.

## Hvilke faner hentes ut?

Velg én kopi eller en ukomprimert Firefox-økt i JSON-format. Forhåndsvisningen viser opptil 20 faner. Hvert lagrede vindu får en nummerert mappe, for eksempel `Firefox 1`. Hvis du besøkte A, B og C i samme fane og gikk tilbake til B, vises bare B. To faner med B gir to bokmerker.

Eksporten beholder HTTP- og HTTPS-lenker i samme rekkefølge som fanene. Interne sider, lokale filer og nettadresser med innebygde innloggingsopplysninger hoppes over. Lukkede faner, lukkede vinduer, private vinduer og resten av historikken i hver fane utelates. HTML-filen kan ikke gjenopprette innlogginger, skjemaer eller fanegrupper.

## Åpne sidene du fant

Last ned `bookmarks.html`. I Firefox velger du **Behandle bokmerker → Importer og sikkerhetskopier → Importer bokmerker fra HTML**. Importen legger til bokmerker. Importerer du to ganger, får du duplikater. Hold sikkerhetskopien og HTML-filen private fordi sidetitler og nettadresser kan inneholde personopplysninger.

En fil fra `bookmarkbackups` inneholder lagrede bokmerker i stedet for åpne faner. Bruk [konverteren for Firefox-bokmerker](/no/tools/firefox-bookmarks-to-html-converter/) til den filen. Vil du ha lenkene i et regneark, kan du konvertere den nedlastede HTML-filen med [Bokmerker til CSV](/no/tools/bookmarks-to-csv-converter/).
