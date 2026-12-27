## Skriv inn en liste med punktmasser

Lim inn kolonner fra et regneark uten overskriftsraden. Start hver rad med en positiv masse. Bruk `m x` for en linje, `m x y` for et plan eller `m x y z` for rommet. Antall kolonner bestemmer dimensjonen. Negative koordinater er tillatt. Utelat enhetssymboler og tusenskilletegn.

Mål alle posisjoner fra samme origo. Hvis massene for eksempel er i kilogram og posisjonene i centimeter, er totalmassen i kilogram og senterets koordinater i centimeter. For å ta med en utstrakt del bruker du dens eget massesenter som posisjon.

## Formel for massesenter og eksempel

Hver koordinat er et [vektet gjennomsnitt](../weighted-average-calculator/) med massen som vekt. For x-koordinaten er `x = Σ(mᵢ × xᵢ) / Σmᵢ`. Gjenta beregningen for y og z når de er med.

Plasser 2 kg ved (0, 0), 1 kg ved (6, 0) og 3 kg ved (0, 4). Totalmassen er 6 kg. x-koordinaten er `(2 × 0 + 1 × 6 + 3 × 0) / 6 = 1`. y-koordinaten er `(2 × 0 + 1 × 0 + 3 × 4) / 6 = 2`. Senteret er **(1, 2)**, selv om det ikke er noen masse der.

## Er tyngdepunktet det samme?

I et homogent gravitasjonsfelt sammenfaller tyngdepunktet med massesenteret. For to like masser ligger det i [midtpunktet](../distance-and-midpoint-calculator/). For ulike masser ligger det nærmere den største massen.

For å finne balansepunktet langs en bjelke skriver du inn hver last og dens posisjon med fortegn langs bjelken. Ta med selve bjelken hvis massen har betydning. [Dreiemomentkalkulatoren](../torque-calculator/) kan hjelpe deg med å kontrollere dreievirkningen av en kraft rundt et dreiepunkt.
