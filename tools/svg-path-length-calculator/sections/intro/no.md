## Slik måler du en SVG-bane

Kopier teksten i `d`-attributtet til ett `<path>`-element. Lim inn uten anførselstegnene rundt. Nettleseren anslår total lengde i lokale SVG-brukerenheter med `getTotalLength()`. Forhåndsvisningen tilpasses uten å endre målingene. Avgrensningsboksen viser geometriske yttergrenser før strekbredde, markører og transformasjoner.

Prøv `M0 0 H3 V4 Z`. De to første sidene er 3 og 4 enheter. Lukkekommandoen `Z` legger til en diagonal på 5 enheter, slik at omkretsen blir 12. Uten `Z` blir lengden 7.

## Finn et punkt på en kurve

Flytt glidebryteren for å plassere en markør ved en prosentandel av total avstand. Ved 50 % på den lukkede trekanten er markøren 6 enheter fra starten ved `(3, 3)`. På en Bézier-kurve kan halve avstanden avvike fra punktet med parameter 0,5. Nettleseren bruker `getPointAtLength()`. En ny flyttekommando starter en egen delbane. Mellomrommet gir ingen lengde, så markøren kan hoppe.

## Bruk lengden til en strek-animasjon

For én sammenhengende bane setter du `stroke-dasharray` og `stroke-dashoffset` til den kopierte lengden og animerer forskyvningen til null med [CSS-nøkkelbilder](/no/tools/css-animation-generator/). Bruk verdier uten enhet. Hvis elementet angir `pathLength`, bruk den skalaen for strekverdiene. Hver delbane starter mønsteret på nytt.

Samme bane kan se større eller mindre ut avhengig av viewBox, CSS-størrelse og transformasjoner. En brukerenhet er ikke nødvendigvis en skjermpiksel. Kontroller hele bildet i [SVG-viseren](/no/tools/svg-viewer/). Kurver og buer kan gi litt ulike anslag i ulike nettlesere.
