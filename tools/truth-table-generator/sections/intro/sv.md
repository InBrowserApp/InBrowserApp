## Skapa en sanningstabell från en formel

Ange ett uttryck med enstaka bokstäver A till Z. Stora och små bokstäver betecknar samma variabel. Generatorn listar alla kombinationer med kolumner i alfabetisk ordning, `0` för falskt och `1` för sant. Med n olika variabler finns 2ⁿ rader; tre variabler ger åtta.

`P → Q` är falskt bara när P är sant och Q är falskt. Ladda exemplet `(P → Q) ↔ (¬P ∨ Q)`. Sidorna är lika på varje rad, så resultatet är alltid sant. Visa mellankolumner för att jämföra. Kopiera synliga kolumner som tabbavgränsad text till ett kalkylblad.

## Logiska operatorer och beräkningsordning

Använd symbolknapparna eller följande inmatning, från högst till lägst prioritet:

- **ICKE** — `¬`, `!`, `~` eller `NOT` vänder sanningsvärdet.
- **OCH** — `∧`, `&`, `&&` eller `AND` kräver att båda är sanna.
- **Exklusivt ELLER** — `⊕`, `^` eller `XOR` är sant när värdena skiljer sig.
- **ELLER** — `∨`, `|`, `||` eller `OR` kräver minst ett sant värde.
- **Implikation** — `→`, `->` eller `=>` är falsk endast med sann premiss och falsk slutsats.
- **Ekvivalens** — `↔`, `<->`, `<=>` eller `IFF` är sann när båda värdena är lika.

Parenteser ändrar ordningen. Implikation grupperas från höger: `P → Q → R` betyder `P → (Q → R)`. Separera ordoperatorer från bokstäver med mellanslag. Skriv `A AND B` i stället för `AB`.

## Läs resultatet

En **tautologi** som `P ∨ ¬P` är alltid sann. En **kontradiktion** som `P ∧ ¬P` är alltid falsk. En **kontingens** som `P ⊕ Q` har både sanna och falska rader.

Använd [Karnaughkartlösaren](/sv/tools/karnaugh-map-solver/) för ett enklare uttryck från kända utvärden. Testa en krets med grindar och brytare i [logikkretssimulatorn](/sv/tools/logic-circuit-simulator/).
