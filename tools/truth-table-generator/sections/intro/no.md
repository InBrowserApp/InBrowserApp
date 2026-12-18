## Lag en sannhetstabell fra en formel

Skriv ett uttrykk med enkeltbokstaver fra A til Z. Store og små bokstaver betegner samme variabel. Generatoren viser alle kombinasjoner med kolonner i alfabetisk rekkefølge, `0` for usann og `1` for sann. Med n ulike variabler er det 2ⁿ rader; tre variabler gir åtte.

`P → Q` er bare usann når P er sann og Q er usann. Last inn eksempelet `(P → Q) ↔ (¬P ∨ Q)`. Sidene er like på hver rad, så resultatet er alltid sant. Vis mellomkolonner for å sammenligne. Kopier synlige kolonner som tabulatordelt tekst til et regneark.

## Logiske operatorer og rekkefølge

Bruk symbolknappene eller følgende inndata, fra høyest til lavest prioritet:

- **IKKE** — `¬`, `!`, `~` eller `NOT` snur sannhetsverdien.
- **OG** — `∧`, `&`, `&&` eller `AND` krever at begge er sanne.
- **Eksklusiv ELLER** — `⊕`, `^` eller `XOR` er sann når verdiene er ulike.
- **ELLER** — `∨`, `|`, `||` eller `OR` krever minst én sann verdi.
- **Implikasjon** — `→`, `->` eller `=>` er bare usann ved sann premiss og usann konklusjon.
- **Ekvivalens** — `↔`, `<->`, `<=>` eller `IFF` er sann når verdiene er like.

Parenteser overstyrer rekkefølgen. Implikasjon grupperes fra høyre: `P → Q → R` betyr `P → (Q → R)`. Skill ordoperatorer fra bokstaver med mellomrom. Skriv `A AND B` i stedet for `AB`.

## Slik leser du resultatet

En **tautologi** som `P ∨ ¬P` er alltid sann. En **kontradiksjon** som `P ∧ ¬P` er alltid usann. En **kontingens** som `P ⊕ Q` har både sanne og usanne rader.

Bruk [Karnaugh-kartløseren](/no/tools/karnaugh-map-solver/) for et enklere uttrykk fra kjente utverdier. Test en krets med porter og brytere i [logikksimulatoren](/no/tools/logic-circuit-simulator/).
