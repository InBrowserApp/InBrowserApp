## Så öppnar du en faktura i XRechnung- eller ZUGFeRD-format

Välj filen du fick eller dra och släpp den här. Visaren läser de strukturerade uppgifterna och visar fakturanummer, fakturadatum, förfallodatum, säljare, köpare, fakturarader, momssatser, totalbelopp och betalningsvillkor när uppgifterna finns i filen. Välj **Öppna ett exempel** för att prova utan en egen fil. Fakturan stannar på din enhet och du behöver inget konto.

## Vad är skillnaden mellan XRechnung och ZUGFeRD?

XRechnung är ett tyskt e-fakturaformat. XML-filen kan följa antingen UBL-syntax eller UN/CEFACT Cross Industry Invoice (CII). En PDF i ZUGFeRD- eller Factur-X-format kombinerar en läsbar fakturasida med inbäddade fakturauppgifter i XML-format. Visaren läser de inbäddade uppgifterna. Om du fick XML-filen separat kan du öppna den direkt. För vanliga PDF-filer kan du använda [PDF-visaren](../pdf-viewer/).

## Så läser du fakturans totalbelopp

Momsspecifikationen visar beskattningsunderlag, momssats och momsbelopp för varje momskategori som anges i fakturan. I totalbeloppet ingår moms. Beloppet att betala är det som återstår enligt fakturafilen. Det kan skilja sig från totalbeloppet inklusive moms om en del av fakturan redan är betald. Visaren återger beloppen från fakturan utan att kontrollera överensstämmelse med EN 16931 eller verifiera elektroniska signaturer.
