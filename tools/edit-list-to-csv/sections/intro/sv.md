## Skapa en klipplista för efterbearbetning

Välj en CMX 3600-EDL eller en FCPXML-fil från Final Cut Pro. För en EDL väljer du bildfrekvensen från projektet som exporterade filen. Kontrollera förhandsvisningen och eventuella överhoppade poster. Välj sedan **Ladda ned CSV** för att dela klipplistan med dem som arbetar med färgkorrigering, ljud eller produktion. Filen bearbetas i webbläsaren.

## Läs in- och utpunkterna

Källans in- och utpunkter visar vilken del av mediet som används. In- och utpunkterna på tidslinjen visar var den delen ligger i klippningen. Utpunkten ligger precis efter den sista bildrutan. Längden mäts på tidslinjen. CSV-filen behåller tidskoder och bandnamn från EDL-filen. För FCPXML visas tidskoder med bildrutenummer när tiden ligger på en bildrutegräns vid den angivna bildfrekvensen. De exakta tiderna i sekunder finns i separata kolumner.

## Vilka redigeringar ingår?

Redigeringskoderna för händelser i CMX 3600 följer med. Verktyget stöder Final Cut Pro-projekt med klipp som hänvisar direkt till medier, även klipp som är kopplade till medieklipp som stöds eller till luckor. Sammansatta klipp, multikameraklipp, synkroniserade klipp och klipp med ändrad hastighet visas bland de överhoppade posterna om verktyget inte kan hitta deras medier och tidsuppgifter. Öppna XML-filen i paketet om du har ett FCPXML-paket. Använd klipplistan tillsammans med originalprojektet för att kontrollera överlämningen.

[Adobes guide till EDL-export](https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-an-edl-file.html) · [Apples referens för tidsattribut i FCPXML](https://developer.apple.com/documentation/professional-video-applications/timing-attributes)
