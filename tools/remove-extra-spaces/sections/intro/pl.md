## Usuń zbędne spacje bez utraty podziałów wierszy

Wklej tekst ze strony internetowej, pliku PDF lub arkusza. Domyślnie narzędzie usuwa spacje na początku i końcu każdego wiersza, a ciągi zwykłych spacji zastępuje jedną. Na przykład `Zielona   herbata` zmienia się w `Zielona herbata`. Kolejność wierszy, puste wiersze i końcowy znak nowego wiersza pozostają bez zmian. Skopiuj wynik lub pobierz plik tekstowy UTF-8. Przetwarzanie odbywa się w przeglądarce.

## Oczyść komórki bez przesuwania kolumn

Gdy kopiujesz zakres z Excela lub Arkuszy Google, w schowku komórki są zwykle oddzielone tabulatorami, a wiersze znakami nowego wiersza. Pozostaw zamianę tabulatorów wyłączoną, aby oczyścić każdą komórkę osobno. Dwa kolejne tabulatory nadal wyznaczają pustą kolumnę, więc wynik można wkleić w ten sam zakres. Dane są przetwarzane jako zwykły tekst, więc sprawdź podgląd, jeśli w samej komórce jest tabulator lub znak nowego wiersza.

Aby zamienić tabelę w wiersze zwykłego tekstu, zastąp tabulatory spacjami i pozostaw włączone łączenie spacji. Jeśli chcesz usunąć tylko skrajne spacje, wyłącz zarówno łączenie spacji, jak i zamianę spacji nierozdzielających. Sprawdź w podglądzie wcięcia kodu i wyrównanie danych o stałej szerokości pól.

## Dlaczego po użyciu funkcji TRIM zostają spacje?

Funkcja USUŃ.ZBĘDNE.ODSTĘPY (TRIM) w Excelu działa na zwykłe spacje (`U+0020`). Na stronach internetowych liczba i jednostka często są połączone spacją nierozdzielającą (`U+00A0`), by pozostały w jednym wierszu. Narzędzie może zamienić ją oraz wąską spację nierozdzielającą (`U+202F`) przed usunięciem skrajnych spacji. Wyłącz tę opcję, aby zachować reguły łamania wierszy.

Pozostałe znaki, w tym spacje pełnej szerokości i znaczniki o zerowej szerokości, pozostają bez zmian. Do wykrywania ukrytych znaków służy [Sprawdzanie niewidocznych znaków Unicode](../unicode-invisible-character-checker/), a do łączenia podzielonych zdań [Usuwanie podziałów wierszy](../remove-line-breaks/).
