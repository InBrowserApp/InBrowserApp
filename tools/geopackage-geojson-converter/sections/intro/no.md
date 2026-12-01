## Konverter GeoPackage til GeoJSON

Åpne en `.gpkg`-fil og velg et vektorlag eller en egenskapstabell. Verktøyet viser geografiske objekter på kartet og gjør om de valgte dataene til en GeoJSON FeatureCollection. Koordinater fra støttede systemer transformeres til lengdegrad og breddegrad i WGS 84. Egenskapstabeller eksporteres som objekter med geometriverdien `null`.

## Konverter GeoJSON til GeoPackage

Åpne en `.geojson`- eller `.json`-fil med koordinater i WGS 84. Du kan bruke en FeatureCollection, én Feature eller en frittstående geometri. Verktøyet lager en GeoPackage-fil med ett vektorlag som kan åpnes i et GIS-program. Filen inneholder geometri, egenskaper og en definisjon av koordinatsystemet WGS 84.

## Slik lagres koordinater og egenskaper

Høyden beholdes når geometrien har en Z-koordinat. I den eksporterte GeoJSON-filen angis koordinater med lengdegrad, breddegrad og eventuell høyde. Objekter og lister i GeoJSON-egenskaper lagres som JSON-tekst i GeoPackage. Hvis et GeoPackage-felt inneholder binærdata, lagrer GeoJSON dem som Base64-tekst. Egenskapsnavn som kolliderer eller er reserverte, tilpasses kolonnene i GeoPackage-filen. De opprinnelige GeoJSON-objekt-ID-ene lagres i en egen kolonne. Forhåndsvisningen kan vise et utvalg fra store lag. Nedlastingen omfatter hele laget du valgte.

## Konverter filer uten å laste dem opp

Konverteringen skjer i nettleseren i begge retninger. Prøv eksemplet for å utforske en GeoPackage-fil med flere lag, eller åpne din egen fil og last ned resultatet.
