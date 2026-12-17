## Skriv inn et lineært ligningssystem

Velg 2 × 2 for to ligninger med x og y eller 3 × 3 for tre ligninger med x, y og z. Flytt alle ledd med variabler til venstre og konstantleddene til høyre. Skriv inn koeffisientene i samme rekkefølge på hver rad. For `x − 2y = 5` skriver du inn `1`, `-2` og `5`. Bruk 0 hvis en variabel mangler. Skriv inn brøker som `1/3` for å unngå avrunding.

Tenk deg at det ble solgt sju billetter for til sammen 18 euro. En barnebillett koster 2 euro og en voksenbillett 3 euro. Med x barnebilletter og y voksenbilletter får vi `x + y = 7` og `2x + 3y = 18`. Det ble solgt tre barnebilletter og fire voksenbilletter. Sett inn tallene for å kontrollere begge summene. Antall billetter er `3 + 4 = 7`, og inntekten er `2 × 3 + 3 × 4 = 18`.

## Følg eliminasjonen trinn for trinn

Den utvidede matrisen har én rad for hver ligning. Den siste kolonnen inneholder verdiene på høyre side av ligningene. Ved Gauss–Jordan-eliminasjon bytter du om to rader, deler en rad på et tall som ikke er null, eller legger et multiplum av én rad til en annen. Hver operasjon bevarer løsningsmengden.

I billetteksempelet betyr `R2 ← R2 − 2 × R1` at du trekker det dobbelte av første rad fra andre rad. Da står du igjen med `y = 4`. Trekker du denne verdien fra 7, får du `x = 3`.

## Hvor mange løsninger finnes det?

- **Én løsning** betyr at hver variabel har en bestemt verdi.
- **Ingen løsning** betyr at en rad gir en motsigelse som `0 = 3`.
- **Uendelig mange løsninger** betyr at minst én variabel er fri og det ikke finnes noen motsigelse. I systemet `x + y = 7` og `2x + 2y = 14` kan du velge et hvilket som helst reelt tall t for y. Da er `x = 7 − t`.
