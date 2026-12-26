## Så öppnar du en QIF-fil i Excel

Välj en Quicken Interchange Format-fil eller prova exemplet. Kontrollera datum, betalningsmottagare och belopp och ladda sedan ner CSV-filen. Konverteringen sker i webbläsaren och kräver ingen bankinloggning.

Importera i Excel via **Data → Från text/CSV**. Välj UTF-8 och komma som avgränsare. Importera datum som text om ordningen är oklar: `03/04/2025` kan betyda 4 mars eller 3 april. Använd källkontots decimal- och tusentalsavgränsare för belopp. Kalkylprogrammet kan ändra värden om CSV-filen öppnas direkt.

## Vad händer med uppdelade transaktioner?

En QIF-post avslutas med `^`. Raden D innehåller datum, P betalningsmottagare och T totalbelopp. Ett köp på **−45,00**, uppdelat i livsmedel för −30,00 och hushållsvaror för −15,00, ger en CSV-rad med −45,00 i beloppskolumnen. Cellen med delningsuppgifter behåller kategori, anteckning och belopp tillsammans. En summering räknar köpet en gång.

## Konton och begränsningar

Använd exporter från bank-, kontant-, kreditkorts-, tillgångs- eller skuldkonton. Kontonamn läses när de finns och listor som kategorier hoppas över. Exportera investeringar separat. Tabellen är inte en säkerhetskopia av alla Quicken-inställningar; behåll originalfilen.

Filen får innehålla högst 50 000 transaktioner och vara högst 8 MiB. UTF-8 stöds med eller utan byteordningsmärke (BOM); UTF-16 kräver BOM. Om UTF-8-avkodning misslyckas, kontrollera förhandsvisningen i Windows-1252 noga. Text som liknar en kalkylbladsformel kan få en inledande apostrof. För andra kontoutdrag, använd [OFX eller QFX till Excel](../ofx-to-excel/). Justera kolumner i [CSV-redigeraren](../csv-editor/) före import.
