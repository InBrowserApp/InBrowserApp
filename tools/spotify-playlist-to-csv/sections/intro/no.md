## Slik eksporterer du Spotify-spillelister til CSV

Logg på Spotify og be om **Kontodata** under **Last ned dataene dine** i personverninnstillingene. Åpne ZIP-filen her når den er klar til nedlasting. Har du allerede pakket den ut, velger du alle spillelistefilene fra samme nedlasting samtidig, for eksempel `Playlist1.json` og `Playlist2.json`. Verken en lenke til en offentlig spilleliste eller en fil med strømmehistorikk inneholder de nødvendige eksportdataene.

Velg alle spillelistene eller én liste og last ned CSV-filen. Den inneholder metadataene slik de var ved eksport, uten lyd. Ingenting endres i Spotify. Filene behandles lokalt. Sjekk navnene på spillelistene og titlene før du deler regnearket.

## Slik bevares rekkefølgen i spillelistene

Hver oppføring får én rad, også når samme låt går igjen. Står låten på første og fjerde plass, beholdes begge plasseringene i CSV-filen. For å få tilbake den opprinnelige rekkefølgen etter sortering sorterer du numerisk etter `playlist_number` og deretter `position`. Spillelistenummeret skiller lister med samme navn i denne konverteringen.

Filen inneholder titler, artister eller podkastnavn, album, datoer for når oppføringene ble lagt til, og Spotify-URI-er når opplysningene finnes. Eldre eksporter og lokale låter kan ha færre detaljer. Felt uten data står tomme. En ukjent oppføring beholder plasseringen og får typen `unknown`. Tomme spillelister gir ingen rader. Bruk [Lyttehistorikk fra Spotify til CSV](/no/tools/spotify-history-to-csv/) for å se hva du faktisk har spilt av.

## Åpne filen i Excel eller Google Regneark

Hvis kolonnene ikke skilles automatisk, importerer du filen som UTF-8 med komma som skilletegn. En apostrof beskytter tekst som regnearket ellers kunne ha kjørt som en formel. Grupper etter `spotify_uri` og utelat tomme verdier for å telle hvor ofte en låt forekommer på tvers av spillelistene. Bruk [CSV til XLSX](/no/tools/csv-to-xlsx-converter/) for å lagre en arbeidsbok.
