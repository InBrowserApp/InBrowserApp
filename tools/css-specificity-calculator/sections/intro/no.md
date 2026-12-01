## Beregn og sammenlign spesifisiteten til CSS-selektorer

Lim inn en selektor eller en kommaseparert liste for å sammenligne vektene side ved side. Prøv `#app .link, nav a:hover`. Når du sammenligner flere selektorer, blir den høyeste vekten merket. Hvis flere selektorer har samme høyeste vekt, merkes alle disse.

## Slik leser du de tre spesifisitetstallene

Det første tallet teller ID-selektorer, det andre teller klasseselektorer, attributtselektorer og pseudoklasser, og det tredje teller typeselektorer og pseudoelementer. Sammenlign tallene fra venstre mot høyre. For eksempel veier `(1, 0, 0)` mer enn `(0, 10, 0)` fordi det første tallet er større. Universalselektoren `*` og kombinatorer bidrar med null.

## Ta høyde for funksjonelle pseudoklasser

`:where()` gir null vekt, også for alt som står inni parentesene. `:is()`, `:not()` og `:has()` bruker den høyeste spesifisiteten i argumentlisten. `:nth-child()` og `:nth-last-child()` teller selve pseudoklassen og legger til den høyeste spesifisiteten fra en eventuell `of`-liste. I en nøstet selektor som `& .link` erstatter du `&` med selektorlisten til den overordnede regelen inni `:is()`. Bruk for eksempel `:is(#app, .panel) .link` for en regel nøstet under `#app, .panel`.

## Spesifisitet i CSS-kaskaden

Spesifisiteten sammenligner selektorer som treffer samme element, når deklarasjonene har likt opphav, lik viktighet og samme kaskadelag. Ved lik spesifisitet kan nærheten til roten av virkeområdet og rekkefølgen i kildekoden avgjøre. Bruk utviklerverktøyene i nettleseren for å se hele kaskaden for et element, inkludert stiler som er lagt direkte på elementet.
