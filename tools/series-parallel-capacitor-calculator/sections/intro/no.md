## Slik beregner du ekvivalent kapasitans

Skriv inn verdien på hver kondensator og velg enhet. Legg til en rad for hver ekstra komponent. Begge resultatene oppdateres samtidig, slik at du kan sammenligne de to koblingsmåtene med de samme komponentene. Hvis en keramisk kondensator er merket `104`, tolker [kondensatorkodekalkulatoren](../capacitor-code-calculator/) dette som 100 nF.

For eksempel er 100 nF og 0,1 µF like store fordi 1 µF er 1000 nF. Disse to kondensatorene gir **50 nF** i serie eller **200 nF** i parallell. Dette er nyttig når du velger komponenter til en [RC-tidskrets](../rc-time-constant-calculator/).

## Hvilken formel gjelder?

Bruk samme enhet for alle verdiene når du regner for hånd.

- **I serie** danner kondensatorene én bane uten forgreninger mellom dem. Legg sammen de inverse verdiene og ta den inverse av summen. For to kondensatorer gjelder `C = C1 × C2 / (C1 + C2)`. Resultatet er mindre enn den minste kapasitansen.
- **I parallell** er hver kondensator koblet til de samme to nodene. Kapasitansene legges direkte sammen, altså `C = C1 + C2 + …`. Resultatet er større enn den største kapasitansen.

I en blandet krets erstatter du en gruppe som er helt seriekoblet eller parallellkoblet med dens ekvivalente kapasitans. Gjenta deretter for de resterende gruppene.

## Kan jeg legge sammen merkespenningene?

Denne kalkulatoren bruker ideelle kapasitansverdier. Den bestemmer ikke en sikker driftsspenning. Ved parallellkobling ligger hele den påtrykte spenningen over hver komponent. Ved seriekobling kan spenningen fordeles ujevnt på grunn av forskjeller i kapasitans og lekkasjestrøm. Sjekk komponentenes datablad før du bygger en krets.
