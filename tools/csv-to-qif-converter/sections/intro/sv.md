## Konvertera ett kontoutdrag till QIF

Öppna en CSV- eller TSV-export för ett konto och en valuta. Om det finns en titel ovanför tabellen väljer du raden med kolumnnamnen. Matcha datum, betalningsmottagare och belopp. Om debet och kredit har separata kolumner matchar du uttag med pengar ut och insättningar med pengar in.

Jämför summorna med kontoutdraget. Ett köp ska vara negativt och en insättning positiv. Om banken anger kortköp med positiva belopp, vänd tecknen i den enda beloppskolumnen. För `1,234` väljer du decimaltecken uttryckligen och kontrollerar om förhandsvisningen visar heltalet 1234 eller decimaltalet 1.234.

## Välj in- och utdatum separat

I en CSV med dagen först betyder `03/04/2026` den 3 april. Välj månad först för QIF-utdata så blir datumet `D04/03/2026`. Välj samma datumordning i mottagarprogrammet. Kontrollera den första posten innan du importerar hela filen.

För en betalning på 48.25 anger `T-48.25` beloppet med tecken. Raderna `P`, `M` och `L` innehåller betalningsmottagare, minnesanteckning och kategori. Varje transaktion slutar med `^`. Radbrytningar i fält blir mellanslag. Ett kolon kan skilja kategori och underkategori åt, som i `Food:Groceries`.

## Vad kan jag importera?

Den nedladdade filen är en UTF-8-fil i Quicken Interchange Format för bankkonto, kreditkort eller kontanter. Välj motsvarande konto och valuta i ditt program. Stödet varierar mellan program och versioner. Kontrollera dubbletter innan du importerar samma datum två gånger.

Använd högst 50 000 datarader och 8 MiB. Varje rad motsvarar en transaktion. Investeringstransaktioner, överföringar mellan konton och uppdelade kategorier stöds inte av konverteraren. Rätta rader med [CSV-redigeraren](/sv/tools/csv-editor/). Om programmet behöver kontouppgifter och valutakod, prova [CSV till OFX](/sv/tools/csv-to-ofx-converter/). Granska en befintlig QIF-fil med [QIF till CSV](/sv/tools/qif-to-csv-converter/).
