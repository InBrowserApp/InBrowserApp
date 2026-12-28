## Twee JSON-taalbestanden vergelijken

Plak de oorspronkelijke tekst in het bronveld en de vertaalde tekst in het vertaalveld, of open twee UTF-8 JSON-bestanden. Op kleine schermen staat de bron eerst. Het rapport wordt tijdens het bewerken bijgewerkt. Kies een categorie om de lijst te filteren en kopieer alle overeenkomende resultaten, ook die buiten de zichtbare rijen. Beide bestanden blijven in je browser.

## Ontbrekende vertaalsleutels vinden

Als de bron `{"menu":{"save":"Save"}}` bevat en de vertaling `{"menu":{}}`, is het ontbrekende pad `$["menu"]["save"]`. Een sleutel met de naam `menu.save` verschijnt als `$["menu.save"]`. Hoofdletters en kleine letters worden onderscheiden. Arrays gebruiken indices vanaf nul. Als een hele groep ontbreekt, vermeldt het rapport die eenmaal.

Een extra sleutel komt alleen in de vertaling voor. Een lege vertaling is een lege tekenreeks of een tekenreeks met alleen witruimte wanneer de bron tekst bevat. Als je een tekenreeks vervangt door een getal, object, array of `null`, verandert het type. Dubbele sleutels in hetzelfde object moeten vóór de vergelijking worden opgelost.

## Plaatsaanduidingen in vertaalde berichten controleren

Als je `Hello, {{name}}!` verandert in `Bonjour, {{nom}} !`, verandert ook de variabele die de toepassing opzoekt. De controle vergelijkt eenvoudige plaatsaanduidingen zoals `{{name}}`, `{count}` en `{0}`. Ze mogen verplaatst worden, maar hun namen, het type accolades en het aantal voorkomens moeten overeenkomen.

Gewone wijzigingen in de formulering worden genegeerd. Controleer grammatica, meervoudsregels en complexe ICU-berichten afzonderlijk. Gebruik [JSON Diff Path](/nl/tools/json-diff-path/) voor een volledige vergelijking van waarden. Gebruik de [XLIFF- / PO-vertaalcontrole](/nl/tools/xliff-po-translation-checker/) voor tweetalige vertaalbestanden.
