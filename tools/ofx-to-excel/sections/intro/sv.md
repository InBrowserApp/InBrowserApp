## Så konverterar du OFX eller QFX till Excel

Ladda ned ett utdrag i OFX- eller Quicken QFX-format från din bank eller kortutgivare och öppna det här. I förhandsgranskningen kan du kontrollera datum, beskrivningar, positiva och negativa belopp och valutor. Välj **Ladda ned Excel** för en .xlsx-arbetsbok med filter eller **Ladda ned CSV** för en UTF-8-textfil som du kan importera i ett bokföringsprogram.

Verktyget läser OFX 1.x och 2.x, inklusive QFX-filer som använder samma utdragsformat. Bokförda bank- och korttransaktioner behåller sin ursprungliga ordning. Om en fil innehåller utdrag från flera konton hjälper kolumnerna för konto, bank och bankkontor dig att hålla isär transaktionerna.

## Vad kalkylbladet innehåller

Varje transaktion får en egen rad. Exporten innehåller bokföringsdatum, beskrivning, belopp, valuta, konto-ID, bankens och bankkontorets ID, kontotyp, transaktionstyp, anteckning och transaktions-ID när uppgifterna finns tillgängliga. Beloppen exporteras med ursprungligt tecken och i den angivna valutan. Saldot i utdraget ingår inte i transaktionstabellen, som heller inte beräknar ett löpande saldo.

I Excel-arbetsboken kan du filtrera från rubrikraden, sortera efter datum och summera beloppen. Om du importerar CSV-filen i Excel behåller du inledande nollor genom att importera konto- och transaktions-ID som text. Kontrollera rader där datum eller belopp saknas mot originalutdraget före avstämningen.

## Dina utdrag stannar i webbläsaren

Verktyget läser filen i webbläsaren utan att ansluta till banken eller skicka utdraget. Använd exempelutdraget om du vill se hur exportfilen ser ut. Använd verktygen för att konvertera CSV till OFX eller Excel till OFX om du behöver konvertera åt andra hållet.
