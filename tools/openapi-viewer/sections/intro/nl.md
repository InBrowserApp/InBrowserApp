## OpenAPI-documentatie bekijken vanuit een lokaal bestand

Open je OpenAPI-bestand in YAML of JSON, of plak de inhoud en kies **Documentatie bekijken**. De viewer zet OpenAPI 3.0- en 3.1-documenten om in doorzoekbare documentatie. Zo kun je tijdens het ontwikkelen het API-contract controleren, een toegestuurde specificatie doornemen of opzoeken welke velden een eindpunt accepteert. Het document blijft in je browser.

## Bekijken wat een eindpunt accepteert en teruggeeft

Kies **Voorbeeld openen** en selecteer `GET /books/{id}`. Onder **Parameters** staat dat `id` verplicht is in het pad. Klap onder **Antwoorden** het antwoord `200` uit en kies `Book` om het herbruikbare schema te bekijken. Selecteer voor een schrijfbewerking `POST /books`. Onder **Verzoekbody** vind je het inhoudstype, het schema en eventuele voorbeelden uit de specificatie.

## Een specificatie openen die over meerdere bestanden is verdeeld

De viewer volgt verwijzingen binnen het document, zoals `#/components/schemas/Book`. Verwijst de specificatie naar een ander bestand of een URL? Bundel die bestanden in één OpenAPI-document en open die versie. De onderdelen die al in het document staan, kun je meteen bekijken.
