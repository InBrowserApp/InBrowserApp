## Jak obliczyć reaktancję pojemnościową i indukcyjną

Wybierz **Kondensator** lub **Cewka**, wskaż szukaną wielkość i wpisz dwie znane wartości. Dla sygnału sinusoidalnego reaktancja opisuje przeciwstawianie się elementu prądowi przemiennemu przez magazynowanie i oddawanie energii. Jej wartość wyraża się w omach (Ω).

- **Kondensator** — `X_C = 1 / (2πfC)`. Kondensator 100 nF przy 1 kHz ma reaktancję około 1 591,55 Ω, a przy 10 kHz tylko 159,15 Ω. Oznaczenie takie jak 104 odczytasz za pomocą [kalkulatora kodów kondensatorów](../capacitor-code-calculator/).
- **Cewka** — `X_L = 2πfL`. Cewka 10 mH przy 1 kHz ma reaktancję około 62,83 Ω, a przy 10 kHz wzrasta ona do 628,32 Ω.

We wzorach częstotliwość `f` jest podawana w hercach, pojemność `C` w faradach, a indukcyjność `L` w henrach. Sprawdź jednostkę przy każdej wartości. Mikrofarad (µF) to 1 000 nanofaradów (nF).

## Jak wyznaczyć wartość elementu lub częstotliwość

Aby uzyskać reaktancję pojemnościową 100 Ω przy 1 kHz, wybierz **Pojemność** i wpisz te dwie wartości. Potrzebna pojemność wynosi około 1,592 µF. Cewka o tej samej wartości reaktancji przy tej częstotliwości wymagałaby około 15,92 mH.

Aby wyznaczyć częstotliwość, użyj `f = 1 / (2πCX_C)` dla kondensatora lub `f = X_L / (2πL)` dla cewki.

## Dlaczego impedancja kondensatora ma znak minus?

Kalkulator używa dodatnich wartości reaktancji. W standardowej konwencji wskazowej impedancja kondensatora wynosi `Z = −jX_C`, a cewki `Z = +jX_L`. Jednostka urojona `j` opisuje przesunięcie fazowe o ćwierć okresu. W obwodzie szeregowym te przeciwne reaktancje mogą się znosić. Zbadaj rezonans za pomocą [kalkulatora charakterystyk Bodego RC i RLC](../rc-rlc-bode-plot/).

W stanie ustalonym prądu stałego idealny kondensator działa jak przerwa w obwodzie, a idealna cewka jak zwarcie. Wprowadź tutaj dodatnią częstotliwość. Rzeczywiste elementy mają rezystancję i parametry pasożytnicze, szczególnie w pobliżu rezonansu własnego. Przy wyborze elementu sprawdź krzywą impedancji producenta.
