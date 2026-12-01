## Konverter SVG-kode til en React-komponent

Lim inn SVG-kode fra et tegneprogram eller åpne en `.svg`-fil. Prøv eksempelet for å se hvordan en fargeovergang og en bane med strek blir til React-kode. Konvertereren beholder `viewBox`, former og definisjoner som fargeoverganger, masker og klippebaner. Den bruker React-attributter som `className`, `strokeWidth` og `fillRule`, og gjør CSS-deklarasjoner i stilattributter om til et `style`-objekt.

## Velg JSX eller TSX og bruk komponenten

Gi komponenten et navn, for eksempel `ArrowIcon`. Velg JSX for JavaScript eller TSX for TypeScript med typede SVG-props. Kopier koden eller last den ned som en `.jsx`- eller `.tsx`-fil. Komponenten er en standardeksport. Importer den i React-prosjektet ditt, og send props som `className`, `width`, `height` eller `aria-label` til SVG-rotelementet. Koden bruker den moderne JSX-transformasjonen.

## Sjekk innebygde stiler og referanser

Konverteringen skjer i nettleseren. I forhåndsvisningen vises SVG-en som et bilde, så eksterne skrifttyper og bilder kan mangle. Komponenten utelater skript, hendelseshåndterere i attributter, metadata fra redigeringsprogrammet og HTML i `foreignObject`. Lokale ID-er og CSS-selektorer beholder de opprinnelige navnene. Gi dem unike navn hvis flere SVG-er på samme side bruker de samme ID-ene eller selektorene, eller hvis du viser flere forekomster av en komponent med ID-er.
