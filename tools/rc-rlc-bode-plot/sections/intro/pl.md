## Wyznacz charakterystykę częstotliwościową filtra RC lub RLC

Wybierz filtr dolnoprzepustowy, górnoprzepustowy lub pasmowoprzepustowy i wpisz wartości elementów w wygodnych jednostkach, takich jak kΩ, nF czy mH. Oba wykresy Bodego mają wspólną logarytmiczną oś częstotliwości. Wzmocnienie w decybelach pokazuje, jak filtr zmienia amplitudę sinusoidalnego sygnału wejściowego. Faza w stopniach określa przesunięcie sygnału wyjściowego względem wejściowego. Przesuń znacznik częstotliwości lub wpisz częstotliwość, aby odczytać dokładną wartość. Wykresy obejmują okolice częstotliwości granicznej lub rezonansowej.

Na schemacie zaznaczono element, z którego pobierane jest napięcie wyjściowe. W obwodzie RC napięcie na kondensatorze daje odpowiedź dolnoprzepustową, a na rezystorze górnoprzepustową. W szeregowym obwodzie RLC napięcie na kondensatorze, rezystorze lub cewce odpowiada odpowiednio filtrowi dolnoprzepustowemu, pasmowoprzepustowemu lub górnoprzepustowemu.

## Częstotliwość graniczna, rezonans i szerokość pasma

Częstotliwość graniczna filtra RC wynosi 1/(2πRC). Amplituda napięcia wyjściowego przy tej częstotliwości wynosi 1/√2 wartości w paśmie przepustowym, czyli około −3,01 dB. Rezystor 1 kΩ i kondensator 100 nF dają częstotliwość graniczną około 1,59 kHz. Przesunięcie fazowe wynosi tam −45° dla filtra dolnoprzepustowego i +45° dla filtra górnoprzepustowego.

W szeregowym obwodzie RLC reaktancje cewki i kondensatora znoszą się przy częstotliwości 1/(2π√(LC)). Dobroć Q wynosi √(L/C)/R. Większa dobroć oznacza węższe pasmo przepustowe, którego szerokość przy −3 dB wynosi R/(2πL). Dla dolno- i górnoprzepustowego filtra RLC podana częstotliwość oznacza rezonans szeregowy. Wzmocnienie przy tej częstotliwości zależy od Q, a maksimum amplitudy lub częstotliwość graniczna mogą wypadać gdzie indziej.

## Co uwzględnia model

Kalkulator zakłada idealne elementy, źródło o zerowej impedancji i wyjście bez obciążenia. Rezystancja źródła, podłączone obciążenie i straty w rzeczywistych elementach mogą zmienić charakterystykę, zwłaszcza w pobliżu rezonansu. Na wykresach można porównać wartości elementów i przewidzieć wpływ ich zmian przed dokładniejszą symulacją lub pomiarami na prototypie.
