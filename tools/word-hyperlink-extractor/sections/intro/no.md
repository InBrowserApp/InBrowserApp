## Slik trekker du ut hyperkoblinger fra Word

Velg en ukryptert `.docx`-fil på opptil 32 MiB. Søk etter domene, uttrykk eller dokumentdel. Kopier ett mål, alle treffende mål på hver sin linje eller last ned treffende rader som CSV. Originalen forblir uendret.

En kontrakt kan for eksempel vise **Se vilkår** mens målet er `https://example.org/terms`. Søk etter `example.org` for å kontrollere alle henvisninger før publisering. Gjentatte lenker holdes atskilt slik at hver forekomst kan finnes.

## Finn en lenke i Word

Dokumentdelen er det interne filnavnet. Hovedteksten ligger vanligvis i `word/document.xml`. En topptekst som `word/header1.xml` leses én gang selv om den vises på flere sider. Avsnittsnumre starter på 1 i hver del og inkluderer tomme avsnitt og tabellceller. De beskriver lagret struktur, ikke trykte sidetall.

## Hvilke lenker er inkludert?

Verktøyet leser standard Word-hyperkoblinger i hovedtekst, tabeller, topptekst, bunntekst, fotnoter og sluttnoter. Et mål som `#Appendix` peker til et bokmerke i samme dokument. E-postlenker beholder `mailto:`, og relative stier forblir relative.

URL-er i ren tekst, feltkoder, lenker direkte på bilder eller figurer og slettet tekst er utelatt. Lim inn tekst i [URL-ekstraktoren](/no/tools/url-extractor/) for synlige nettadresser. Bruk [Word-kommentarekstraktoren](/no/tools/word-comment-extractor/) for gjennomgangsnotater.

Nettleseren besøker eller validerer ikke målene. Kontroller dem før bruk. CSV-eksport kan legge til apostrofer for å hindre at regnearkformler kjøres. Kopier et mål direkte for å beholde originalteksten.
