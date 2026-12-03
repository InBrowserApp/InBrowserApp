## Kontrollera monteringsfilerna innan du beställer kretskort

Öppna kretskortets stycklista (BOM) och den tillhörande komponentplaceringslistan (CPL), även kallad pick-and-place-fil eller centroidfil. Verktyget matchar komponentbeteckningar som `R1`, `C12` och `U3`. Det visar vilka beteckningar som bara finns i en av filerna, markerar dubbletter i respektive fil och kontrollerar att placeringsraderna innehåller numeriska X- och Y-koordinater.

Använd exporter från samma kortrevision och för de komponenter som ska monteras. Filerna läses lokalt i webbläsaren.

## Tolka jämförelsen

- **Saknas i CPL** betyder att en komponent i stycklistan saknar en placeringsrad. Kontrollera om komponentens lödmönster utelämnades vid positionsexporten eller om komponentbeteckningen har ändrats.
- **Saknas i BOM** betyder att en placering saknar motsvarande post i stycklistan. Kontrollera att båda filerna kommer från samma konstruktionsrevision och monteringsvariant.
- **Dubblett av komponentbeteckning** betyder att samma beteckning förekommer flera gånger i en fil. Använd de angivna raderna för att hitta upprepningen. Den kan också finnas inom en enskild stycklisterad med flera komponenter.
- **X/Y saknas eller är ogiltigt** betyder att en placeringsrad har en tom eller oläsbar koordinat. Noll och negativa koordinater är giltiga när de anges i förhållande till kortets placeringsorigo.

En testpunkt, ett referensmärke eller en komponent märkt DNP (monteras inte) kan med avsikt bara finnas i en fil. Utgå från rapporten när du avgör vilka skillnader som behöver rättas. Kontrollera rotation, kortsida och artikelnummer i kretskortsprogrammet eller hos monteringsleverantören.

## Förbered stycklistan och placeringsfilen

Välj CSV-, TSV- eller XLSX-filer. För CPL kan du också använda en positionsfil i textformat från KiCad. Vanliga kolumnrubriker för komponentbeteckningar är `Designator`, `Reference` och `Ref`. Placeringskoordinaterna kan stå under till exempel `Mid X` / `Mid Y` eller `PosX` / `PosY`. För XLSX-filer använder verktyget det första kalkylbladet med de kolumner som krävs.

En cell i stycklistan med `R1, R2, R3` räknas som tre komponentbeteckningar. Använd en beteckning per rad i placeringstabellen. Prova exempelfilerna för att se hur en stycklista med grupperade komponenter, en dubbel placering och en saknad koordinat visas i rapporten.

[JLCPCB:s krav på pick-and-place-filer](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [Dokumentation om export från KiCads kretskortsredigerare](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
