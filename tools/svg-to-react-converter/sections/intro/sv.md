## Konvertera SVG-kod till en React-komponent

Klistra in SVG-kod från ett designprogram eller öppna en `.svg`-fil. Prova exemplet för att se hur en färgövergång och en bana med linje visas i React-koden. Konverteraren behåller SVG-filens `viewBox`, former och definitioner som färgövergångar, masker och urklippsbanor. Den använder Reacts attributnamn, som `className`, `strokeWidth` och `fillRule`, och gör om CSS-deklarationer i stilattribut till ett `style`-objekt.

## Välj JSX eller TSX och använd komponenten

Ge komponenten ett namn, till exempel `ArrowIcon`. Välj JSX för JavaScript eller TSX för TypeScript med typade SVG-props. Kopiera koden eller ladda ner den som en `.jsx`- eller `.tsx`-fil. Komponenten exporteras som standard. Importera den i ditt React-projekt och skicka props som `className`, `width`, `height` eller `aria-label` till SVG-rotelementet. Koden använder den moderna JSX-transformeringen.

## Kontrollera inbäddade stilar och referenser

Konverteringen sker i webbläsaren. Förhandsvisningen visar SVG:n som en bild, så externa teckensnitt och bilder kan saknas. Komponenten utelämnar skript, händelsehanterare i attribut, redigerarens metadata och HTML inuti `foreignObject`. Lokala ID:n och CSS-selektorer behåller sina ursprungliga namn. Ge dem unika namn om flera SVG:er på samma sida använder samma ID:n eller selektorer, eller om du visar flera exemplar av en komponent med ID:n.
