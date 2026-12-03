## Twee CSV-bestanden koppelen op een kolom

Open beide CSV-bestanden en kies in elk bestand de koppelkolom. De kolomkoppen mogen verschillen, bijvoorbeeld `SKU` in een prijslijst en `Product code` in een voorraadbestand. Zet de kolomkoppen op de eerste niet-lege rij van beide bestanden. Kies **Bestanden koppelen** om de gegevens te combineren.

Waarden uit de gekozen kolommen moeten exact overeenkomen. Zo zijn `0012` en `12` verschillende sleutels. Lege sleutels worden niet gekoppeld. Probeer het voorbeeld met prijzen en voorraad. Daarin zie je een product dat ook in het voorraadbestand staat, een product zonder voorraadrij en voorraad van een product dat niet in de prijslijst staat.

## Gekoppelde en ontbrekende rijen bekijken

De weergave **Gekoppeld** toont de gecombineerde rijen. **Alleen in het eerste bestand** en **Alleen in het tweede bestand** tonen de rijen zonder overeenkomst in het andere bestand. **Alle rijen** toont gekoppelde en niet-gekoppelde rijen. De download bevat elke rij van de huidige weergave, ook als je in de voorvertoning alleen de eerste rijen ziet.

Het rapport voegt de koppelkolommen samen tot één sleutelkolom en vermeldt de koppelstatus. Het neemt de overige kolommen uit beide bestanden over en geeft dubbele kolomkoppen verschillende namen. Komt een sleutel meer dan eens voor, dan krijgt elk overeenkomend paar een eigen rij. Eén prijsrij en twee voorraadrijen met dezelfde artikelcode leveren bijvoorbeeld twee gekoppelde rijen op.

## Het CSV-bestand in een spreadsheet openen

Je downloadt een CSV-bestand in UTF-8 dat je kunt importeren in Excel, Google Spreadsheets of LibreOffice. Importeer kolommen met identificatiecodes als tekst als je voorloopnullen wilt behouden. Beide bestanden worden in je browser verwerkt.
