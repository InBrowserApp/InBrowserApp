## Controleer PCB-assemblagebestanden voordat je bestelt

Open de stuklijst van je printplaat (BOM) en de bijbehorende plaatsingslijst (CPL), ook wel pick-and-placebestand of centroidbestand genoemd. De controle vergelijkt referentieaanduidingen zoals `R1`, `C12` en `U3`. Je ziet welke aanduidingen maar in één bestand staan en welke binnen één bestand dubbel voorkomen. De controle kijkt ook of de plaatsingsrijen numerieke X- en Y-coördinaten bevatten.

Gebruik exports van dezelfde printplaatrevisie en dezelfde set componenten die je wilt laten plaatsen. De bestanden worden lokaal in je browser gelezen.

## Lees de vergelijkingsresultaten

- **Ontbreekt in de CPL** betekent dat er bij een component in de BOM geen plaatsingsrij is gevonden. Controleer of de footprint is uitgesloten bij het exporteren van de posities of dat de referentieaanduiding is gewijzigd.
- **Ontbreekt in de BOM** betekent dat er bij een plaatsing geen regel in de stuklijst staat. Controleer of beide bestanden van dezelfde ontwerprevisie en assemblagevariant zijn.
- **Dubbele referentieaanduiding** betekent dat een aanduiding meer dan één keer in hetzelfde bestand voorkomt. Kijk in de vermelde rijen. De herhaling kan ook binnen één BOM-rij met meerdere componenten zitten.
- **Ontbrekende of ongeldige X/Y** betekent dat een plaatsingsrij een lege of onleesbare coördinaat bevat. Nul en negatieve coördinaten zijn geldig als ze zijn gemeten vanaf het plaatsingsnulpunt van de printplaat.

Een testpunt, uitlijnmarkering of component met DNP (niet plaatsen) kan bewust in slechts één bestand voorkomen. Gebruik de resultaten om te bepalen welke verschillen je moet corrigeren. Controleer de rotatie, printplaatzijde en onderdeelnummers in je PCB-editor of bij je assemblagedienst.

## Exporteer de BOM en de plaatsingsgegevens

Kies CSV-, TSV- of XLSX-bestanden. Voor de CPL kun je ook een tekstbestand met posities uit KiCad gebruiken. Gebruikelijke kolomkoppen voor referentieaanduidingen zijn `Designator`, `Reference` en `Ref`. Plaatsingscoördinaten staan bijvoorbeeld onder `Mid X` / `Mid Y` of `PosX` / `PosY`. Voor een XLSX-bestand gebruikt de controle het eerste werkblad met de vereiste kolommen.

Een BOM-cel zoals `R1, R2, R3` telt als drie referentieaanduidingen. Gebruik in de plaatsingstabel één referentieaanduiding per rij. Probeer de voorbeeldbestanden om te zien hoe een BOM met gegroepeerde componenten, een dubbele plaatsing en een ontbrekende coördinaat in de resultaten verschijnen.

[JLCPCB-vereisten voor pick-and-placebestanden](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [Exportdocumentatie van de KiCad-printplaateditor](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
