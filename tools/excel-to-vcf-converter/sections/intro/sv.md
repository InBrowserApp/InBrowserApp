## Gör om en Excel-lista till telefonkontakter

Öppna en XLSX- eller XLS-arbetsbok och välj ett kalkylblad. Använd en rad per person. Konverteraren läser rader med innehåll på det valda synliga bladet, även filtrerade eller dolda rader. Ta bort rader som du vill utesluta innan du öppnar filen. Bearbetningen sker i webbläsaren.

Om första raden innehåller etiketter låter du rubrikalternativet vara på. Kontrollera de föreslagna kolumnerna och koppla egna rubriker. Kolumnbokstäverna skiljer upprepade etiketter åt. För en lista utan rubriker stänger du av alternativet så att den första kontakten tas med.

## Kontrollera namn och telefonnummer

Koppla till exempel kolumnen `Client` till fullständigt namn och `Mobile` till telefonnummer. En rad med `Alex Rivera` och `+1 202 555 0142` blir en kontakt. Om fullständigt namn är tomt använder konverteraren för- och efternamn tillsammans, och annars företag, telefon eller e-post i den ordningen. Rader utan identifierare räknas som överhoppade.

Spara telefonnummer som text för att behålla landskoder och inledande nollor. Konverteraren kan behålla nollor från ett sparat visningsformat men kan inte återställa siffror som Excel redan har tagit bort eller avrundat. Beräkna om formler och spara arbetsboken före konverteringen.

## Importera VCF-filen

Ladda ned en UTF-8 vCard 3.0-fil för det valda bladet. Öppna VCF-filen i din kontaktapp eller välj den under ”Importera” i Google Kontakter. Konverteraren exporterar ett telefonnummer och en e-postadress per kontakt. Om du importerar samma lista två gånger kan dubbletter skapas.

För en CSV-lista använder du [vCard- och CSV-konverteraren](../vcard-csv-converter/). För att dela upp korten i separata filer använder du [VCF-delaren](../vcf-splitter/).
