## Jak czytać raport JUnit XML

Pobierz artefakt XML z zadania CI lub wybierz lokalny raport testów. Na przykład Maven Surefire często zapisuje `TEST-*.xml` w `target/surefire-reports`. W pytest uruchom `pytest --junitxml=report.xml` i otwórz wynikowy plik. Wybieraj jeden raport UTF-8 naraz.

Wybierz licznik statusu, aby filtrować wyniki. Szukaj według nazwy testu, klasy lub zestawu. Rozwiń przypadek ze szczegółami, aby sprawdzić komunikat, ślad stosu lub przechwycone wyjście. Kopiuj tylko potrzebne dane i sprawdź logi pod kątem sekretów przed udostępnieniem.

## Co oznaczają statusy testów?

Przeglądarka czyta elementy `testcase` pod pojedynczym `testsuite` lub kolekcją `testsuites`, także w zagnieżdżonych zestawach. Na przykład przypadek `test_total` z `<failure message="Expected 42"/>` liczy się jako jeden nieudany test. Wartość `time` równa `0.25` oznacza ćwierć sekundy.

- `failure` zwykle oznacza niespełnioną asercję.
- `error` często oznacza nieoczekiwany wyjątek lub problem przygotowania.
- `skipped` oznacza test, którego nie uruchomiono.
- Przypadek bez tych trzech elementów potomnych liczy się jako zaliczony. Jeśli występuje kilka, pierwszeństwo ma error, potem failure, następnie skipped.

## Dlaczego sumy mogą różnić się od panelu CI?

Liczby pochodzą z przypadków w pliku, nie z sum w atrybutach zestawu. Powtarzające się nazwy liczą się osobno. Panel CI może łączyć pliki lub grupować ponowienia. Atrybuty statusu i rozszerzenia ponowień właściwe dla narzędzia uruchamiającego nie są interpretowane. Pokazywane jest tylko wyjście dołączone bezpośrednio do przypadku. Raport zawierający tylko sumy zestawu nie ma wyników indywidualnych.

Do przeszukiwania osobnego logu konsoli użyj [przeglądarki logów tekstowych](/pl/tools/text-log-viewer/). Strukturę XML sprawdź przez [XML na JSON](/pl/tools/xml-to-json-converter/).
