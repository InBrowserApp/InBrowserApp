## Een waarheidstabel uit een formule maken

Voer één expressie in met losse letters A tot Z. Hoofdletters en kleine letters zijn dezelfde variabele. De generator toont alle combinaties met alfabetische kolommen, `0` voor onwaar en `1` voor waar. Bij n verschillende variabelen zijn er 2ⁿ rijen; drie variabelen geven er acht.

`P → Q` is alleen onwaar als P waar en Q onwaar is. Laad het voorbeeld `(P → Q) ↔ (¬P ∨ Q)`. Beide kanten zijn in elke rij gelijk, dus de uitkomst is altijd waar. Toon tussenkolommen om ze te vergelijken. Kopieer zichtbare kolommen als tabgescheiden tekst naar een spreadsheet.

## Logische operatoren en rekenvolgorde

Gebruik de symboolknoppen of deze invoer, van hoogste naar laagste prioriteit:

- **NIET** — `¬`, `!`, `~` of `NOT` keert de waarheidswaarde om.
- **EN** — `∧`, `&`, `&&` of `AND` vereist dat beide invoeren waar zijn.
- **Exclusieve OF** — `⊕`, `^` of `XOR` is waar als de invoeren verschillen.
- **OF** — `∨`, `|`, `||` of `OR` vereist minstens één ware invoer.
- **Implicatie** — `→`, `->` of `=>` is alleen onwaar bij een ware premisse en onware conclusie.
- **Equivalentie** — `↔`, `<->`, `<=>` of `IFF` is waar als beide waarden gelijk zijn.

Haakjes gaan voor. Implicatie groepeert van rechts: `P → Q → R` betekent `P → (Q → R)`. Scheid woordoperatoren met spaties van letters. Schrijf `A AND B` in plaats van `AB`.

## Het resultaat lezen

Een **tautologie** zoals `P ∨ ¬P` is altijd waar. Een **contradictie** zoals `P ∧ ¬P` is altijd onwaar. Een **contingentie** zoals `P ⊕ Q` heeft ware en onware rijen.

Gebruik de [Karnaugh-kaartoplosser](/nl/tools/karnaugh-map-solver/) voor een eenvoudigere expressie uit bestaande uitkomsten. Test een schakeling met poorten en schakelaars in de [logische schakelsimulator](/nl/tools/logic-circuit-simulator/).
