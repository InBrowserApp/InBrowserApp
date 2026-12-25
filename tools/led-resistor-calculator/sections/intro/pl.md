## Jak dobrać rezystor do LED

Wpisz napięcie zasilania DC, napięcie przewodzenia jednej diody przy docelowym prądzie, ten prąd w miliamperach oraz liczbę identycznych diod LED połączonych szeregowo. Użyj karty katalogowej. Napięcie przewodzenia zależy od elementu, prądu i temperatury, nawet przy tym samym kolorze.

Dla zasilania **5 V**, jednej diody **2 V** i prądu docelowego **12 mA** na rezystorze odkłada się 3 V. Obliczona rezystancja wynosi 250 Ω. Pierwsza wartość E24 nie mniejsza od niej to **270 Ω**. Przy podanych napięciach daje to około 11,11 mA i 33,33 mW strat.

## Wzór na rezystor szeregowy i wartości E24

Odejmij łączne napięcie diod od napięcia zasilania. Podziel pozostałe napięcie przez prąd docelowy w amperach zgodnie z [prawem Ohma](/pl/tools/ohms-law-calculator/). Dla prądu w miliamperach wzór w omach to `R = 1000 × (Vs − N × Vf) / I`. Jeśli napięcie nie wystarcza na wszystkie diody i rezystor, zmniejsz liczbę diod w szeregu.

E24 to szereg 24 wartości preferowanych na dekadę. Zaokrąglenie w górę utrzymuje szacowany prąd na poziomie celu lub poniżej w warunkach nominalnych. Sprawdź paski za pomocą [kalkulatora kodu barwnego rezystora](/pl/tools/resistor-color-code-calculator/).

## Jakiej mocy znamionowej potrzeba?

Moc rezystora w watach to `P = V² / R`, gdzie V oznacza napięcie na rezystorze. Sprawdź maksymalne napięcie zasilania, minimalne napięcie przewodzenia LED i minimalną rezystancję z tolerancją. Uwzględnij ciepło i krzywą obniżania mocy producenta. Nie traktuj absolutnego maksymalnego prądu LED jako wartości docelowej.

Użyj osobnego rezystora dla każdej gałęzi równoległej. Kalkulator dotyczy niskonapięciowych obwodów sygnalizacyjnych DC. Diody dużej mocy zwykle wymagają sterownika stałoprądowego.
