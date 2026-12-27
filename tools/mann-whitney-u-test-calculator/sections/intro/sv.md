## När Mann–Whitneys U-test används

Mann–Whitneys U-test, även kallat Wilcoxons rangsummetest, jämför två oberoende stickprov utifrån observationernas ordning. Jämför till exempel nöjdhetsbetyg från två kundgrupper. Ange varje svar en gång, även upprepade betyg. Använd samma skala för båda grupperna.

Nollhypotesen är att båda grupperna kommer från samma fördelning. Testet är känsligt för en tendens till högre värden i en grupp. Att tolka en skillnad som en förskjutning av medianerna kräver liknande fördelningsformer och spridningar. Ett högt p-värde visar inte att grupperna är likvärdiga.

## Tolka U och effektstorleken

Prova A = `5 7 8 9 10` och B = `1 2 3 4 6`. Av de 25 paren med en observation från varje grupp är A högre i 24. Kalkylatorn ger **U(A) = 24**, **U(B) = 1**, ett tvåsidigt p-värde på cirka **0.01587** och en rangbiserial korrelation på **0.92**.

Varje fall med lika värden ger en halv poäng till varje grupp. Vissa tabeller anger bara det mindre U-värdet. Här visar tecknet på `2 × U(A) / (nA × nB) − 1` effektens riktning. Positiva värden innebär högre poäng i A. Välj en ensidig hypotes innan du granskar resultaten.

## Så beräknas p-värden

Med högst 40 observationer totalt samlar kalkylatorn rangordningarna, tilldelar medelrang vid lika värden och räknar alla möjliga gruppindelningar med de ursprungliga gruppstorlekarna. Det tvåsidiga p-värdet är dubbla den mindre inklusiva svanssannolikheten, begränsat till 1. Andra program kan hantera lika värden annorlunda.

För större stickprov används en normalapproximation med korrektion för lika värden och kontinuitetskorrektion på 0,5. Var försiktig om en grupp är liten eller många observationer delar rang. Om alla observationer är lika varierar inte rangordningarna.

För jämförelse av oberoende medelvärden, se [t-test för två stickprov](../two-sample-t-test-calculator/). Vid upprepade mätningar på samma personer kan du överväga ett [parat t-test](../paired-t-test-calculator/) om differenserna är ungefär normalfördelade, eller Wilcoxons teckenrangtest om differenserna är symmetriska.
