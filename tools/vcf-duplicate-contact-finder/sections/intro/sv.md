## Hitta kontaktdubbletter i en VCF-fil

Exportera adressboken som en vCard-fil från kontaktappen. Välj `.vcf`-filen med UTF-8-kodning ovan för att kontrollera den på din enhet. Om du vill jämföra två exporter kan du först [slå samman VCF-filerna](../vcf-merger/). Stäng av borttagningen av identiska kort där om du vill granska varje kopia.

Varje grupp visar ett telefonnummer eller en e-postadress som finns på minst två olika kontaktkort. Jämför namn, organisationer och kontaktuppgifter. Två versioner av en kontakt kan till exempel ha samma e-postadress men bara den ena ett mobilnummer. Utelämna det äldre kortet först när du har kontrollerat att det inte innehåller uppgifter du fortfarande behöver.

## Vilka uppgifter ger en träff?

- E-postadresser jämförs utan hänsyn till stora och små bokstäver. Punkter och tillägg med plustecken behålls.
- Telefonnummer måste ha minst sju siffror. Mellanslag, parenteser, punkter och bindestreck ignoreras. Till exempel matchar `+1 (202) 555-0142` och `+12025550142` varandra. Ett inledande plustecken räknas med. Landskoder läggs aldrig till automatiskt. Nummer med anknytning eller extra uppringningsinstruktioner hoppas över.
- Även övriga e-postadresser och telefonnummer på kortet kontrolleras. Enbart samma namn ger ingen träff.

En familj kan dela ett fast telefonnummer och flera kollegor kan använda samma inkorg. Behåll båda korten i sådana fall. Ett kort kan visas i flera grupper. Numret anger kortets plats i originalfilen. Om du utelämnar ett kort gäller det i alla grupper.

## Vad händer med de ursprungliga kontakterna?

Från början ingår alla kontakter. Filen du laddar ner innehåller alla kort du behåller i ursprunglig ordning, även kontakter utan träffar. Bilder och egna fält följer med respektive kort. Uppgifter från utelämnade kort förs inte över till andra kontakter. Spara en säkerhetskopia och kontrollera den nya filen före importen. Om originalen finns kvar i adressboken kan importen skapa nya dubbletter.

Använd [konverteraren för vCard och CSV](../vcard-csv-converter/) för att få en översikt över de viktigaste fälten i ett kalkylark.
