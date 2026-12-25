## Een kolom omzetten in een kommagescheiden lijst

Plak een kolom met productcodes uit Excel of Google Spreadsheets. Kies **Eén item per regel** voor de invoer en **Komma (,)** voor de uitvoer. De drie regels `0012`, `0085` en `0012` worden dan `0012,0085,0012`. De volgorde, voorloopnullen en dubbele waarden blijven behouden.

Met **Scheidingstekens omwisselen** keer je de omzetting om zonder de oorspronkelijke tekst te vervangen. Wil je de items naast elkaar in afzonderlijke cellen van een spreadsheet plakken? Kies dan **Tab** voor de uitvoer. Gebruik [CSV-bestand transponeren](/nl/tools/csv-transposer/) om de rijen en kolommen van een hele tabel om te wisselen.

## Hoe splits ik een lijst met komma’s in namen?

Kies **Komma (,)** voor de invoer en **Eén item per regel** voor de uitvoer. De lijst `"Lee, Sam",Robin` levert twee regels op. Op de eerste staat `Lee, Sam` en op de tweede `Robin`. Zet het eerste dubbele aanhalingsteken aan het begin van het veld. Wil je binnen zo’n veld een dubbel aanhalingsteken opnemen? Schrijf het dan twee keer, zoals in `"Size ""M"""`.

Bij **Eén item per regel** als invoer leest de converter elke regel als letterlijke tekst. Bij andere scheidingstekens herkent de converter velden tussen dubbele aanhalingstekens en voegt hij de rijen in de oorspronkelijke volgorde samen. Beslaat een waarde tussen aanhalingstekens meerdere regels? Kies dan voor de uitvoer een scheidingsteken zoals een komma of tab om de waarde in één veld te houden.

## Lege items behouden of verwijderen

Standaard verwijdert de converter spaties rond elk item en slaat hij lege items over. Schakel **Lege items overslaan** uit om het lege veld in `A,,C` te behouden. Wil je ook de inspringing behouden? Schakel dan **Spaties rond items verwijderen** uit. Met [Tekstregels sorteren](/nl/tools/text-line-sorter/) kun je regels sorteren of dubbele regels verwijderen.

Plak je tekst uit een onbekende of onbetrouwbare bron in een spreadsheet? Stel de celopmaak dan vooraf in op platte tekst. Sommige spreadsheetprogramma’s behandelen waarden die met `=` beginnen als formules.
