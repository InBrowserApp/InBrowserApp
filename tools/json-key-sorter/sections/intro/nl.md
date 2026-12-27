## JSON-sleutels sorteren voordat je bestanden vergelijkt

Plak JSON of open een UTF-8-bestand. Sleutels worden standaard oplopend gesorteerd. Kies aflopend om de vergelijking in elk object om te keren. Kopieer het opgemaakte resultaat of download een JSON-bestand. De verwerking gebeurt in je browser.

Bijvoorbeeld: `{"z":2,"a":[{"y":1,"b":0},3]}` wordt `{"a":[{"b":0,"y":1},3],"z":2}` met toegevoegde inspringing. Ook het object in de array wordt gesorteerd. Het getal `3` blijft op de tweede plaats omdat de arrayvolgorde betekenis kan hebben.

Pas dezelfde volgorde toe op beide versies van een configuratiebestand voordat je [Text Diff](../text-diff/) gebruikt. Zo vallen gewijzigde waarden beter op. Gebruik [JSON Formatter](../json-formatter/) om alleen de witruimte te wijzigen.

## Hoe worden eigenschapsnamen vergeleken?

De sorteerfunctie vergelijkt gedecodeerde namen op UTF-16-code-eenheden en maakt onderscheid tussen hoofdletters en kleine letters. Oplopend komt `"10"` vóór `"2"` en `"Z"` vóór `"a"`. De volgorde blijft gelijk in alle interfacetalen. Tekenreeksen behouden hun escape-reeksen en getallen zoals `9007199254740993`, `-0` en `1.20e+3` behouden hun oorspronkelijke schrijfwijze.

## Waarom is de invoer afgewezen?

Dubbele namen kunnen ertoe leiden dat een JSON-lezer een waarde weglaat. In hetzelfde object duiden `"a"` en `"\u0061"` dezelfde sleutel aan. Los dubbele namen op vóór het sorteren. Elk object in een array kan wel een eigen sleutel `"a"` hebben.

Gebruik strikte JSON met dubbele aanhalingstekens. Bekijk bij opmerkingen, afsluitende komma’s of ontbrekende aanhalingstekens de wijzigingen die [JSON Repair](../json-repair/) voorstelt. De grenzen zijn 1 MiB invoer, 50.000 waarden inclusief containers, 64 nestniveaus en 2 MiB opgemaakte uitvoer. Inspringing kan diep geneste bestanden veel groter maken.
