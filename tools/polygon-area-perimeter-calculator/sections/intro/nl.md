## Oppervlakte en omtrek berekenen uit coördinaten

Open een GeoJSON-bestand, plak GeoJSON of voer per regel een paar van breedtegraad en lengtegraad in decimale graden in. Zet in een tekstlijst de breedtegraad eerst, bijvoorbeeld `51.503, -0.127`. In GeoJSON is de volgorde lengtegraad, breedtegraad. Kies **Berekenen** om beide metingen te zien. Een coördinatenlijst wordt automatisch gesloten door het laatste punt met het eerste te verbinden.

## Hoe gaten en meerdere polygonen worden gemeten

De zijden volgen de kortste geodetische lijnen op de WGS 84-ellipsoïde. Hoogtewaarden worden genegeerd. De oppervlakte van een polygoon is het kleinste van de twee gebieden die de buitenring afbakent, min de oppervlakte van eventuele gaten. De omtrek omvat de buitenrand en de randen van gaten. Bij meerdere polygonen telt de tool de metingen per polygoon op. Overlappende gebieden tellen mee voor elke polygoon die ze bevat.

## De polygoon op de kaart bekijken en eenheden kiezen

De kaart toont de polygonen die voor de berekening worden gebruikt, ook als hun omtrek de antimeridiaan op 180° lengte kruist. Kies vierkante meter, vierkante kilometer, hectare of acre voor de oppervlakte en meter, kilometer, voet of mijl voor de omtrek. Bestanden en coördinaten blijven in je browser.
