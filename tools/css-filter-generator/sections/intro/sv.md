## Så använder du CSS-filter på en bild

Justera reglagen på exemplet eller välj en stillbild i PNG, JPEG eller WebP från enheten. Bilden stannar i webbläsaren. Växla till originalet för att jämföra effekten och kopiera sedan deklarationen till en CSS-regel för bilden. Originalfilen förblir oförändrad.

För en mer färgstark produktminiatyr, prova `filter: contrast(110%) saturate(125%);`. För att visa en monokrom bild tills någon hovrar över den, använd `filter: grayscale(100%);` på bilden och `filter: none;` vid hovring. Håll viktig information synlig utan hovring på pekskärmar.

## Varför filterordningen spelar roll

Webbläsaren tillämpar funktioner från vänster till höger. Exempelvis ger `grayscale(100%) sepia(100%)` en varm brun ton. Omvänd ordning slutar med en gråskalebild. Generatorn använder ordningen i reglagen och utelämnar neutrala inställningar. Återställning ger `filter: none;`.

Ljusstyrka, kontrast och mättnad är oförändrade vid 100 %. Högre värden ökar effekten. Nyansrotation förskjuter färger med en vinkel, medan oskärpa använder CSS-pixlar. Suddiga kanter kan sträcka sig utanför bilden. Förhandsvisningen klipper dem vid ramen.

## Vad påverkar ett CSS-filter?

Ett filter på en behållare påverkar även dess text och barn. Rikta filtret mot själva bilden för att hålla bildtexter skarpa. För att göra området bakom en genomskinlig panel oskarpt, använd `backdrop-filter` på panelen. CSS-effekter kan ångras, så använd aldrig oskärpa för att dölja privat information.

För att spara justerade pixlar som PNG använder du [justering av ljusstyrka och kontrast](/sv/tools/image-brightness-contrast/). För att ändra den synliga konturen kan du prova [CSS clip-path-generatorn](/sv/tools/css-clip-path-generator/).
