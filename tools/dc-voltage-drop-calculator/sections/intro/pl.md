## Jakie napięcie dociera do lampy 12 V?

Podaj napięcie zasilania pod obciążeniem, prąd pobierany przez urządzenie oraz **długość kabla w jedną stronę** od źródła do urządzenia. Wybierz materiał żyły i podaj pole przekroju jej metalowej części w mm² lub wybierz rozmiar w skali AWG (American Wire Gauge). Pomiń izolację.

Jeśli lampa 12 V pobiera prąd 5 A przez kabel miedziany o długości 10 m i przekroju żyły 2,5 mm², prąd pokonuje łącznie 20 m. Rezystancja pętli wynosi 0,13792 Ω. Spadek napięcia na kablu wynosi 0,6896 V (około 5,75%), więc do lampy dociera około 11,31 V. Łączna moc wydzielana w obu żyłach wynosi 3,448 W.

## Jak obliczyć rezystancję kabla i straty mocy w obwodzie prądu stałego?

Dla dwóch identycznych żył rezystancję pętli oblicza się ze wzoru `R = 2 × ρ × L / A`. Symbol L oznacza długość kabla w jedną stronę w metrach, a A to pole przekroju jednej żyły w mm². Kalkulator przyjmuje przybliżone wartości rezystywności ρ w temperaturze 20 °C wynoszące 0,01724 Ω·mm²/m dla miedzi i 0,02826 Ω·mm²/m dla aluminium. Jedna stopa to 0,3048 m. Im mniejszy numer AWG, tym większy przekrój żyły.

Zgodnie z prawem Ohma spadek napięcia wynosi `ΔV = I × R`. Możesz to sprawdzić w [kalkulatorze prawa Ohma](/pl/tools/ohms-law-calculator/). Aby wyrazić spadek w procentach, podziel go przez napięcie zasilania i pomnóż wynik przez 100. Aby obliczyć napięcie na odbiorniku, odejmij spadek od napięcia zasilania. Straty mocy w kablu opisuje wzór `P = I² × R`. Przy tej samej rezystancji kabla dwukrotny wzrost prądu powoduje czterokrotny wzrost strat mocy.

## Co wpływa na rzeczywiste napięcie?

Kalkulator zakłada, że w obwodzie prądu stałego natężenie prądu się nie zmienia, a na końcu kabla znajduje się jeden odbiornik. Nagrzewanie się żył, złącza i łączenia przewodów mogą zwiększyć rezystancję. Gdy napięcie spada, urządzenie z układem regulacji może pobierać większy prąd. Sprawdź minimalne napięcie wejściowe urządzenia i zmierz napięcie na jego zaciskach pod obciążeniem.

Aby oszacować prąd na podstawie mocy pobieranej ze źródła prądu stałego, skorzystaj z [kalkulatora watów na ampery](/pl/tools/watts-to-amps-calculator/). Do oszacowania czasu pracy służy [kalkulator czasu pracy akumulatora](/pl/tools/battery-runtime-calculator/). Przed wyborem kabla sprawdź osobno jego obciążalność prądową, wymagane zabezpieczenia i lokalne przepisy dotyczące instalacji elektrycznych.
