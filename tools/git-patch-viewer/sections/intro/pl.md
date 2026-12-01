## Jak wyświetlić łatkę Git

Wklej wynik `git diff --no-color` lub `git show --format=` albo wybierz **Otwórz plik**, aby odczytać lokalny plik `.patch` lub `.diff`. Wybierz **Wyświetl łatkę**, a następnie wybierz plik, którego zmiany chcesz zobaczyć. Opcja **Użyj przykładu** pokazuje łatkę zawierającą zarówno zmiany tekstu, jak i zmiany dotyczące samego pliku. Przeglądarka odczytuje łatkę lokalnie.

## Odczytaj zmiany w formacie unified diff

Format unified diff grupuje pobliskie zmiany w bloki. Nagłówek taki jak `@@ -4,3 +4,4 @@` wskazuje wiersz początkowy i liczbę wierszy przed zmianą oraz po zmianie. Wiersze zaczynające się od `-` zostały usunięte, a wiersze zaczynające się od `+` dodano. Spacja na początku oznacza wiersz kontekstu występujący w obu wersjach. Kolumny Przed zmianą i Po zmianie pokazują pozycję wiersza w obu wersjach. Informacja o braku znaku nowego wiersza dotyczy wiersza bezpośrednio nad nią.

## Rozpoznaj zmiany nazw, uprawnień i plików binarnych

Łatka Git może zawierać zmianę nazwy, kopię lub zmianę trybu pliku bez modyfikowania wierszy tekstu. Na przykład zmiana trybu z `100644` na `100755` nadaje zwykłemu plikowi uprawnienie do wykonania. Przeglądarka oznacza zmiany binarne na liście plików. Odczytuje także standardowe załączniki tekstowe wygenerowane przez `git format-patch`.

## Zobacz zmiany w zatwierdzeniu scalającym

Łączny wynik porównania po scaleniu zawiera w tym samym bloku kilka kolumn z numerami wierszy z wcześniejszych wersji. Aby zobaczyć osobną łatkę w formacie unified diff dla każdego zatwierdzenia nadrzędnego, uruchom `git show -m --format= HEAD` dla bieżącego zatwierdzenia scalającego. Przeglądarka wyświetla zmiany zapisane w łatce. Aby porównać dwie pełne wersje tekstu, użyj narzędzia Porównywanie tekstów. [Format łatek Git](https://git-scm.com/docs/diff-generate-patch.html)
