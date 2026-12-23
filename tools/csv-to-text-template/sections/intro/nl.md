## Tekst uit CSV-rijen genereren

Plak een spreadsheetbereik of open een UTF-8 CSV- of TSV-bestand. Zet de kolomnamen in de eerste rij. Schrijf je bericht en selecteer een kolom om de tijdelijke aanduiding bij de cursor in te voegen. Elke rij vult hetzelfde sjabloon eenmaal in de oorspronkelijke volgorde.

Begin bijvoorbeeld met deze tabel.

```csv
Name,Order
Mina,0042
Alex,0075
```

Met `Hallo {{Name}}, je bestelling {{Order}} staat klaar.` wordt het eerste bericht **Hallo Mina, je bestelling 0042 staat klaar.** Het volgende gebruikt Alex en 0075. Kies een lege regel tussen berichten of één regeleinde voor een productlijst. Kopieer de resultaten of download één TXT-bestand.

## Zo werken tijdelijke aanduidingen

Kolomnamen zijn hoofdlettergevoelig. Spaties rond een naam worden verwijderd; interne spaties zijn toegestaan, zoals in `{{First name}}`. Houd koppen uniek en zonder accolades of regeleinden. Lege cellen voegen niets in. Waarden blijven tekst: voorloopnullen blijven behouden en een waarde met een andere tijdelijke aanduiding wordt niet opnieuw uitgebreid.

Zet CSV-cellen met komma’s of regeleinden tussen aanhalingstekens. Lege regels tussen records worden overgeslagen. Controleer bij verkeerde kolommen het scheidingsteken of corrigeer gegevens in de [CSV-editor](/nl/tools/csv-editor/).

## Afdruk samenvoegen als platte tekst

Gebruik dit voor herinneringen, catalogusbeschrijvingen of referentielijsten. De verwerking blijft in de browser. De tool verstuurt geen berichten en voert geen sjablooncode uit. Controleer de uitvoer voordat je deze deelt. Voor een afzonderlijk opgemaakt document per rij gebruik je de [Word-sjablooninvuller](/nl/tools/word-template-filler/).
