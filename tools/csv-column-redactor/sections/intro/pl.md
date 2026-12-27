## Jak ukryć dane w kolumnach pliku CSV

Otwórz plik UTF-8 lub wklej komórki z arkusza. Pierwszy wiersz musi zawierać unikalne nazwy kolumn. Przed wyborem danych do ukrycia sprawdź, czy separator daje oczekiwane kolumny. Przetwarzanie odbywa się w tej karcie przeglądarki.

- **Zachowaj** pozostawia kolumnę i jej wartości.
- **Usuń** usuwa całą kolumnę wraz z nagłówkiem.
- **Maskuj** zastępuje każdą niepustą wartość ciągiem `***`. Puste pola pozostają puste.
- **Zastąp identyfikatorami** nadaje każdej odrębnej niepustej wartości kolejny identyfikator w obrębie kolumny. Porównanie jest dokładne i uwzględnia wielkość liter oraz spacje.

## Udostępnij próbkę bez nazwisk klientów

Załóżmy, że pierwsza kolumna zawiera `Mina`, `Leo` i `Mina` dla trzech zamówień. Zastąp wartości identyfikatorami, aby otrzymać `ID-1-1`, `ID-1-2` i `ID-1-1`. Usuń kolumnę z adresami e-mail i zachowaj numery zamówień. Odbiorca może pogrupować pierwsze i trzecie zamówienie bez poznania nazwiska klienta.

Identyfikatory są przydzielane według kolejności pierwszego wystąpienia, osobno dla każdej kolumny. Mogą się zmienić po zmianie kolejności wierszy. Nie używaj ich do łączenia klientów między różnymi eksportami.

## Sprawdź wynik przed udostępnieniem

Zastąpienie identyfikatorów to pseudonimizacja. Nietypowe daty, lokalizacje, swobodny tekst lub powtarzające się wzorce mogą nadal ujawnić tożsamość. To narzędzie nie wykrywa danych osobowych automatycznie. Sprawdź nagłówki, każdą zachowaną kolumnę i cały wyeksportowany plik. Do ukrywania wrażliwych fragmentów notatek użyj [narzędzia do redagowania tekstu](../text-redactor/).

Skopiuj wynik jako tekst rozdzielony tabulatorami do arkusza lub pobierz plik CSV w UTF-8. Przy eksporcie przed potencjalnymi formułami dodawany jest apostrof. Całkowicie puste wiersze źródła są pomijane. Do poprawiania pojedynczych komórek użyj [edytora CSV](../csv-editor/).
