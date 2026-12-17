## Lag et boksplott fra en tallrekke

Lim inn en kolonne fra et regneark eller skill tallene med mellomrom, semikolon eller linjeskift. Bruk desimalkomma på den norske siden og utelat tusenskilletegn. Diagrammet oppdateres mens du skriver. Last ned en SVG-fil for å kunne forstørre diagrammet uten at det blir uskarpt, eller kopier nøkkeltallene til en rapport.

Prøv tallene `1 2 3 4 5 6 7 8 20`. Minste verdi er 1, nedre kvartil er 3, medianen er 5, øvre kvartil er 7 og største verdi er 20. Disse fem tallene oppsummerer fordelingen.

## Slik leser du boksen, utstikkerne og uteliggerne

Boksen går fra Q1 til Q3 og viser den midterste halvparten av de sorterte dataene. Bredden er kvartilbredden `IQR = Q3 − Q1`. Medianen deler de sorterte verdiene i to halvdeler. Hvis kvartilene er like, vises boksen som en strek.

Utstikkerne ender ved den minste og største observasjonen innenfor grensene `Q1 − 1.5 × IQR` og `Q3 + 1.5 × IQR`. Verdier på grensene regnes med. I eksemplet er kvartilbredden 4. Med faktoren 1,5 blir grensene −3 og 13. Utstikkerne ender ved 1 og 8. Verdien 20 er en uteligger og samtidig den største verdien i datasettet.

Uteliggere med samme verdi vises som én sirkel, men telles hver for seg. En uteligger kan være en gyldig observasjon. Sjekk kilden før du fjerner den.

## Hvorfor kan kvartilene variere?

Verktøyet sorterer tallene og bruker lineær interpolasjon ved posisjonen `(n − 1) × p`. Første posisjon er 0, og `p` er 0,25, 0,5 eller 0,75. For `1 2 3 4` er Q1 lik 1,75. Dette tilsvarer metoden i Excel-funksjonen QUARTILE.INC. Beregner du i stedet medianen i hver halvdel, kan du få andre kvartiler, særlig i små utvalg.
