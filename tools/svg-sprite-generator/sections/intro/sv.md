## Samla SVG-ikoner i en sprite

Välj två eller fler SVG-filer eller testa exemplet. Generatorn placerar varje ikon i ett `<symbol>`-element och skapar ett unikt symbol-ID utifrån filnamnet. Ikonens viewBox och bildförhållande bevaras. Generatorn skriver om interna referenser så att varje ikon behåller sina egna färgövergångar, masker och klippbanor. Förhandsgranska resultatet och ta bort de ikoner du vill utelämna.

## Ladda ner spriten och återanvänd ikoner i HTML

Ladda ner `sprite.svg` och placera filen på samma webbplats som HTML-sidan. Klicka på Kopiera HTML vid en ikon för att få ett `<svg>`-element som refererar till ikonen med `<use>`, till exempel `sprite.svg#home`. Anpassa sökväg, bredd och höjd till din sida. Den kopierade koden behandlar ikonen som dekorativ. Om ikonen förmedlar information på egen hand, ge det yttre SVG-elementet en textetikett och ta bort `aria-hidden`.

## Förbered SVG-filer för en återanvändbar ikonuppsättning

Använd fristående SVG-ikoner med `viewBox` eller angivna mått. Statiska CSS-regler kan flyttas till ett stilattribut på de element de gäller. Om ett utseende beror på mediefrågor eller interaktioner, gör om reglerna till statiska SVG-attribut eller stilar på elementen innan du lägger till ikonen. Generatorn utelämnar skript, redigerarmetadata och inbäddad HTML. Filerna bearbetas i din webbläsare.
