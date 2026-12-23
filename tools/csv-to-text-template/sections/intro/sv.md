## Generera text från CSV-rader

Klistra in ett kalkylbladsområde eller öppna en UTF-8-kodad CSV- eller TSV-fil. Ta med kolumnnamnen på första raden. Skriv meddelandet och välj en kolumn för att infoga dess platshållare vid markören. Varje rad fyller samma mall en gång i ursprunglig ordning.

Börja till exempel med denna tabell.

```csv
Name,Order
Mina,0042
Alex,0075
```

Med `Hej {{Name}}, din beställning {{Order}} är klar.` blir första meddelandet **Hej Mina, din beställning 0042 är klar.** Nästa använder Alex och 0075. Välj en tom rad mellan meddelanden eller en enkel radbrytning för en produktlista. Kopiera resultaten eller ladda ner en TXT-fil.

## Så fungerar platshållare

Kolumnnamn skiljer mellan stora och små bokstäver. Mellanslag runt namnet tas bort; interna mellanslag är tillåtna, som i `{{First name}}`. Rubriker ska vara unika och utan klamrar eller radbrytningar. Tomma celler infogar inget. Värden förblir text, så inledande nollor bevaras och ett värde med en annan platshållare utökas inte igen.

Sätt citattecken runt CSV-celler med kommatecken eller radbrytningar. Tomma rader mellan poster hoppas över. Om kolumnerna ser fel ut, kontrollera avgränsaren eller rätta data i [CSV-redigeraren](/sv/tools/csv-editor/).

## Dokumentkoppling som ren text

Använd detta för påminnelser, katalogbeskrivningar eller referenslistor. Bearbetningen sker i webbläsaren. Verktyget skickar inte meddelanden och kör inte mallkod. Granska utdata innan du delar dem. För ett separat formaterat dokument per rad, använd [Word-mallifyllaren](/sv/tools/word-template-filler/).
