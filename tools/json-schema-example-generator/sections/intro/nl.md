## Een JSON-voorbeeld genereren op basis van een schema

Plak een JSON Schema of open een JSON-bestand met UTF-8-codering en kies **Voorbeeld genereren**. De tool maakt een voorbeeld en controleert of het aan je schema voldoet voordat je het te zien krijgt. Kopieer of download de JSON voor API-documentatie, testgegevens of softwareontwikkeling. Je browser voert de generatie en de validatie uit.

## Hoe de generator waarden kiest

De generator houdt rekening met eigenschappen en voorwaarden, zoals verplichte velden, toegestane waarden, array-elementen en gangbare formaten voor tekenreeksen. Als het schema waarden voor `examples` of `default` bevat, probeert de generator die uit. Als ze niet aan het schema voldoen, kan de generator andere waarden kiezen. Als `role` bijvoorbeeld alleen `"admin"` en `"member"` toestaat, bevat het resultaat een van die waarden. Genereer opnieuw om een andere combinatie te proberen.

## Versies en verwijzingen

Gebruik JSON Schema Draft 7 of 2020-12. Als het schema geen `$schema` bevat, gebruikt de tool versie 2020-12. Gebruik een lokale JSON Pointer om naar definities in hetzelfde bestand te verwijzen, bijvoorbeeld met `"$ref": "#/$defs/user"`. Probeer een eenvoudiger schema als de tool geen passend voorbeeld vindt. Een schema kan geldig zijn, ook als de generator geen waarde vindt die aan het schema voldoet.
