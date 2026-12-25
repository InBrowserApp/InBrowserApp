## Links uit een PDF halen

Kies een PDF om webadressen achter klikbare tekst en afbeeldingen te bekijken. Zoek op een domein of deel van een pad om de lijst te beperken. Kopieer één URL, alle treffers met één adres per regel of download URL’s en paginanummers als CSV. Kopiëren en exporteren bevatten ook treffers buiten de zichtbare rijen.

Een rapport kan bijvoorbeeld de woorden ‘Lees het onderzoek’ op pagina 2 en 7 linken aan `https://example.org/study`. De extractor toont het adres één keer met beide paginanummers. Pagina’s worden vanaf 1 in bestandsvolgorde geteld, inclusief omslag. Gedrukte paginanummers kunnen afwijken.

## Welke links verschijnen?

De tool leest HTTP- en HTTPS-bestemmingen uit PDF-linkannotaties. De PDF-lezer kan adressen normaliseren, bijvoorbeeld door een afsluitende schuine streep aan een domein toe te voegen. Verschillende queryreeksen en fragmenten zoals `#results` blijven apart. Interne paginasprongen, bladwijzers, e-maillinks en telefoonnummers zijn uitgesloten.

Sommige viewers maken gedrukte adressen automatisch klikbaar. Bevat de PDF alleen tekst, gebruik dan [PDF-tekstextractor](../pdf-text-extractor/) en daarna [URL’s uit tekst halen](../url-extractor/). Een scan zonder tekstlaag heeft mogelijk eerst [PDF-OCR](../pdf-ocr/) nodig.

## Controleer bestemmingen vóór het delen

Vergelijk adressen met zichtbare labels voordat je een brochure publiceert of rapport verstuurt. De PDF blijft in je browser. De tool toont links als tekst zonder ze te openen of te controleren of ze werken. Controleer onbekende domeinen en verwijder privétoegangstokens uit gedeelde lijsten.
