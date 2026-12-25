## Slik leser du ASCII-tabellen

Du finner samme tegn ved å søke etter `A`, desimaltallet `65`, det heksadesimale tallet `0x41`, oktaltallet `0o101` eller binærtallet `0b01000001`. Når du søker etter én bokstav, skiller søket mellom store og små bokstaver. Liten `a` har kode 97. Sifferet `7` har kode 55, mens kode 7 er BEL.

ASCII bruker sju biter. I kolonnen for binærtall står det en ekstra null først, slik at du ser en hel byte. For lengre tekststrenger kan du [konvertere tekst til binærkode](/no/tools/text-to-binary-converter/).

## Tabulatortegn, mellomrom og linjeslutt

Kodene 0–31 og 127 (DEL) er kontrolltegn som ikke vises på trykk. De skrivbare tegnene går fra mellomrom (32) til `~` (126). Et horisontalt tabulatortegn (HT) er ett tegn med kode 9, selv om det kan se ut som flere mellomrom.

I Unix avsluttes linjer med LF (10). I Windows brukes ofte CR (13) etterfulgt av LF (10). Når du kopierer rader, vises disse tegnene og mellomrom som forkortelser slik at kodene er synlige.

## Hva med koder over 127?

Det finnes flere ulike utvidede ASCII-tabeller. I Windows-1252 står byteverdien 0x80 for eurotegnet. I UTF-8 tar det samme tegnet tre byte, `E2 82 AC`. UTF-8 beholder alle de 128 opprinnelige ASCII-verdiene.
