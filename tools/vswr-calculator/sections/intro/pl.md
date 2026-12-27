## Ile mocy odbija VSWR 2:1?

Wybierz VSWR i wpisz 2. Odbija się około 11,11% mocy padającej. Gdy do portu anteny dociera 100 W, około 11,11 W wraca, a 88,89 W jest przyjmowane. Strata niedopasowania wynosi około 0,512 dB. Część przyjętej mocy może zamienić się w ciepło, więc sam wynik nie określa mocy promieniowanej.

## Tłumienie odbiciowe i S11 mają przeciwne znaki

Analizator sieci pokazujący moduł logarytmiczny S11 może wskazywać −20 dB tam, gdzie karta katalogowa podaje tłumienie odbiciowe 20 dB. Wybierz posiadany odczyt i zachowaj jego znak. Oba dają moduł współczynnika odbicia 0,1, VSWR około 1,22:1 i tylko 1% mocy odbitej. Wyższe tłumienie odbiciowe oznacza mniejsze odbicie.

## Przeliczanie pomiarów RF

Dla portu pasywnego o rzeczywistej impedancji odniesienia niech `r = |Γ|` oznacza amplitudę napięcia odbitego podzieloną przez amplitudę padającą. Ułamek mocy odbitej to `r²`, a napięciowy współczynnik fali stojącej to `(1 + r) / (1 − r)`. Tłumienie odbiciowe wynosi `−20 log₁₀(r)` dB, a strata niedopasowania `−10 log₁₀(1 − r²)` dB.

Doskonałe dopasowanie daje VSWR 1:1 i nieskończone tłumienie odbiciowe. Przy całkowitym odbiciu VSWR jest nieskończony, a tłumienie odbiciowe wynosi zero. Wpisz 0% lub 100% mocy odbitej, aby sprawdzić te granice. Porównuj pomiary przy tej samej częstotliwości i płaszczyźnie odniesienia. Stratna linia zasilająca może ukryć złe dopasowanie anteny. Podczas [strojenia dipola](/pl/tools/dipole-antenna-length-calculator/) sam niski VSWR nie dowodzi rezonansu ani nie wskazuje znaku [reaktancji](/pl/tools/reactance-calculator/).
