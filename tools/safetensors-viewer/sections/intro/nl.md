## Een Safetensors-modelbestand bekijken

Open of sleep een lokaal `.safetensors`-bestand om te zien welke tensoren het bevat. Je kunt een checkpoint, een LoRA-adapter of een deelbestand van een opgesplitst model bekijken. Gebruik het voorbeeldbestand om de viewer uit te proberen. Je browser leest het lengteveld en de JSON-header. Daardoor kun je een bestand van meerdere gigabytes bekijken zonder de modelgewichten in het geheugen te laden of te uploaden.

## Tensornamen, dimensies en gegevenstypen zoeken

Zoek naar de naam van een laag of parameter, zoals `encoder` of `weight`. Elke rij toont de opgegeven dimensies, het gegevenstype en het aantal bytes dat die tensor inneemt. Zo beschrijft `[768, 768]` een matrix, staat `F16` voor een 16-bits drijvendekommaformaat en staat `BF16` voor bfloat16. Met deze gegevens vergelijk je lagen of controleer je of een checkpoint de verwachte tensornamen en dimensies bevat.

## Metadata van checkpoints en LoRA-adapters lezen

In de header van een Safetensors-bestand kunnen aangepaste tekstvelden staan. Afhankelijk van de exporttool kunnen die velden de trainingsinstellingen, de gebruikte bibliotheek of het formaat van de gewichten vastleggen. Kopieer de metadata als JSON om die bij je notities te bewaren. Open elk deelbestand afzonderlijk om de bijbehorende tensoren en velden te bekijken.
