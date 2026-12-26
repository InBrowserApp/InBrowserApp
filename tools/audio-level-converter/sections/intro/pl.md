## Jak przeliczyć dBu i dBV na wolty

Porównaj poziom wyjściowy interfejsu audio ze specyfikacją wejścia miksera lub wzmacniacza. Wpisz poziom w pierwotnej jednostce. Aby przeliczyć odczyt miernika, zmień napięcie RMS.

Obie skale opisują stosunki napięć. Konwerter używa popularnych zaokrąglonych wartości odniesienia: **0,775 V RMS dla 0 dBu** oraz **1 V RMS dla 0 dBV**. Niektóre specyfikacje stosują historyczną wartość około 0,7746 V dla dBu, więc ostatnie cyfry mogą się różnić.

- Dla dBu użyj `V RMS = 0,775 × 10^(dBu / 20)`.
- Dla dBV użyj `V RMS = 10^(dBV / 20)`.
- Dla napięcia użyj `poziom = 20 × log₁₀(V RMS / wartość odniesienia)`. Zero woltów nie ma skończonego poziomu w decybelach.

## Czym różnią się +4 dBu i −10 dBV?

Profesjonalny nominalny poziom liniowy **+4 dBu** wynosi około **1,228 V RMS**. Typowy poziom konsumencki **−10 dBV** to około **0,316 V RMS**. Różnica wynosi około **11,79 dB**, ponieważ napięcia odniesienia są różne. Przy ocenie przesterowania sprawdź osobno maksymalny poziom wejściowy.

## Odczyt sinusoidy na oscyloskopie

Dla sinusoidy o środku w zerze napięcie szczytowe to napięcie RMS pomnożone przez `√2`. Napięcie międzyszczytowe jest dwukrotnością szczytowego. Sinusoida **2 Vpp** ma szczyt **1 V** i napięcie RMS około **0,707 V**. Muzyka i inne przebiegi mogą mieć inne stosunki wartości szczytowej do RMS.

Cyfrowe wskazania dBFS wymagają wartości kalibracyjnej interfejsu, aby określić napięcie analogowe. Ciśnienie akustyczne w dB SPL zależy również od przetwornika. Do oszacowania mocy na obciążeniu rezystancyjnym użyj [kalkulatora prawa Ohma](/pl/tools/ohms-law-calculator/) z napięciem RMS i rezystancją. Czułość słuchawek i poziomy odsłuchu sprawdzisz w [kalkulatorze mocy słuchawek](/pl/tools/headphone-power-calculator/).
