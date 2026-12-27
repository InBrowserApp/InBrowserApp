## Ta bort extra mellanslag och behåll radbrytningar

Klistra in text från en webbsida, en pdf eller ett kalkylblad. Som standard tas mellanslag i början och slutet av varje rad bort och flera vanliga mellanslag i följd blir ett. Exempelvis blir `Grönt   te` till `Grönt te`. Radordningen, tomma rader och den sista radbrytningen bevaras. Kopiera resultatet eller ladda ner en textfil i UTF-8. All bearbetning sker i webbläsaren.

## Rensa celler utan att flytta kolumner

När du kopierar ett område från Excel eller Google Kalkylark skiljer urklipp vanligtvis cellerna åt med tabbar och raderna med radbrytningar. Låt tabbkonverteringen vara avstängd för att rensa varje cell för sig. Två tabbar i följd markerar fortfarande en tom kolumn, så resultatet kan klistras in i samma område. Uppgifterna behandlas som ren text, så kontrollera förhandsvisningen om en cell innehåller en tabb eller radbrytning.

För att få vanliga textrader kan du omvandla tabbar till mellanslag och låta flera mellanslag slås ihop. Vill du bara rensa i början och slutet, stäng av både sammanslagningen och ersättningen av hårda mellanslag. Kontrollera indrag och justering i förhandsvisningen när du arbetar med kod eller data med fast fältbredd.

## Varför finns mellanslag kvar efter RENSA?

Excel-funktionen RENSA (TRIM) hanterar vanliga mellanslag (`U+0020`). På webben håller ett hårt mellanslag (`U+00A0`) ofta ihop ett tal och dess enhet på samma rad. Verktyget kan ersätta både det tecknet och smala hårda mellanslag (`U+202F`) före rensningen. Stäng av alternativet för att bevara dessa radbrytningsregler.

Övriga tecken, till exempel mellanslag med full bredd och markeringar utan bredd, lämnas kvar. Använd [Unicode osynliga tecken-kontroll](../unicode-invisible-character-checker/) för att hitta dolda tecken eller [Ta bort radbrytningar](../remove-line-breaks/) för att sammanfoga delade meningar.
