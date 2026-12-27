## Kolommen in een CSV-bestand afschermen

Open een UTF-8-bestand of plak cellen uit een spreadsheet. De eerste rij moet unieke kolomnamen bevatten. Controleer of het scheidingsteken de verwachte kolommen oplevert voordat je kiest wat je wilt verbergen. De verwerking blijft in dit browsertabblad.

- **Behouden** bewaart de kolom en haar waarden.
- **Verwijderen** verwijdert de hele kolom inclusief de kolomkop.
- **Maskeren** vervangt elke niet-lege waarde door `***`. Lege velden blijven leeg.
- **Vervangen door ID’s** geeft elke verschillende niet-lege waarde binnen de kolom een opeenvolgend ID. De vergelijking is exact en houdt rekening met hoofdletters en spaties.

## Een voorbeeld zonder klantnamen delen

Stel dat de eerste kolom `Mina`, `Leo` en `Mina` bevat voor drie bestellingen. Vervang die kolom door ID’s om `ID-1-1`, `ID-1-2` en `ID-1-1` te krijgen. Verwijder de e-mailkolom en behoud de bestelbedragen. De ontvanger kan de eerste en derde bestelling groeperen zonder de klantnaam te zien.

De ID’s worden per kolom afzonderlijk toegekend in volgorde van eerste voorkomen. Ze kunnen veranderen als je de rijen herschikt. Gebruik ze niet om klanten tussen verschillende exports te koppelen.

## Controleer het resultaat voordat je het deelt

Het vervangen van identificerende gegevens is pseudonimisering. Ongebruikelijke datums, locaties, vrije tekst of herhaalde patronen kunnen nog steeds identiteiten onthullen. Deze tool herkent persoonsgegevens niet automatisch. Controleer de kolomkoppen, alle behouden kolommen en het volledige geëxporteerde bestand. Gebruik de [tekstredacteur](../text-redactor/) voor gevoelige zinnen in notities.

Kopieer het resultaat als tabgescheiden tekst voor een spreadsheet of download een UTF-8 CSV-bestand. Bij export wordt een apostrof voor mogelijke formules geplaatst. Volledig lege bronregels worden overgeslagen. Gebruik de [CSV-editor](../csv-editor/) om afzonderlijke cellen te corrigeren.
