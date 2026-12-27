## Jak wyeksportować dane Apple Health do CSV

1. Na iPhonie otwórz Zdrowie, stuknij zdjęcie profilu lub inicjały i wybierz **Eksportuj wszystkie dane zdrowotne**. Zapisz ZIP.
2. Rozpakuj archiwum i otwórz `export.xml` z rozpakowanego folderu Apple Health. Pomiń `export_cda.xml` i pliki tras.
3. Sprawdź podgląd. Wybierz wszystkie typy lub jeden, np. `StepCount` albo `HeartRate`, i pobierz CSV. Przy dużej historii pozostaw kartę otwartą, gdy przeglądarka czyta plik.

## Co zawiera każdy wiersz?

Każdy `Record` najwyższego poziomu staje się wierszem z pełnym typem HealthKit, wartością, jednostką, datami początku i końca, datą utworzenia, nazwą i wersją źródła, jeśli są dostępne. Oryginalne znaczniki czasu zachowują przesunięcia strefy. Na przykład rekord `HKQuantityTypeIdentifierStepCount` z wartością `240` i jednostką `count` oznacza 240 kroków w zapisanym przedziale. Wartości kategorii, takie jak fazy snu, mogą być tekstem bez jednostki.

CSV grupuje wiersze według typu i zachowuje pierwotną kolejność w każdym typie. Pomija zagnieżdżone metadane, podsumowania treningów, pierścienie aktywności, trasy i dokumenty kliniczne. Nie zawiera profilu osobistego. Zachowaj prywatność pobranego pliku.

## Dlaczego liczba kroków może różnić się od aplikacji Zdrowie?

iPhone i Apple Watch mogą zapisać ten sam spacer. Konwerter zachowuje obie próbki bez rozstrzygania nakładania się i ustalania priorytetu źródeł. Przed sumowaniem filtruj według źródła i sprawdź przedziały.

CSV UTF-8 używa przecinków i chroni komórki przypominające formuły początkowym apostrofem. Importuj kolumny dat jako tekst, aby zachować przesunięcia. Do małych wycinków użyj [edytora CSV](/pl/tools/csv-editor/), a do skoroszytu [konwertera CSV na Excel](/pl/tools/csv-to-xlsx-converter/).
