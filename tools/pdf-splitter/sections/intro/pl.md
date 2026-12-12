## Podziel PDF na rozdziały lub wyodrębnij wybrane strony

Otwórz PDF i wybierz **Podziel według zakładek**, aby podzielić podręcznik, raport lub książkę z zakładkami na osobne pliki rozdziałów. Aby zachować tylko kilka stron, użyj opcji **Zakresy stron** lub siatki stron. Obie metody działają lokalnie w przeglądarce.

## Jak podzielić PDF według zakładek

1. Wybierz **Podziel według zakładek**. Zacznij od poziomu 1 dla głównych rozdziałów. Jeśli PDF ma zagnieżdżone zakładki, poziom 2 obejmuje zarówno rozdziały, jak i ich podrozdziały.
2. Sprawdź nazwy plików i zakresy stron. Każdy plik kończy się tuż przed początkiem następnego rozdziału. Numery na początku nazw zachowują kolejność stron nawet przy powtarzających się tytułach.
3. Wybierz **Utwórz ZIP**, a następnie **Pobierz ZIP**, aby zapisać osobne pliki PDF.

Na przykład jeśli 20-stronicowy raport ma zakładki rozdziałów na stronach 3, 8 i 15, ZIP zawiera strony wstępne 1–2 oraz trzy rozdziały na stronach 3–7, 8–14 i 15–20. Zakładki na tej samej stronie tworzą tylko jeden podział. Zakładka w połowie strony rozpoczyna rozdział od jej początku.

Bezpośrednie linki do stron poza danym plikiem wynikowym są usuwane podczas kopiowania stron. Drukowany spis treści nie musi mieć zakładek PDF. Linki zewnętrzne i zakładki bez strony docelowej są pomijane. Aby ustalić własne początki rozdziałów, dodaj zakładki w [edytorze zakładek PDF](../pdf-bookmark-editor/) lub samodzielnie wpisz zakresy.

## Jak działają zakresy stron

Używaj numerów stron oddzielonych przecinkami oraz zakresów włącznych.
`1-3,5,8-10` wybiera strony 1, 2, 3, 5, 8, 9 i 10. Strona może pojawić się w
wyrażeniu tylko raz, a malejące zakresy, takie jak `7-4`, są odrzucane, aby
kolejność wyniku pozostała jasna i przewidywalna.

Dla pojedynczego wynikowego pliku PDF wybrane strony są kopiowane do jednego
nowego dokumentu w kolejności wskazanej przez wyrażenie zakresu. Dla wielu
wynikowych plików PDF opcja "jeden plik na zakres" zachowuje każdy wpisany
segment razem, a opcja "jeden plik na stronę" tworzy osobny PDF dla każdej
wybranej strony.

## Uwagi dotyczące prywatności

Plik PDF jest przetwarzany lokalnie w przeglądarce i nie jest przesyłany przez
to narzędzie. Wygenerowane linki pobierania są tymczasowymi adresami URL
obiektów, które istnieją tylko w bieżącej karcie. Przejrzyj wynikowe pliki
przed ich udostępnieniem, ponieważ skopiowane strony nadal mogą zawierać
osadzone metadane, adnotacje, wartości formularzy albo ukrytą zawartość z
oryginalnego dokumentu.

## Ograniczenia

Zaszyfrowane, chronione hasłem albo uszkodzone pliki PDF mogą nie otwierać się
w działającej w przeglądarce bibliotece PDF. Ten rozdzielacz kopiuje strony do
nowych plików PDF, ale nie jest narzędziem do wizualnej redakcji i nie
gwarantuje usunięcia wszystkich metadanych dokumentu. Do redakcji prawnej,
naprawy dostępności albo zaawansowanej optymalizacji użyj dedykowanego edytora
PDF po podzieleniu.
