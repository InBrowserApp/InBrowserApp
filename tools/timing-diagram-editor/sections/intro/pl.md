## Utwórz cyfrowy diagram czasowy

Wybierz **Dodaj sygnał**, aby dodać wiersz. Wpisz krótką nazwę i przebieg. Każdy znak oznacza jeden równy przedział czasu. Umieść sygnały w osobnych wierszach, aby porównać momenty ich zmian na wspólnej osi.

Użyj opcji **Wczytaj przykład**, aby zobaczyć razem sygnały zegara, danych i uzgadniania. Zmień dowolną nazwę lub przebieg i obserwuj podgląd na żywo. Po usunięciu wiersza lub wczytaniu przykładu użyj opcji **Cofnij**, aby przywrócić poprzedni zestaw sygnałów.

## Odczytuj i edytuj stany przebiegu

- `0` oznacza niski, a `1` wysoki poziom logiczny.
- `x` oznacza stan nieznany. Na diagramie jest przedstawiony jako zacieniowany obszar.
- `z` oznacza wysoką impedancję. Na diagramie jest przedstawiona linią przerywaną.
- `.` przedłuża poprzedni stan o jeden przedział czasu. Kropka na początku oznacza stan nieznany. Spacje mogą oddzielać części przebiegu, aby ułatwić jego odczyt.

W przykładzie `DATA` używa `x.0.1...z.`. Zaczyna od stanu nieznanego przez dwa przedziały, pozostaje na niskim poziomie przez dwa przedziały, na wysokim przez cztery i kończy się wysoką impedancją przez dwa przedziały. Porównaj te zmiany z `CLK`, który zmienia poziom między niskim i wysokim w każdym przedziale. Zmień jeden znak, aby zobaczyć, jak przesunięcie zmiany stanu wpływa na diagram czasowy.

## Eksportuj diagram czasowy do dokumentacji

Wybierz **Pobierz SVG**, aby zapisać diagram wektorowy do dokumentu, slajdu lub notatki projektowej. Wybierz **Pobierz WaveJSON**, aby zapisać nazwy sygnałów i ciągi stanów w formacie JSON do użycia w WaveDrom. Oba eksporty zawierają sygnały z poprawnymi, niepustymi przebiegami i używają tych samych przedziałów czasu co podgląd.
