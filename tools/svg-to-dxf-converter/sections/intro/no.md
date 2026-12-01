## Konverter SVG-konturer til DXF

Åpne eller slipp en vektorfil med filendelsen `.svg`, eller prøv eksempelet med monteringsplaten. Sjekk forhåndsvisningen og målene, velg millimeter eller tommer, og trykk på **Last ned DXF**. ASCII-DXF-filen inneholder redigerbare polylinjer som du kan åpne i et CAD-program for å klargjøre tegningen til laserskjæring eller CNC-fresing.

## Hvordan overføres målestokken fra SVG?

Konvertereren plasserer geometrien ut fra SVG-sidens størrelse og attributtet viewBox. Mål i piksler regnes om med 96 piksler per tomme. En kontur som er 96 piksler bred, blir for eksempel 25,4 mm eller 1 tomme bred ved eksport. Når du bytter enhet, endres koordinatverdiene og enhetsinnstillingen i DXF-filen. De fysiske målene forblir de samme. Sjekk målene i CAD- eller skjæreprogrammet før maskinering.

## Hva blir konvertert?

Baner, rektangler, sirkler, ellipser, linjer og polygoner blir til polylinjer. Konvertereren bruker transform-attributtene på SVG-grupper og bevarer lukkede konturer som lukkede polylinjer. Kurver tilnærmes med korte, rette linjestykker, slik at filen kan åpnes i programmer som støtter polylinjer. Forhåndsvisningen viser geometrien uten farger, fyll eller strekbredder fra SVG-filen.

Gjør om tekst og symboler som er satt inn via referanser, til baner i vektorprogrammet før du åpner SVG-filen. Rasterbilder, innhold med klippebaner eller masker, nøstede SVG-elementer og former plassert med CSS hoppes over. Eksporter CSS-styrt geometri som baner fra redigeringsprogrammet for å få den med. Bruk [DXF-viseren](../dxf-viewer/) til å kontrollere den eksporterte tegningen, eller prøv [DXF til SVG-konvertereren](../dxf-to-svg-converter/) for å konvertere den andre veien.
