## Redigera GeoJSON på kartan

Öppna en GeoJSON- eller JSON-fil och välj ett objekt. Dra i brytpunktens handtag på kartan eller ange longitud och latitud för att flytta den. Välj en del eller ring för att redigera en flerdelad geometri eller ett hål i en polygon. Infoga en brytpunkt mellan två intilliggande brytpunkter eller ta bort en punkt om det finns tillräckligt många kvar för att geometrin ska vara giltig. Slutförda ändringar går att ångra och göra om.

## Rita en punkt, linje eller polygon

Börja med en tom karta eller lägg till ett objekt i den öppna filen. Välj geometrityp och klicka på kartan för att placera brytpunkterna. En linje kräver minst två brytpunkter och en polygon minst tre. Slutför ritningen för att spara geometrin. Polygonens ring sluts automatiskt.

## Det här behålls i GeoJSON-exporten

Ladda ned GeoJSON för att spara en FeatureCollection. Befintliga objekt-ID:n och attribut förblir kopplade till sina geometrier. När du flyttar en brytpunkt behålls extra koordinatvärden som höjd. Koordinaterna anges i WGS 84 med longitud först och latitud därefter. Öppna resultatet i ett GIS eller en kartapp. Filen, kartan och redigeringen stannar i webbläsaren.
