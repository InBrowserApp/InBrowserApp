## Hvor sannsynlig er en reell feil etter et varsel?

Anta at 1% av delene er defekte. En skanner varsler for 90% av de defekte og 5% av de feilfrie delene. Blant 10 000 deler forventes 90 riktige varsler fra 100 defekte deler og 495 falske varsler fra 9 900 feilfrie. Bare 90 av de 585 varslede delene er defekte, omtrent 15,38%. Selv en liten falsk positiv rate betyr mye når feilfrie deler er langt vanligere.

## Skriv inn de tre sannsynlighetene

Bruk grunnraten i populasjonen som testes som forhåndssannsynlighet. Sant positiv rate kalles også sensitivitet. Hvis du kjenner spesifisiteten, trekker du den fra 100% for å finne falsk positiv rate. For eksempel betyr 95% spesifisitet 5% falske positive blant feilfrie deler.

## Bayes’ teorem

La `A` bety en feil og `B` et varsel. Sannsynligheten for et varsel er `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)`. Del sannsynligheten for både feil og varsel på dette totalet for å finne den etterfølgende sannsynligheten: `P(A|B) = P(A) × P(B|A) / P(B)`.

Hvis et varsel er umulig, er den etterfølgende sannsynligheten udefinert. Forventede antall kan være brøktall. For å anslå sannsynligheten for et gitt antall varsler ved uavhengige kontroller med samme varselsannsynlighet, bruk binomialalternativet i [sannsynlighetsfordelingskalkulatoren](../probability-distribution-calculator/).
