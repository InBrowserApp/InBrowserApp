## Öppna ett MT940-kontoutdrag i Excel

Välj ett SWIFT MT940-kontoutdrag som ren text, ofta sparat som `.sta`, `.mt940` eller `.txt`. Granska förhandsvisningen och ladda ner CSV-filen. Konverteringen sker i webbläsaren. Använd UTF-8 när det finns. Om verktyget upptäcker en annan kodning försöker det med Windows-1252. Jämför namn och accenter med originalet.

Importera CSV-filen i Excel som UTF-8 med komma som avgränsare. Ange konton, datum och referenser som **Text** för att behålla inledande nollor. Belopp använder decimalpunkt. Filtrera på konto och valuta innan du summerar.

## Så läser du transaktionerna

Varje `:61:`-post ger en rad. Ur kontohavarens perspektiv blir en debitering `D12,50` **-12.50** och en kreditering `C25,00` **25.00**. En återförd debitering (`RD`) är positiv och en återförd kreditering (`RC`) negativ. Ingående och utgående saldo ingår inte.

- `:25:` identifierar kontot. Ingående saldo anger kontoutdragets valuta.
- Valutadagen behåller formatet **YYMMDD**. Det valfria bokföringsdatumet behåller **MMDD**. Filen anger inte århundrade.
- CSV-filen behåller transaktionskod, referenser och eventuella `:86:`-uppgifter. Bankspecifika koder i dessa uppgifter förblir text. En inledande apostrof kan skydda text som liknar en kalkylbladsformel.

## Vilka filer stöds?

Använd fullständiga kontoutdrag med ingående saldo `:60F:` eller `:60M:` och utgående saldo `:62F:` eller `:62M:`. Gränsen är 8 MiB och 50 000 transaktioner. Konverteraren stämmer inte av saldon och behandlar inte MT942-rapporter under dagen. Behåll originalutdraget för kontroll.

För ISO 20022 XML-kontoutdrag, använd [CAMT.053 till CSV](/sv/tools/camt-to-csv-converter/). För att skapa en arbetsbok, använd [CSV till XLSX](/sv/tools/csv-to-xlsx-converter/).
