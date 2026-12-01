## SVG-code omzetten naar een React-component

Plak SVG-code uit een ontwerptool of open een `.svg`-bestand. Probeer het voorbeeld om te zien hoe een kleurverloop en een pad met een lijn worden omgezet naar React. De converter behoudt de `viewBox`, vormen en definities zoals verlopen, maskers en uitknippaden. Hij gebruikt React-attributen zoals `className`, `strokeWidth` en `fillRule`, en zet inline CSS-declaraties om in een `style`-object.

## JSX of TSX kiezen en de component gebruiken

Geef de component een naam, bijvoorbeeld `ArrowIcon`. Kies JSX voor JavaScript of TSX voor TypeScript met getypeerde SVG-props. Kopieer de code of download die als `.jsx`- of `.tsx`-bestand. De component gebruikt een standaardexport. Importeer de component in je React-project en geef props zoals `className`, `width`, `height` of `aria-label` door aan het bovenliggende SVG-element. De code gebruikt de moderne JSX-transformatie.

## Ingesloten stijlen en verwijzingen controleren

De omzetting gebeurt in je browser. De voorbeeldweergave toont de SVG als afbeelding, waardoor externe lettertypen en afbeeldingen kunnen ontbreken. De component laat scripts, inline gebeurtenisafhandelaars, metadata van de editor en HTML in `foreignObject` weg. Lokale ID's en CSS-selectors behouden hun oorspronkelijke namen. Geef ze unieke namen als meerdere SVG's op dezelfde pagina dezelfde ID's of selectors gebruiken, of als je meerdere exemplaren van een component met ID's rendert.
