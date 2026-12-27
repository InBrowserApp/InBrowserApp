## Zamiana etykiet Audacity na znaczniki czasu rozdziałów

Wyeksportuj ścieżkę etykiet z Audacity jako standardowy plik TXT. Otwórz go tutaj lub wklej wiersze. Konwerter rozpoznaje format po pierwszym niepustym wierszu i zachowuje kolejność. Wszystko działa w przeglądarce.

W [standardowym pliku etykiet Audacity](https://manual.audacityteam.org/man/importing_and_exporting_labels.html) tabulatory oddzielają początek i koniec w sekundach oraz opcjonalny tekst. Etykieta punktowa ma równe czasy, a obszar ma późniejszy koniec. Ten obszar zaczyna się po 65.25 sekundy.

```text
65.250000	80.500000	Wskazówki dotyczące nagrywania
```

Wynik to `01:05.25–01:20.5 Wskazówki dotyczące nagrywania`. Aby uzyskać `01:05 Wskazówki dotyczące nagrywania` do opisu, wybierz początki w pełnych sekundach. Koniec zostanie usunięty, a początek zaokrąglony w dół. Zachowaj oryginał, jeśli potrzebujesz dokładnych czasów.

## Importowanie znaczników czasu do Audacity

Wklej po jednym wpisie w wierszu, np. `00:00 Witamy` lub `1:02:03 Pytania`. W przypadku obszaru połącz czasy łącznikiem lub półpauzą bez spacji. Możesz użyć do sześciu miejsc po kropce. Pobierz TXT i zaimportuj go jako etykiety w Audacity. Początki rozdziałów staną się etykietami punktowymi.

Między kolumnami użyj rzeczywistych tabulatorów. Używaj standardowego eksportu bez wierszy częstotliwości. Pliki audio, pliki projektów i bloki napisów SRT nie należą do tego formatu.

## Przed publikacją rozdziałów

W przypadku [rozdziałów YouTube](https://support.google.com/youtube/answer/9884579) zacznij od `00:00`, podaj co najmniej trzy znaczniki rosnąco i przeznacz co najmniej dziesięć sekund na każdy rozdział, również ostatni. Sprawdź koniec względem długości filmu. Do notatek podcastu i JSON wyślij początki rozdziałów do [generatora rozdziałów podcastu](/pl/tools/podcast-chapter-generator/).
