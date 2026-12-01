## Konvertera TopoJSON till GeoJSON

Öppna en `.topojson`- eller `.json`-fil. Exportera alla namngivna objekt som en GeoJSON FeatureCollection, eller välj ett objekt och ladda ned det separat. Konverteraren tar fram koordinater för varje objekt utifrån de gemensamma linjerna (arcs) och tillämpar den transform som sparats i TopoJSON-filen.

## Konvertera GeoJSON till TopoJSON

Öppna en GeoJSON FeatureCollection, ett enskilt Feature-objekt eller en fristående geometri. Konverteraren bygger en TopoJSON-topologi med ett namngivet objekt och återanvänder linjer längs gemensamma gränser. Koordinaterna behåller källans precision. Attribut och objekt-ID:n följer med geometrierna. Sträckningar med extra koordinatvärden, till exempel höjd, delar linjer när hela sträckningarna stämmer överens.

## När passar respektive format?

TopoJSON grupperar sammanhängande geometrier med hjälp av gemensamma linjer. Det är användbart för kartor med angränsande områden och gemensamma gränser. I GeoJSON har varje objekt egna koordinater. Formatet kan användas i kartredigerare, GIS-program och webbkartor. Prova exemplet med angränsande stadsdelar och ett separat objekt för stationer.

## Förhandsvisa och ladda ned resultatet

Kartan visar en förhandsvisning av objekt med geografiska koordinater. Nedladdningen innehåller hela urvalet, även objekt som inte visas i kartförhandsvisningen. Konverteringen använder koordinaterna från filen och sker lokalt i webbläsaren.
