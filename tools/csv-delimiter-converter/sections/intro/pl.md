## Jak zmienić separator CSV bez dzielenia komórek?

Wklej tabelę lub otwórz plik CSV, TSV albo plik tekstowy. Sprawdź separator wejściowy i liczbę kolumn. Jeśli w pliku występują przecinki dziesiętne lub różne znaki interpunkcyjne, wybierz separator wejściowy ręcznie. Automatyczne wykrywanie może być zawodne, zwłaszcza gdy tabela ma tylko jeden wiersz lub jedną kolumnę. W plikach TSV konwerter przyjmuje tabulator jako separator, chyba że dyrektywa w pliku lub Twój wybór wskazuje inny znak.

Wybierz separator wyjściowy zgodny z wymaganiami programu, do którego importujesz dane. W trybie automatycznym konwerter przekształca pliki CSV z przecinkami w pliki TSV. Jeśli pola są rozdzielone tabulatorami, średnikami lub pionowymi kreskami, zastępuje te separatory przecinkami. Skopiuj tekst po konwersji lub pobierz plik. Przetwarzanie danych odbywa się lokalnie w przeglądarce.

## Jak zamienić średniki na przecinki w pliku wyeksportowanym z Excela?

Przy niektórych ustawieniach regionalnych przecinek oddziela część ułamkową liczby, a średnik rozdziela kolumny. Na przykład wiersz `001;"Lee, Sam";12,50` po zmianie separatora na przecinek ma postać `001,"Lee, Sam","12,50"`. Zarówno imię i nazwisko, jak i cena pozostają w swoich komórkach. Ręczna zamiana wszystkich przecinków lub średników może zmienić wartości.

Konwerter zachowuje pierwszy wiersz, puste pola, puste wiersze oraz podziały wierszy wewnątrz pól ujętych w cudzysłowy. Jeśli w treści takiego pola występuje znak podwójnego cudzysłowu, konwerter zapisuje go dwukrotnie. Może też ująć w cudzysłowy pola zawierające inne popularne separatory lub spacje na początku albo na końcu. Podczas konwersji liczby, daty i formuły pozostają tekstem.

## Co sprawdzić przed importem?

Pobierane pliki mają kodowanie UTF-8. Dyrektywa Excela na początku pliku, np. `sep=;`, określa separator wejściowy i jest pomijana w wyniku. Używaj plików w kodowaniu UTF-8 lub UTF-16 ze znacznikiem kolejności bajtów (BOM). W danych wyjściowych rozdzielanych tabulatorami konwerter stosuje te same zasady użycia cudzysłowów co w CSV. Sprawdź, czy program do importu obsługuje pola w cudzysłowach.

Przy otwieraniu plików tekstowych arkusze kalkulacyjne mogą usuwać zera na początku wartości lub wykonywać formuły. Importuj identyfikatory jako tekst i sprawdzaj dane z niezaufanych źródeł przed otwarciem ich w arkuszu. Aby zmienić pojedyncze komórki, użyj [edytora CSV](/pl/tools/csv-editor/). Do utworzenia skoroszytu programu Excel służy [konwerter CSV / TSV na XLSX](/pl/tools/csv-to-xlsx-converter/), a do pracy z pojedynczą listą przyda się [konwerter list rozdzielanych przecinkami](/pl/tools/comma-separated-list-converter/).
