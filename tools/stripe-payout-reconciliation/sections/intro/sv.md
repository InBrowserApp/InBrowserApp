## Jämför Stripe-utbetalningar med bankinsättningar

Öppna **Payout reconciliation** i Stripe och ladda ned CSV-filen **Itemized** för automatiska utbetalningar. Ta med utbetalningens ID och datum, saldotransaktionens ID, rapporteringskategori, valuta, bruttobelopp, avgift och nettobelopp. Ta även med utbetalningens referenskod eller spårnings-ID om det finns. Exportera kontoutdraget för samma bankkonto och en period som omfattar utbetalningarna.

Öppna båda CSV-filerna och koppla vid behov kolumnerna för datum, belopp och valuta i kontoutdraget. Välj kontots valuta om filen saknar en valutakolumn. Belopp ska anges i valutaenheter, exempelvis `1234.56` USD. Beloppet i kontoutdraget ska vara positivt för mottagna pengar. Du kan även koppla en kolumn med bankens referens eller beskrivning för att lättare matcha utbetalningar. Båda filerna stannar i din webbläsare.

Lägg till kolumnnamn på första raden i bankens CSV-fil. Använd punkt som decimaltecken för belopp i Stripe-exporten.

## Kontrollera matchningar, avgifter och återbetalningar per utbetalning

Verktyget grupperar Stripe-rader efter utbetalnings-ID, summerar nettobeloppet och visar avgifter och återbetalningar i den valutan. Det söker först efter ett unikt utbetalnings-ID, en unik referenskod eller ett unikt spårnings-ID. Om referensen matchar men beloppet eller valutan skiljer sig ligger raden kvar i rapporten för granskning. Om referens saknas föreslår verktyget en unik bankinsättning med samma belopp och valuta inom tre dagar från Stripes utbetalningsdatum.

Om flera insättningar eller utbetalningar kan matcha, kontrollera kontoutdraget innan du väljer. Stripes utbetalningsdatum är ett rapporteringsdatum. Banken kan bokföra insättningen en annan dag. Om kontoutdraget innehåller andra insättningar kan de visas som omatchade bankinsättningar.

## Exportera avvikelser för uppföljning

Välj **Exportera avvikelser** för att spara föreslagna matchningar, skillnader i belopp eller valuta och omatchade rader i en CSV-fil. Använd utbetalnings-ID och radnumret i kontoutdraget för att hitta varje post i de ursprungliga filerna. Läs [Stripes rapport för avstämning av utbetalningar](https://docs.stripe.com/reports/payout-reconciliation) för information om exportfält och tidpunkter för automatiska utbetalningar.

Skillnaden är bankinsättningen minus nettobeloppet från Stripe och beräknas bara när båda beloppen har samma valuta.
