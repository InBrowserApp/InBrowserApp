## Een Git-patch bekijken

Plak de uitvoer van `git diff --no-color` of `git show --format=`, of kies **Bestand openen** om een lokaal `.patch`- of `.diff`-bestand te lezen. Kies **Patch bekijken** en selecteer een bestand om de wijzigingen te zien. Met **Voorbeeld openen** zie je hoe een patch zowel tekstwijzigingen als wijzigingen op bestandsniveau kan bevatten. De viewer leest de patch in je browser.

## Een unified diff lezen

Een unified diff groepeert wijzigingen die dicht bij elkaar liggen in blokken. Een kop zoals `@@ -4,3 +4,4 @@` geeft de beginregel en het aantal regels vóór en na de wijziging aan. Regels die met `-` beginnen zijn verwijderd, regels met `+` zijn toegevoegd en een spatie aan het begin markeert context die in beide versies voorkomt. De kolommen Oud en Nieuw tonen de positie van elke regel in de twee versies. Een markering voor een ontbrekend regeleinde verwijst naar de regel direct erboven.

## Hernoemingen, bestandsrechten en binaire wijzigingen herkennen

Een Git-patch kan een hernoeming, kopie of wijziging in de bestandsmodus vastleggen zonder tekstregels aan te passen. Door de modus van `100644` in `100755` te veranderen, wordt een gewoon bestand bijvoorbeeld uitvoerbaar. De viewer markeert wijzigingen aan binaire bestanden in de bestandslijst en kan ook standaard tekstbijlagen van `git format-patch` lezen.

## Wijzigingen in een mergecommit bekijken

Een gecombineerde diff van een mergecommit gebruikt meerdere kolommen met oude regelnummers in één blok. Voer `git show -m --format= HEAD` uit voor de huidige mergecommit om aparte patches in unified diff-formaat te bekijken, één per bovenliggende commit. De viewer toont de wijzigingen uit een patch. Gebruik de Tekstvergelijker om twee volledige tekstversies te vergelijken. [Git-patchformaat](https://git-scm.com/docs/diff-generate-patch.html)
