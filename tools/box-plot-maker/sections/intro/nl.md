## Een boxplot maken van een reeks getallen

Plak een kolom uit een spreadsheet of scheid de getallen met spaties, puntkomma’s of regeleinden. Gebruik op de Nederlandse pagina een decimale komma en geen punten tussen de duizendtallen. De grafiek verandert direct mee. Download de boxplot als SVG om hem zonder kwaliteitsverlies te vergroten of kopieer de kengetallen voor een verslag.

Probeer bijvoorbeeld `1 2 3 4 5 6 7 8 20`. Het minimum is 1, het eerste kwartiel 3, de mediaan 5, het derde kwartiel 7 en het maximum 20. Deze vijf getallen vatten de verdeling samen.

## De box, whiskers en uitschieters aflezen

De box loopt van Q1 tot Q3 en omvat de middelste 50% van de gesorteerde gegevens. De breedte is de interkwartielafstand `IQR = Q3 − Q1`. De mediaan verdeelt de geordende reeks in twee helften. Als de kwartielen samenvallen, blijft er van de box een lijn over.

De whiskers lopen tot de kleinste en grootste waarneming binnen de grenzen `Q1 − 1.5 × IQR` en `Q3 + 1.5 × IQR`. Waarden op de grenzen tellen mee. In het voorbeeld is de IQR 4. Met de factor 1,5 liggen de grenzen bij −3 en 13. De whiskers eindigen bij 1 en 8. De waarde 20 is een uitschieter en blijft het maximum.

Gelijke uitschieters delen één cirkel, maar tellen afzonderlijk mee. Een uitschieter kan een geldige waarneming zijn. Controleer de bron voordat je de waarde verwijdert.

## Waarom kunnen de kwartielen verschillen?

De calculator sorteert de gegevens en gebruikt lineaire interpolatie op positie `(n − 1) × p`. De telling begint bij 0 en `p` is 0,25, 0,5 of 0,75. Voor `1 2 3 4` is Q1 gelijk aan 1,75. Dit komt overeen met de methode van QUARTILE.INC in Excel. Als je de medianen van de onderste en bovenste helft neemt, kunnen de uitkomsten afwijken, vooral bij kleine steekproeven.
