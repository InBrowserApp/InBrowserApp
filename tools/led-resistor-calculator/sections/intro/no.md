## Velg motstand til en LED

Skriv inn likespenningen fra forsyningen, fremspenningen til én LED ved ønsket strøm, strømmen i milliampere og antall like LED-er i serie. Bruk databladet. Fremspenningen varierer med komponent, strøm og temperatur, også for LED-er med samme farge.

Med **5 V** forsyning, én LED på **2 V** og ønsket strøm **12 mA** faller 3 V over motstanden. Beregnet motstand er 250 Ω. Første E24-verdi som er minst så stor, er **270 Ω**. Ved de oppgitte spenningene gir dette omtrent 11,11 mA og 33,33 mW effekttap.

## Formel for seriemotstand og E24-verdier

Trekk samlet LED-spenning fra forsyningsspenningen. Del restspenningen på ønsket strøm i ampere med [Ohms lov](/no/tools/ohms-law-calculator/). Med strøm i milliampere er formelen for ohm `R = 1000 × (Vs − N × Vf) / I`. Hvis forsyningen ikke dekker LED-spenningsfallene med spenning igjen til motstanden, reduser antall LED-er i serie.

E24 er en serie med 24 foretrukne motstandsverdier per dekade. Avrunding opp holder anslått strøm på eller under målet under nominelle forhold. Bruk [motstandens fargekodekalkulator](/no/tools/resistor-color-code-calculator/) for å sjekke ringene.

## Hvilken effekttålighet trengs?

Motstandens effekt i watt er `P = V² / R`, der V er spenningen over motstanden. Sjekk maksimal forsyningsspenning, minimal LED-fremspenning og minimal motstand inkludert toleranse. Ta hensyn til varme og produsentens deratingkurve. Ikke bruk LED-ens absolutte maksimalstrøm som mål.

Bruk en separat motstand for hver parallelle gren. Kalkulatoren gjelder indikator­kretser med lav likespenning. Høyeffekt-LED-er trenger vanligvis en konstantstrømdriver.
