## Sjekk utfall og nettoformat i PDF-en før trykk

Åpne en PDF til trykk og angi minste utfall etter trykkeriets krav. Verktøyet kontrollerer alle fire kantene på hver side og sammenligner sidens ferdige bredde og høyde med målene på den første siden med målbare sidebokser. Slå på **Vis sider som bør sjekkes** for å finne sider med avvikende format, manglende bokser for trykk eller kanter med for lite utfall. Velg en side for å se målene og en skisse av boksene. PDF-filen blir værende i nettleseren.

## Hva betyr sideboksene i en PDF?

**TrimBox** angir skjærelinjen og bestemmer nettoformatet. **BleedBox** angir yttergrensen for utfallet. **MediaBox** omfatter hele PDF-siden, inkludert eventuelle skjæremerker og plass utenfor utfallet. **CropBox** angir området som vanligvis vises i en PDF-leser. Hvis TrimBox eller BleedBox mangler, brukes CropBox i stedet. Hvis også CropBox mangler, brukes MediaBox. Verktøyet merker disse standardverdiene, slik at du kan se hvilke bokser som ble angitt ved eksport.

## Slik leser du av utfallet langs hver kant

En A4-TrimBox på 210 × 297 mm midt i en BleedBox på 216 × 303 mm gir 3 mm utfall langs hver kant. Hvis en av boksene forskyves, endres utfallet langs de enkelte kantene selv om boksene beholder samme størrelse. Sammenlign målene langs hver kant med kravene fra trykkeriet. Skissen viser grensene for sideboksene. Åpne selve PDF-filen og kontroller at bakgrunner og bilder går ut i utfallet der motivet skal trykkes helt ut til kanten.

Hvis en side må rettes, endrer du dokumentformatet eller utfallet i kildefilen, eksporterer en ny PDF med boksene for trykk og kontrollerer den nye filen.

[Verktøy for trykkproduksjon i Adobe Acrobat](https://helpx.adobe.com/acrobat/using/print-production-tools-overview-acrobat.html)
