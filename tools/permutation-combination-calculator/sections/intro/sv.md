## När spelar ordningen roll?

Ange antalet olika objekt **n** och hur många du vill välja **r**. Båda antalen uppdateras medan du skriver. Fråga dig om resultatet ändras när två valda objekt byter plats.

- **Kombinationer (nCr).** Välj 3 av 10 personer till ett lag. Samma tre personer bildar ett lag oavsett ordning. Det finns **120** möjliga lag.
- **Permutationer (nPr).** Dela ut guld, silver och brons till 3 av samma 10 personer. Om guld och silver byter plats ändras resultatet. Det finns **720** möjliga pallplaceringar.

Utan återläggning finns 10 val för första platsen, 9 för den andra och 8 för den tredje. Det ger `10 × 9 × 8 = 720`. Varje lag förekommer i `3! = 6` ordningar, så division med 6 ger 120. Allmänt gäller `nPr = n! / (n − r)!` och `nCr = nPr / r!`. Utropstecknet anger fakultet, där `0! = 1`.

## Vad händer om ett objekt kan väljas flera gånger?

Aktivera **Tillåt återläggning** för att använda objekt igen. En tresiffrig kod med siffrorna 0 till 9 har `10³ = 1000` möjligheter, inklusive 000. För ordnade val är formeln `n^r`. För oordnade val, som tre glasskulor från tio smaker, använder du `C(n + r − 1, r)`. Det ger `C(12, 3) = 220` smakkombinationer.

Att välja noll objekt ger en möjlighet: det tomma urvalet. Alla resultat är exakta heltal. Kopiera ett antal för att behålla alla siffror. För sannolikheten för ett visst antal lyckade utfall i oberoende försök använder du binomialalternativet i [kalkylatorn för sannolikhetsfördelningar](/sv/tools/probability-distribution-calculator/).
