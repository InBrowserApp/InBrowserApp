## Een STL splitsen voor 3D-printen

Open of sleep een ASCII- of binair `.stl`-bestand. Kies bij **Snijden** de X-, Y- of Z-as. Het snijvlak staat loodrecht op de gekozen as. Verplaats de schuifregelaar of vul een positie in de oorspronkelijke modelcoördinaten in. Kies vervolgens **Model snijden**. In het voorbeeld staan de twee delen los van elkaar, zodat je de nieuwe vlakken kunt bekijken. Download één zijde als STL of sla beide op en importeer ze in je slicer.

Dit is handig als het model te hoog is voor je printer, als je de delen in verschillende oriëntaties wilt printen of als je maar één gedeelte nodig hebt. Bij het snijden komen er vlakken bij waar het snijvlak het volume doorsnijdt. De geëxporteerde delen behouden hun oorspronkelijke positie. Daardoor kun je ze weer samenvoegen in software die de STL-coördinaten bij het importeren behoudt.

## Een STL schalen met een percentage

Vul bij **Schalen** een percentage in en vergelijk de resulterende afmetingen langs X, Y en Z met de oorspronkelijke afmetingen. Met 50% halveer je alle afmetingen en met 200% verdubbel je ze. De verhoudingen van het model blijven gelijk en de oorsprong van het bestand is het referentiepunt. STL slaat coördinaten op zonder eenheid. Gebruik daarom dezelfde lengte-eenheid als je oorspronkelijke model of slicer.

## Werken met een gesloten net

Snijden met een vlak vereist een gesloten volume met consequent georiënteerde vlakken, zodat de nieuwe oppervlakken kunnen worden afgesloten. Als het net openingen of onverwacht georiënteerde vlakken heeft, probeer dan [STL-netreparatie](/tools/stl-mesh-repair/) en controleer het resultaat voordat je opnieuw snijdt. Oppervlaktenetten kun je nog steeds schalen. Alle verwerking vindt plaats in je browser.
