## Omvandla kalkylbladsceller till en HTML-tabell

Kopiera ett område från Excel eller Google Sheets och klistra in det här. Du kan också öppna en UTF-8 CSV- eller TSV-fil. Kalkylbladsceller använder vanligtvis tabbar. Om förhandsvisningen delar ett värde fel, välj avgränsare manuellt. Komma, tabbar, semikolon och vertikalstreck stöds.

CSV-posten `001,"Tea, green",4` har exempelvis tre fält. Citattecknen bevarar kommat i det andra fältet. Inledande nollor i `001` behålls. Använd två dubbla citattecken för ett bokstavligt citattecken i ett citerat fält. Tomma rader hoppas över, men tomma celler räknas. Varje post måste ha lika många fält. Använd [CSV-redigeraren](/sv/tools/csv-editor/) för att rätta ett saknat fält.

## Gör rubrikerna meningsfulla

Använd första raden för kolumnnamn och första kolumnen för radrubriker när de identifierar resten av varje rad. Konverteraren lägger till `scope="col"` eller `scope="row"` i motsvarande `<th>`-celler. En kort `<caption>` kan identifiera tabellen för skärmläsaranvändare, exempelvis ”Kafépriser i euro”. Se [W3C:s guide till tabeller med två rubriker](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Kopiera koden eller spara en sida

**Kopiera HTML** kopierar endast tabellen till en webbplats eller ett CMS. **Ladda ner HTML** sparar en fullständig UTF-8-sida. Förhandsvisningen använder webbplatsens stilar. Den genererade tabellen saknar inbyggd formatering och kan därför ärva sidans CSS. Radbrytningar i citerade fält blir `<br>`, och text som `<b>` teckenkodas i stället för att tolkas som uppmärkning.

Konverteringen sker i webbläsaren. Indatagränsen är 64 KiB, 2 000 celler och 50 kolumner. För en GitHub-README kan du prova [Markdown-tabellredigeraren](/sv/tools/markdown-table-editor/).
