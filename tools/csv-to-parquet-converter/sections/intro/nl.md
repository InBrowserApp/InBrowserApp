## CSV naar Parquet converteren

Sleep een UTF-8-CSV-bestand hierheen of kies **CSV-bestand kiezen**. De converter detecteert veelvoorkomende scheidingstekens, waaronder komma's, puntkomma's, tabs en verticale streepjes. Corrigeer de detectie zo nodig via het menu voor scheidingstekens. Laat de koprijoptie aanstaan om de eerste rij als kolomnamen te gebruiken, of schakel deze uit als de eerste rij gegevens bevat. Met het voorbeeldbestand kun je de conversie uitproberen zonder eigen gegevens te openen.

Controleer de kolomtypen en voorbeeldwaarden en kies **Parquet downloaden**. Je downloadt een Apache Parquet-bestand met Snappy-compressie. Je kunt het bevragen met DuckDB of in Python lezen met pandas en PyArrow. Parquet slaat gegevens per kolom op, zodat analyse-engines alleen de kolommen hoeven te lezen die een query nodig heeft.

## Kolomtypen en voorloopnullen

CSV slaat waarden op als tekst. De converter controleert alle gegevensrijen en stelt voor elke kolom een Parquet-type voor: tekst, een 64-bits geheel getal met teken, een getal met dubbele precisie, een booleaanse waarde (`true` of `false`) of een ISO-kalenderdatum (`YYYY-MM-DD`). Lege velden en ontbrekende cellen worden null. Je kunt een kolom wijzigen naar Tekst of een ander beschikbaar type kiezen dat bij de waarden past.

Cijferreeksen met voorloopnullen krijgen standaard het type Tekst. Behoud dat type voor postcodes, productcodes en klantidentificaties, zodat een waarde als `00123` gelijk blijft aan `00123`. Als geheel getal wordt deze opgeslagen als `123`. Getallen met dubbele precisie kunnen decimale waarden afronden. Bewaar exacte decimale tekenreeksen daarom als tekst wanneer de oorspronkelijke schrijfwijze belangrijk is.

## Lokale verwerking en Parquet terug converteren naar CSV

Het bestand wordt in een achtergrondworker in je browser gelezen en geconverteerd. Er wordt niets geüpload. De maximale bestandsgrootte hangt af van het beschikbare browsergeheugen. Gebruik de gekoppelde Parquet-viewer om het schema van het resultaat te controleren, door rijen te bladeren of het volledige Parquet-bestand als CSV te exporteren.
