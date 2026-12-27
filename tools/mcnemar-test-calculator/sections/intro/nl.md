## Wanneer gebruik je de McNemar-toets?

Gebruik deze toets wanneer elke persoon of elk object twee ja/nee-uitkomsten heeft, bijvoorbeeld antwoorden op dezelfde vraag voor en na een workshop. De paren moeten onderling onafhankelijk zijn. Neem alleen volledige paren mee. Afzonderlijke totalen voor de twee momenten laten niet zien hoeveel mensen hun antwoord veranderden.

Je kunt ook twee classificatiemodellen op dezelfde testset vergelijken. Gebruik het eerste model voor de rijen en het tweede voor de kolommen. Tel een juiste voorspelling als ja en een fout als nee. Een aparte [confusiematrix](../confusion-matrix-calculator/) per model laat niet zien of ze dezelfde gevallen verkeerd hadden.

## Een gepaarde tabel invoeren

Plak deze twee rijen in een cel of laad het voorbeeld. De eerste rij bevat mensen die vooraf ja antwoordden. De eerste kolom bevat mensen die achteraf ja antwoordden.

```text
18  2
12  18
```

Van de 50 mensen zeiden er 18 beide keren ja en 18 beide keren nee. Twee veranderden van ja naar nee en 12 van nee naar ja. Het aandeel ja steeg van 40% naar 60%, een toename van 20 procentpunten.

## Hoe de exacte p-waarde wordt berekend

Laat `b` het aantal veranderingen van ja naar nee zijn en `c` het aantal van nee naar ja. Onder de nulhypothese van gelijke marginale proporties zijn beide richtingen even waarschijnlijk bij paren die veranderden. Met `X ~ Binomial(b + c, 0.5)` is de tweezijdige p-waarde `min(1, 2 × P(X ≤ min(b, c)))`.

Hier veranderden 14 paren en is het kleinste aantal 2, wat `p ≈ 0.01294` geeft. Dit is bewijs tegen gelijke proporties. Het bewijst niet dat de workshop de verandering veroorzaakte. Als niemand verandert, toont de calculator de percentages en blijft de p-waarde leeg.

De exacte toets werkt ook bij weinig discordante paren. Software met een chikwadraatbenadering, met of zonder continuïteitscorrectie, kan een andere uitkomst geven. Gebruik voor twee onafhankelijke groepen met binaire uitkomsten de [exacte toets van Fisher](../fishers-exact-test-calculator/). Overweeg voor gepaarde numerieke metingen de [gepaarde t-toets](../paired-t-test-calculator/).
