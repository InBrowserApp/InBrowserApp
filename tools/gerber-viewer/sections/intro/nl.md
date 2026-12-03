## Controleer je productiebestanden voordat je een printplaat bestelt

Open het ZIP-bestand dat je naar de printplaatfabrikant wilt sturen of selecteer de losse Gerber- en Excellon-bestanden samen. De online Gerber-viewer legt de bestanden over elkaar op hun geëxporteerde coördinaten. Laat de printplaatcontour zichtbaar en zet koper, soldeermasker, opdruk en boorgaten aan of uit om te zien hoe de lagen op elkaar aansluiten. Kies **Alles passend weergeven** voor de hele tekening. Zoom daarna in en versleep de tekening om een soldeerpad of montagegat goed te bekijken.

## Bekijk wat de lagen samen laten zien

- **Printplaatcontour** geeft de beoogde snijlijn rond de printplaat aan. Vergelijk de breedte en hoogte met het ontwerp en kijk of de uitsparingen binnen de contour kloppen.
- **Koper en soldeermasker** tonen de koperstructuren en de openingen in het masker. Vergelijk de lagen aan dezelfde kant om te controleren welke soldeerpads vrijliggen.
- **Opdruk** toont markeringen zoals onderdeelaanduidingen en polariteitssymbolen. Schakel deze samen met het soldeermasker in om opdruk boven vrijliggende soldeerpads te vinden.
- **Excellon-boorbestanden** geven de posities van gaten en sleuven aan. Controleer of via's op hun pads liggen en montagegaten op de juiste plek zitten. Gebruik **Weergave spiegelen** om de andere kant te bekijken terwijl de lagen uitgelijnd blijven.

Probeer de voorbeeldprintplaat om te zien hoe boorgaten, koper en contour over elkaar liggen. Open daarna je eigen bestanden.

## Exporteer Gerber- en boorbestanden met hetzelfde nulpunt

Gebruik Extended Gerber (RS-274X of X2) voor de laagtekeningen en Excellon voor de boorgegevens. Kies hetzelfde nulpunt wanneer je beide soorten bestanden uit je PCB-editor exporteert. Lijken de boorgaten verschoven of verkeerd geschaald? Controleer het nulpunt, de eenheden en de coördinatennotatie en open de bijgewerkte bestanden opnieuw. Decimale Excellon-coördinaten zijn eenduidig als de bestandskop geen vast aantal cijfers opgeeft.

Gebruik deze weergave om de geëxporteerde lagen te inspecteren. Voer de ontwerpregelcontrole uit in je PCB-editor en gebruik de controles van de fabrikant voor diens productievereisten.

[Werkwijze in de Gerber-viewer van KiCad](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Ucamco-documentatie over het Gerber-formaat](https://www.ucamco.com/en/gerber)
