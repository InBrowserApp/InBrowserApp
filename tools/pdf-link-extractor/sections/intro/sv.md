## Extrahera länkar ur en PDF

Välj en PDF för att se webbadresser bakom klickbar text och bilder. Sök efter en domän eller del av en sökväg för att begränsa listan. Kopiera en URL, alla träffar med en adress per rad eller ladda ner URL:er och sidnummer som CSV. Kopiering och export omfattar även träffar utanför de synliga raderna.

En rapport kan exempelvis länka orden ”Läs studien” på sida 2 och 7 till `https://example.org/study`. Verktyget listar adressen en gång med båda sidnumren. Sidor räknas från 1 i filordning, inklusive omslaget. Tryckta sidnummer kan skilja sig.

## Vilka länkar visas?

Verktyget läser HTTP- och HTTPS-mål från PDF-länkannoteringar. PDF-läsaren kan normalisera adresser, till exempel genom att lägga till ett avslutande snedstreck efter en domän. Olika frågesträngar och fragment som `#results` förblir separata. Interna sidhopp, bokmärken, e-postlänkar och telefonnummer ingår inte.

Vissa visningsprogram gör tryckta adresser klickbara automatiskt. Om PDF-filen bara innehåller text, använd [PDF-textextraheraren](../pdf-text-extractor/) och därefter [Extrahera URL:er ur text](../url-extractor/). En skanning utan textlager kan först behöva [PDF-OCR](../pdf-ocr/).

## Granska målen före delning

Jämför adresserna med synliga etiketter innan du publicerar en broschyr eller skickar en rapport. PDF-filen stannar i webbläsaren. Verktyget visar länkar som text utan att öppna dem eller kontrollera om de fungerar. Granska okända domäner och ta bort privata åtkomsttoken ur listor du delar.
