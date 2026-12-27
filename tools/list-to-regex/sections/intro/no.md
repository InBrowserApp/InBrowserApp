## Gjør en tekstkolonne om til regex

Lim inn én verdi per linje fra et regneark, en søkeordliste eller en rapport. Generatoren behandler hver oppføring som bokstavelig tekst. Den hopper over tomme linjer, fjerner eksakte duplikater og beholder forskjeller mellom store og små bokstaver. Slå av fjerning av mellomrom hvis mellomrom først eller sist er viktige. Listen blir i nettleseren din.

Bruk verktøyet til å filtrere en rapport etter flere landingssider, finne et sett med produkt-ID-er eller gruppere skrivemåter for en merkevare. For én kommaseparert rad kan du først bruke [listekonvertereren](../comma-separated-list-converter/) til å sette hver oppføring på en egen linje.

## Slik fungerer mønsteret

Prøv eksemplet med `v1.2`, `C++` og `A|B`. Treff på hele verdier gir `^(?:v1\.2|C\+\+|A\|B)$`. De uescaped vertikale strekene skiller alternativer. Omvendte skråstreker gjør punktumet, plusstegnene og streken i `A|B` bokstavelige. Gruppen uten innfanging knytter begge ankerne til alle alternativene.

- **Hele verdien** bruker `^` og `$`. Den treffer `v1.2`, men ikke `v1x2` eller `v1.20`.
- **Inneholder** utelater begge ankerne slik at et søk kan finne `C++` i `Learn C++ today`.
- **Starter med** beholder bare `^`. Bruk det for stiprefikser som `/shop/`.
- **Slutter med** beholder bare `$`. Bruk det for filendelser som `.pdf`.

Lengre oppføringer kommer først, slik at et søk etter `cat` og `catalog` kan finne hele `catalog`. Mønsterlengden teller UTF-16-kodeenheter, inkludert escape-tegn og ankere.

## Hvor du limer inn resultatet

Kopier mønsteret til et regex-felt eller [regex-testeren](../regex-tester-replacer/). Resultatet har ingen omkringliggende skråstreker eller flagg. Velg en søkeoperasjon i målverktøyet for å søke etter delstrenger. Et verktøy som alltid sammenligner hele feltet, krever fortsatt et fullstendig treff. Forskjell på store og små bokstaver og oppførsel over flere linjer avhenger av målverktøyet.

Hvis du legger mønsteret inn i en streng med anførselstegn i kildekode, må du følge språkets escape-regler. Et bokstavelig punktum er for eksempel `\.` i et regex-felt og `"\\."` i en JSON-streng. Noen tjenester begrenser mønsterlengden, så prøv et mindre utvalg hvis en lang liste blir avvist.
