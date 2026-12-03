## Jämför nätverksaktivitet före och efter en release

Jämför två exporter i formatet HTTP Archive (HAR) för att se vad som ändras när du laddar samma sida eller utför samma åtgärd. Hitta extra nätverksbegäranden efter en driftsättning, identifiera långsammare API-anrop eller kontrollera om en ny resurs har ökat mängden överförda data. Båda inspelningarna läses i webbläsaren.

## Spela in två HAR-filer

1. Öppna webbläsarens utvecklarverktyg och gå till panelen **Nätverk**. Rensa listan med begäranden och ladda om sidan eller upprepa åtgärden du vill mäta.
2. Exportera nätverksloggen som en HAR-fil. Välj **Export HAR (sanitized)** i Chrome för att exportera den rensade loggen.
3. Upprepa inspelningen efter ändringen med samma cacheinställningar och nätverksbegränsning. Läs in originalinspelningen under **Före** och den andra under **Efter**.

## Tolka jämförelsen

Begäranden matchas utifrån HTTP-metod och fullständig URL, inklusive frågesträngen. Om samma begäran förekommer flera gånger paras den första förekomsten ihop med den första i den andra inspelningen, den andra med den andra och så vidare. Om en resurs får ett nytt filnamn eller en ny frågesträng visas den nya begäran som tillagd och den tidigare som borttagen.

Varje rad visar varaktigheten, svarets överförda storlek och HTTP-status före och efter ändringen. Om varaktigheten ökar från 120 ms till 340 ms visas +220 ms. Sortera efter **Störst ökning i varaktighet** för att se vilka begäranden som har ökat mest i varaktighet. **Störst ökning i överförd storlek** visar vilka svar som har vuxit mest. Om den överförda storleken har registrerats används det värdet. Annars summeras de registrerade storlekarna på svarets HTTP-huvuden och meddelandekropp. Ett streck betyder att värdet saknas eller att begäran inte finns i inspelningen.

Begäranden kan överlappa varandra i tid. Jämför inspelningar från samma arbetsflöde och upprepa mätningen om cache, nätverksförhållanden eller bakgrundstrafik kan förklara en skillnad.
