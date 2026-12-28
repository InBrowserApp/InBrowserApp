## Konvertera Google Maps tidslinje till GPX

Använd tidslinjeexporten på telefonen. På Android hittar du tidslinjen under Plats i Inställningar.

**iPhone** · Google Maps → Inställningar → Plats och integritet / Personligt innehåll

Menynamn varierar mellan versioner. Öppna den skapade filen `Timeline.json` eller `location-history.json` här. Konverteraren läser lokalt utan att begära en karta.

Lämna datumen tomma för hela filen, eller välj ett start- eller slutdatum och tillämpa intervallet. Båda datumen ingår och använder UTC. Kontrollera tidsintervallet och ladda ner GPX 1.1-spåret. Du kan granska det i [GPX-visaren](/sv/tools/gpx-viewer/) eller [konvertera till CSV](/sv/tools/gpx-to-csv-converter/) för ett kalkylblad.

## Vilka positioner och tider ingår?

Konverteraren läser `timelinePath`-punkter från `semanticSegments` eller en lista på toppnivå. Vissa exporter lagrar en punkt som `35.68°, 139.76°` med en egen tid. Andra använder `geo:35.68,139.76` och en minutavvikelse från segmentets start.

Ett segment som börjar `2024-03-01T00:55:00+01:00` börjar exempelvis 23:55 UTC den 29 februari. En punkt tio minuter senare infaller den 1 mars kl. 00:05 UTC. Ett filter för 1 mars inkluderar bara den senare punkten.

## Varför finns det luckor i spåret?

Varje bana hålls separat. En ogiltig eller bortfiltrerad punkt skapar också ett avbrott. Besök, aktivitetssammanfattningar och äldre Takeout-data `Records.json` utelämnas. Konverteraren gissar inte saknade positioner och återskapar inte vägar mellan punkterna.

Den nedladdade filen kan avslöja ditt hem eller din arbetsplats. Använd [GPX-spårtrimmaren](/sv/tools/gpx-track-trimmer/) för att ta bort känsliga ändpunkter före delning.
