## Slik trekker du ut lenker fra tekst

Lim inn en samtale fra en chat, et nyhetsbrev eller notater i Markdown i feltet **Kildetekst**. Nettadressene vises i samme rekkefølge som i teksten, én per linje. Verktøyet søker i nettleseren uten å åpne lenkene. Når du endrer kildeteksten, oppdateres listen med en gang.

Velg **Prøv eksempel** for å se hvordan det fungerer. Fra `Les [veiledningen](https://example.org/guide).` henter verktøyet ut `https://example.org/guide`. Den samme adressen på siste linje gir et nytt treff. Når **Fjern duplikater** er slått på, vises bare den første forekomsten av hver adresse i listen. Slå av valget for å beholde alle forekomstene, for eksempel hvis du vil se hvor ofte det vises til en kilde.

## Hvilke adresser kommer med?

Verktøyet finner adresser som begynner med `http://`, `https://` eller `www.`. Det hopper over e-postadresser, relative stier som `/guide` og domenenavn som står alene, for eksempel `example.org`. Når du kopierer fra en nettside, må du ta med selve adressene. Lenketeksten «Les mer» inneholder i seg selv ingen nettadresse.

Tegnsetting rundt lenken og sluttparenteser uten en tilsvarende startparentes blir vanligvis utelatt. Parenteser inne i en lenke som `https://example.org/wiki/Paris_(Texas)` blir med. I ren tekst kan det være uklart hvor en adresse slutter. Hvis et punktum eller spørsmålstegn på slutten hører til adressen, bør du sammenligne den med kildeteksten før du bruker listen.

## Kopier lenkene eller lagre en tekstfil

Velg **Kopier** for å legge listen på utklippstavlen. Da kan du lime den inn i et regneark eller et dokument. Med **Last ned TXT** lagrer du den samme listen som en tekstfil i UTF-8. Kildeteksten er uendret i begge tilfeller.

Verktøyet beholder skrivemåten, spørringsparameterne og fragmentene. I `www.example.org/news?id=7#today` blir både artikkel-ID-en og henvisningen til avsnittet med. Forskjeller i store og små bokstaver, parametere eller en skråstrek på slutten gjør at adressene regnes som ulike lenker.

Bruk [Fjern sporingsparametere fra URL-er](/no/tools/url-tracking-cleaner/) for å fjerne kampanjeparametere fra lenker som begynner med `http://` eller `https://`. Adresser som begynner direkte med `www.`, forblir uendret. Med [URL-parser og bygger](/no/tools/url-parser-builder/) kan du undersøke én fullstendig URL om gangen.
