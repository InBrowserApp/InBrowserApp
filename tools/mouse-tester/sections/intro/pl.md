## Jak sprawdzić przyciski myszy i dwukrotne kliknięcia

Przenieś wskaźnik do obszaru testowego. Naciśnij i zwolnij lewy, prawy i środkowy przycisk, a następnie wypróbuj boczne przyciski Wstecz i Dalej, jeśli mysz je ma. Każdy przycisk podświetla się podczas przytrzymania i zapisuje jedno naciśnięcie w chwili wciśnięcia. Kliknij dwukrotnie przyciskiem podstawowym, aby sprawdzić, czy przeglądarka rozpoznaje dwa naciśnięcia jako dwukrotne kliknięcie.

## Jak sprawdzić kółko przewijania

Przewiń w górę i w dół w obszarze testowym. Użyj przechylanego kółka lub gestu dwoma palcami na panelu dotykowym, aby sprawdzić przewijanie w poziomie. Ostatnie przewinięcie pokazuje obie osie i jednostkę zgłoszoną przez przeglądarkę. W zależności od urządzenia i ustawień mogą to być piksele, wiersze lub strony.

## Jak sprawdzić przeciąganie i ruch wskaźnika

Poruszaj wskaźnikiem po okręgu lub powoli narysuj linię, aby zobaczyć jego ostatni ślad. Przytrzymaj przycisk myszy, przesuń wskaźnik i zwolnij przycisk, aby sprawdzić przeciąganie. Odległość pokazuje, jak daleko od punktu początkowego przesunął się wskaźnik podczas tego przeciągania, w pikselach CSS. Użyj przycisku **Resetuj**, aby wyczyścić ślad i liczniki przed kolejnym porównaniem.

## Szacowanie częstotliwości odpytywania myszy

Wybierz **Rozpocznij test częstotliwości** i poruszaj myszą bez przerwy w obszarze testu przez około trzy sekundy. Wynik pokazuje zaobserwowaną częstotliwość aktualizacji w hercach (Hz), czyli liczbę aktualizacji na sekundę. Dłuższe przerwy między ruchami są pomijane. **Resetuj** usuwa odczyt częstotliwości i pozostałe pomiary.

Test korzysta z surowych aktualizacji wskaźnika, gdy są dostępne, a w przeciwnym razie ze zdarzeń ruchu wskaźnika. Gdy przeglądarka udostępnia pojedyncze próbki w połączonych zdarzeniach, test liczy je osobno. Pomiar dotyczy aktualizacji docierających do tej strony. Na wynik może wpływać łączenie zdarzeń przez przeglądarkę, harmonogram zadań systemu operacyjnego i częstotliwość odświeżania ekranu.

## Dlaczego przycisk nie jest wykrywany?

Oprogramowanie myszy, ustawienia ułatwień dostępu, system operacyjny lub przeglądarka mogą zmieniać przypisania niektórych przycisków albo je rezerwować. Dwukrotne kliknięcie zależy od ustawionego w systemie czasu między kliknięciami. Test odzwierciedla zdarzenia docierające do tej strony, więc jeśli przycisk działa nieoczekiwanie, porównaj wyniki także z inną myszą lub przeglądarką. Inne urządzenia wejściowe możesz sprawdzić za pomocą [Testera klawiatury](../keyboard-tester/) i [Testera pada](../gamepad-tester/).
