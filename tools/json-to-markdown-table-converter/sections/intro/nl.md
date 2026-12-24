## Een JSON-array omzetten naar een Markdown-tabel

Plak een array van objecten of open een UTF-8 JSON-bestand. Elk object wordt een rij. Velden die later in de array voorkomen krijgen ook kolommen. Controleer het voorbeeld en kopieer Markdown naar een GitHub README, issue of pull request. Je kunt ook een `.md`-bestand downloaden.

Bijvoorbeeld maakt `[{"name":"Maya","score":0},{"name":"Leo"}]` twee rijen met `name` en `score`. Maya’s score is `0`. Leo’s cel is leeg omdat het veld ontbreekt. Een expliciete `null` verschijnt als tekst `null`. Grote numerieke ID’s behouden hun cijfers.

## Geneste velden en arrays

Met uitvouwen aan maakt `{"contact":{"city":"Oslo"}}` een kolom `contact.city`. Een punt in een letterlijke sleutel krijgt een backslash om die te onderscheiden van een genest pad. Zet uitvouwen uit om het object als compacte JSON te behouden. Arrays blijven altijd in één cel.

Als de respons records in een veld zoals `data` verpakt, kopieer dan alleen die array. Bekijk de structuur eerst met de [JSON-formatter](/nl/tools/json-formatter/).

## Wat gebeurt met Markdown-tekens?

De converter ontsnapt verticale strepen en opmaaktekens zodat een waarde als `A|B` in één cel blijft. Regeleinden in tekenreeksen worden `<br>`. Het voorbeeld toont de gegevens. Weergavedetails zoals automatische links hangen af van de bestemming. Gebruik de [Markdown-tabeleditor](/nl/tools/markdown-table-editor/) om uitlijning of losse cellen te wijzigen.

De verwerking blijft in je browser. Invoer is beperkt tot 64 KiB, 50 kolommen en 2.000 gegevenscellen inclusief lege cellen.
