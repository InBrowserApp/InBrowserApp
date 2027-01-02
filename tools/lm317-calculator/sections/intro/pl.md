## Które rezystory ustalają napięcie wyjściowe LM317?

Stabilizator LM317 utrzymuje napięcie około 1,25 V między OUT a ADJ. Podłącz R1 między OUT a ADJ, a R2 między ADJ a masę. Przez R1 płynie prąd o natężeniu `1,25 / R1` ampera. Przez R2 płynie też niewielki prąd z wyprowadzenia ADJ. Im większa rezystancja R2, tym bardziej zauważalny jest dodatkowy spadek napięcia.

- Aby sprawdzić parę rezystorów, użyj wzoru `Vout = 1,25 + R2 × (1,25 / R1 + Iadj)`.
- Aby dobrać R2 do zadanego napięcia, użyj wzoru `R2 = (Vout − 1,25) / (1,25 / R1 + Iadj)`.

We wzorach stosuj omy i ampery. W kalkulatorze podajesz prąd w mikroamperach, więc 50 µA odpowiada 0,00005 A. Dla napięcia docelowego 1,25 V rezystancja R2 wynosi zero i ADJ łączy się bezpośrednio z masą.

## Jak bardzo można się zbliżyć do 5 V?

Przy R1 równym 240 Ω i typowym prądzie wyprowadzenia ADJ wynoszącym 50 µA do uzyskania 5 V potrzebny jest R2 o wartości około **713,15 Ω**. Najbliższa wartość z szeregu E24 to 680 Ω, co daje **4,82567 V**. Przy jednakowej różnicy kalkulator wybiera mniejszą rezystancję. Aby uzyskać dokładniejszy wynik, skorzystaj z [kalkulatora połączeń rezystorów](../resistor-combination-calculator/) i sprawdź tutaj dobraną parę.

Przy R2 równym 720 Ω uproszczony wzór daje 5 V po wpisaniu 0 µA. Przy 50 µA te same rezystory dają **5,036 V**. To wartości nominalne. Na zmierzone napięcie wpływają napięcie odniesienia, prąd wyprowadzenia ADJ i tolerancje rezystorów.

## Dlaczego zmierzone napięcie może być inne?

Według [karty katalogowej LM317 firmy TI](https://www.ti.com/lit/ds/symlink/lm317.pdf) wymagany minimalny prąd obciążenia może sięgać 10 mA przy różnicy napięć między wejściem a wyjściem wynoszącej 40 V. Przy rezystancji R1 równej 240 Ω przez R1 płynie tylko około 5,21 mA. Przy zbyt małym dodatkowym obciążeniu napięcie wyjściowe może przekroczyć obliczoną wartość.

Do stabilizacji napięcia może być potrzebny zapas do 3 V na wejściu względem wyjścia. Sprawdź dopuszczalną różnicę napięć między wejściem a wyjściem, prąd obciążenia i ograniczenia mocy układu. Moc wydzielana w postaci ciepła jest w przybliżeniu iloczynem spadku napięcia i prądu obciążenia. Oszacuj temperaturę złącza za pomocą [kalkulatora doboru radiatora](../heat-sink-calculator/).
