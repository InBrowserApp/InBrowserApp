## Så hämtar du uppgifter från en OFD-faktura

Välj eller släpp en kinesisk momsfaktura i `.ofd`-format. Webbläsaren läser strukturerade data i filen och visar fakturauppgifterna. Välj **Kopiera uppgifterna** för att klistra in fältnamnen och värdena i en annan app. Välj **Ladda ner JSON** för att spara en fil till ett skript eller ett annat system. Fakturan stannar på din enhet.

## Vilka fakturafält är tillgängliga?

Resultatet kan innehålla fakturanummer, fakturakod, fakturadatum, namn och skatteregistreringsnummer för köpare och säljare, belopp exklusive moms, momsbelopp och totalbelopp inklusive moms. Du ser de fält som finns i fakturan. Värdena sparas som text i JSON-filen så att inledande nollor i fakturanummer och alla decimaler i belopp behålls.

## Vilka OFD-fakturor kan jag använda?

Använd en kinesisk momsfaktura i original med inbäddade fakturauppgifter i XML eller strukturerade taggar som pekar på fakturatexten. Verktyget kan inte läsa ut uppgifter ur filer som bara består av bilder eller OFD-dokument som saknar dessa fält. Vissa helt digitala fakturor levereras som separata XML-filer. Verktyget öppnar OFD-filer och hämtar övergripande fakturauppgifter. Elektroniska signaturer och enskilda fakturarader ingår inte i uttaget.

Öppna fakturan i [OFD-visaren](../ofd-viewer/) för att läsa den som den ser ut på sidan, eller [konvertera OFD till PDF](../ofd-to-pdf-converter/) för att dela en kopia med fast layout.
