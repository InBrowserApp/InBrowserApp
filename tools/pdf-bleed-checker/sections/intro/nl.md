## Afloop en netto PDF-formaat controleren vóór het drukken

Open een PDF voor drukwerk en stel de minimale afloop in volgens de specificaties van je drukker. De tool controleert alle vier de zijden van elke pagina en vergelijkt de breedte en hoogte na het snijden met die van de eerste pagina met meetbare paginavakken. Kies **Toon te controleren pagina’s** om afwijkende formaten, ontbrekende drukvakken en zijden met te weinig afloop te vinden. Selecteer een pagina om de maten en een schema van de paginavakken te zien. De PDF blijft in je browser.

## Wat betekenen de paginavakken in een PDF?

De **TrimBox** geeft de snijlijn aan en bepaalt het netto formaat. De **BleedBox** geeft de buitenrand van de afloop aan. De **MediaBox** omvat de hele PDF-pagina, eventueel inclusief snijtekens en ruimte voorbij de afloop. De **CropBox** bepaalt welk deel je normaal in een PDF-viewer ziet. Als de TrimBox of BleedBox ontbreekt, gelden de grenzen van de CropBox. Ontbreekt ook de CropBox, dan geldt de MediaBox. De tool zet dit bij elk vak, zodat je ziet welke vakken expliciet zijn geëxporteerd.

## De afloop per zijde aflezen

Een A4-TrimBox van 210 × 297 mm die precies midden in een BleedBox van 216 × 303 mm staat, geeft rondom 3 mm afloop. Zodra een van de vakken verschuift, verandert de afloop per zijde, ook als de afmetingen van de vakken gelijk blijven. Vergelijk de waarden per zijde met de eisen van je drukker. Het schema toont de grenzen van de vakken. Controleer in de PDF zelf of achtergronden en afbeeldingen doorlopen tot in de afloop op plekken waar het ontwerp tot aan de snijlijn komt.

Moet een pagina worden aangepast? Wijzig het documentformaat of de afloop in het bronbestand, exporteer het opnieuw met de drukvakken en controleer de nieuwe PDF.

[Adobe Acrobat-tools voor drukproductie](https://helpx.adobe.com/acrobat/using/print-production-tools-overview-acrobat.html)
