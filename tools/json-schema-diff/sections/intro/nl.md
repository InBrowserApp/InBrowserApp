## JSON Schema-versies vergelijken vóór een API-wijziging

Vergelijk twee versies van een JSON Schema om te zien welke eigenschappen verplicht zijn geworden, welke typen zijn veranderd en welke enumwaarden zijn toegevoegd of verwijderd. Plak elk schema of open een lokaal JSON-bestand. De vergelijking gebeurt in je browser.

## Verschillen op hun locatie bekijken

Plaats de gepubliceerde versie bij **Voor** en de voorgestelde versie bij **Na**. Kies daarna **Schema’s vergelijken**. Met **Voorbeeld laden** zie je een schema voor een API-antwoord waarin `name` verplicht wordt, `id` verandert van `integer` in `string` en `archived` wordt toegevoegd aan de enum `status`.

Het resultaat toont de JSON Pointer van elk gewijzigd trefwoord. Zo verwijst `/properties/id/type` naar de declaratie van `type` voor `id`. Gebruik de groepen om verplichte eigenschappen, typen of enumwaarden te bekijken, of filter op een deel van een pointer. Als alleen de volgorde van verplichte eigenschappen, typenamen of enumwaarden verandert, blijft het vergelijkingsresultaat gelijk.

## De gevolgen voor je API nagaan

De vergelijking volgt gedeclareerde eigenschappen, benoemde definities in `$defs` en `definitions` en schema’s voor array-elementen. Je ziet ook wijzigingen aan `$ref` zelf. Om de inhoud van een afzonderlijk bestand waarnaar wordt verwezen te vergelijken, vergelijk je de versies van dat bestand rechtstreeks.

Als een eigenschap verplicht wordt, controleer dan de gegevens waarin die eigenschap ontbreekt. Als een enumwaarde verdwijnt, bekijk dan de voorbeelden en clients die de waarde nog versturen. Het overzicht omvat de getoonde trefwoorden. Gebruik een JSON Schema-validator met representatieve gegevens om te controleren hoe het schema en de validatieregels samen uitpakken.
