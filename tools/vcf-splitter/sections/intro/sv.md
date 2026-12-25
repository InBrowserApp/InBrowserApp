## Dela en VCF-fil i enskilda kontakter

En telefon- eller e-postapp kan exportera en hel adressbok som en VCF-fil. Om en annan app bara importerar den första personen, dela exporten före importen. Välj filen, låt **Kontakter per fil** stå på 1 och välj **Dela VCF**. Ladda ner en numrerad fil för en viss kontakt eller packa upp ZIP-filen för att få alla.

## Skapa mindre grupper för import

Anpassa antalet kontakter per fil till målappens importgräns. Med **105 kontakter** och gruppstorleken **50** innehåller filerna kontakterna 1–50, 51–100 och 101–105 i ursprunglig ordning. Filnumren avser exportordningen, som kan skilja sig från ordningen i kontaktappen.

## Vad händer med foton och telefonnummer?

Verktyget behåller fullständiga vCard-poster, inklusive flera telefonnummer, inbäddade foton och anpassade fält. Upprepade kontakter bevaras. Använd [Slå ihop VCF](/sv/tools/vcf-merger/) för att ta bort identiska kopior eller kombinera filer igen. Använd [vCard till CSV-konverteraren](/sv/tools/vcard-csv-converter/) för att granska kontaktuppgifter i ett kalkylblad.

Filen måste innehålla fullständiga vCard i version 2.1, 3.0 eller 4.0. Varje kort börjar med `BEGIN:VCARD` och slutar med `END:VCARD`. Om exporten slutar mitt i ett kort, exportera adressboken igen. Bearbetningen sker i webbläsaren. Nedladdade filer innehåller personuppgifter, så dela bara de kort du vill skicka.
