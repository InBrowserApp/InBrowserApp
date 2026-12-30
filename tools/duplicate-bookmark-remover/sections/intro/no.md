## Slik fjerner du dupliserte bokmerker

Eksporter bokmerkene som en HTML-fil fra bokmerkebehandleren i Chrome, Favoritter-menyen i Edge eller biblioteket i Firefox. Ta vare på filen som sikkerhetskopi. Åpne den her for å sammenligne gjentatte nettadresser og sjekke titler og mapper før du laster ned en ny fil.

Som standard beholdes det første bokmerket med samme adresse i hver mappe. Har du lagret samme adresse to ganger i **Leseliste** og én gang i **Jobb**, blir ett bokmerke igjen i hver mappe. Sammenligner du på tvers av alle mapper, blir bare ett bokmerke igjen totalt. Første og siste forekomst følger rekkefølgen i filen, uavhengig av når du la til bokmerkene.

## Hvilke nettadresser regnes som duplikater?

Verktøyet dekoder HTML-entiteter og fjerner blanktegn i starten og slutten før det sammenligner hele adressen. Ulike titler kan vise til samme adresse. Forskjeller i store og små bokstaver, protokoll, avsluttende skråstrek, spørringsparametere eller fragmenter gjør at lenkene behandles hver for seg. For eksempel beholdes både `https://example.org/guide#setup` og `https://example.org/guide#faq`.

Bare HTTP- og HTTPS-bokmerker uten påloggingsopplysninger i adressen støttes. Den nye filen beholder mappestrukturen, rekkefølgen på lenkene, titlene og gyldige datoer for når bokmerkene ble lagt til. Bokmerkeskript, lokale filer, ikoner, etiketter, beskrivelser og skillelinjer utelates. Sjekk hvor mange lenker som ble utelatt før du bruker resultatet.

## Importer den ryddede HTML-filen

Velg funksjonen for å importere bokmerker fra HTML i nettleseren. Ved import legges bokmerkene vanligvis til dem du allerede har. Test importen i en egen profil før du endrer hovedsamlingen. Verktøyet kan ikke endre eller slette bokmerker i nettleseren din.

Bruk [Bokmerker til CSV](../bookmarks-to-csv-converter/) for å se bokmerkene i et regneark. Med [HTML-generatoren for bokmerker](../bookmarks-html-generator/) kan du lage en importfil fra en liste med nettadresser.
