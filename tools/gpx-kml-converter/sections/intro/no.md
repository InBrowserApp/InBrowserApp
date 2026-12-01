## Konverter GPX til KML for Google Earth

Åpne en GPX-fil fra en GPS-enhet eller en ruteplanlegger, eller lim inn filens XML. Verktøyet gjør veipunkter om til stedsmarkører og ruter om til linjer. Sporsegmentene holdes atskilt, slik at avbrudd i registreringen fortsatt er synlige. Et segment eksporteres som et Google Earth-spor med tidsdata hvis alle punktene har tidsstempel og høyden er oppgitt for enten alle punktene eller ingen. Andre segmenter lagres som vanlige KML-linjer eller KML-punkter.

## Konverter KML til GPX for en GPS-app

Åpne en KML-fil fra Google Earth eller en annen kartapp. Stedsmarkører for punkter blir GPX-veipunkter. Linjer og Google Earth-spor blir GPX-spor. Rutemarkeringene verktøyet legger til, gjør at KML-filer eksportert herfra kan konverteres tilbake til GPX-ruter. Last ned GPX-filen og åpne den i ruteplanleggeren eller GPS-appen. Har du et KMZ-arkiv, pakker du ut KML-filen før du åpner den.

## Hva beholdes under konverteringen?

Navn, koordinater, tilgjengelige absolutte høyder og tidsstempler som støttes, beholdes. KML-høyder beholdes i absolutt høydemodus. I standardmodus, i moduser der objektene låses til overflaten, og i relative høydemoduser utelates høydene i GPX-filen. Konverteringen av punkter og linjer utelater KML-polygoner, kartoverlegg og kartstiler. GPX-enhetsutvidelser og metadata på filnivå utelates også. Konverteringen foregår lokalt i nettleseren i begge retninger.
