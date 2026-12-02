## Zo corrigeer je ondertitels die steeds verder uit de pas lopen

1. Kies een SRT-bestand of een zelfstandig WebVTT-bestand. De tool vult twee ondertiteltijden in, één aan het begin en één aan het einde van het bestand. Je kunt ze aanpassen om twee regels te gebruiken die je herkent.
2. Zoek voor elk synchronisatiepunt dezelfde regel in de video. Vul bij **Juiste tijd in de video** in wanneer die moet beginnen. Kies twee momenten die ver uit elkaar liggen in dezelfde montage.
3. Vergelijk de tijden in het voorbeeld en download het gecorrigeerde ondertitelbestand in het oorspronkelijke formaat. Je bestand blijft op je apparaat.

## Voorbeeld van een geleidelijke tijdcorrectie

Stel dat de ondertitel bij 00:00:10.000 in de video moet beginnen bij 00:00:11.000, en die bij 00:01:50.000 moet beginnen bij 00:01:53.000. Voer deze tijden in als de twee paren. Een ondertitel bij 00:01:00.000 verschuift dan naar 00:01:02.000. Voor begin- en eindtijden geldt dezelfde correctie. Wijkt elke regel evenveel af, gebruik dan bij beide synchronisatiepunten hetzelfde tijdsverschil.

## Wat het gecorrigeerde bestand behoudt

Het uitvoerbestand behoudt de oorspronkelijke ondertiteltekst. WebVTT-instellingen per ondertitelblok, stijlen en regio’s worden overgenomen. Tijdstempels in de tekst verschuiven mee met het bijbehorende blok. Weergavetijd vóór 00:00 wordt weggeknipt. Met twee synchronisatiepunten corrigeer je een gelijkmatig veranderende afwijking binnen dezelfde montage. Gebruik de **Ondertitelconverter** als je eerst een ander ondertitelformaat of een andere codering moet openen. De tool leest bestanden in UTF-8 of in UTF-16 met een bytevolgordemarkering (BOM) en slaat het resultaat op in UTF-8.
