## Visa en Git-patch

Klistra in utdata från `git diff --no-color` eller `git show --format=`, eller välj **Öppna fil** för att läsa en lokal `.patch`- eller `.diff`-fil. Välj **Visa patch** och sedan en fil för att se dess ändringar. **Använd exempel** visar hur en patch kan innehålla både textändringar och ändringar som bara gäller själva filen. Visaren läser patchen i din webbläsare.

## Läs en diff i unified-format

En diff i unified-format grupperar närliggande ändringar i block. Ett huvud som `@@ -4,3 +4,4 @@` anger startraden och antalet rader före och efter ändringen. Rader med `-` först har tagits bort, rader med `+` först har lagts till och ett inledande blanksteg markerar en kontextrad som finns i båda versionerna. Kolumnerna Före och Efter visar radens position i respektive version. En markering om saknad radbrytning gäller raden direkt ovanför.

## Känn igen namnbyten, filrättigheter och binära ändringar

En Git-patch kan visa att en fil har bytt namn eller filläge, eller att den har kopierats, utan att några textrader har ändrats. Om läget till exempel ändras från `100644` till `100755` blir en vanlig fil körbar. Visaren markerar binära ändringar i fillistan. Den läser även textbilagor i standardformat som skapats med `git format-patch`.

## Visa ändringar i en merge-commit

Kombinerade diffar för en sammanslagning visar flera kolumner med gamla radnummer i samma block. Kör `git show -m --format= HEAD` för den aktuella sammanslagningen om du vill se en separat patch i unified-format för varje förälder. Visaren visar ändringarna som finns i patchen. Använd webbplatsens Textjämförelse för att jämföra två fullständiga textversioner. [Git-format för patchar](https://git-scm.com/docs/diff-generate-patch.html)
