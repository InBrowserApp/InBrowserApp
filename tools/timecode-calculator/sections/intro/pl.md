## Jak przeliczać klatki na kod czasowy SMPTE

Wybierz taką samą liczbę klatek na sekundę i taki sam tryb zliczania jak w sekwencji montażowej. W trybie **Klatki na kod czasowy** wpisz liczbę klatek, a wynik skopiuj do raportu zdjęciowego, wykazu napisów lub znacznika na osi czasu. Tryb **Kod czasowy na klatki** podaje numer klatki pod wskazanym kodem czasowym. Możesz wkleić cztery pola kodu wraz z separatorami lub wpisać osiem cyfr bez przerw.

Kalkulator zaczyna od klatki 0 na początku doby kodu czasowego i obejmuje jeden 24-godzinny cykl. Jeśli oś czasu zaczyna się od `01:00:00:00`, użyj trybu **Kod czasowy na klatki** dla pozycji początkowej i docelowej. Odejmij liczbę klatek pozycji początkowej od wyniku dla pozycji docelowej, aby uzyskać przesunięcie od początku sekwencji. Na przykład przy 25 kl./s między `01:00:00:00` a `01:00:10:00` upływa 250 klatek.

## Drop-frame i non-drop-frame przy 29,97 kl./s

Kod czasowy SMPTE określa pozycję klatki za pomocą godzin, minut, sekund i numeru klatki. W trybie non-drop-frame (NDF) uwzględniane są wszystkie numery, a pole klatki poprzedza dwukropek (`HH:MM:SS:FF`). Przy 29,97 kl./s na każdą sekundę kodu czasowego przypada nadal 30 numerów klatek. Wskazanie stopniowo zostaje więc w tyle za rzeczywistym czasem odtwarzania.

Tryb drop-frame (DF) zmniejsza tę rozbieżność. Przy 29,97 kl./s pomija numery `;00` i `;01` na początku każdej minuty z wyjątkiem minut 00, 10, 20, 30, 40 i 50. Przy 59,94 kl./s na początku tych samych minut pomija numery od `;00` do `;03`. Wszystkie klatki wideo pozostają na swoim miejscu. Średnik przed polem klatki (`HH:MM:SS;FF`) oznacza kod drop-frame. Regułę numeracji opisuje [przewodnik Apple po kodzie czasowym](https://developer.apple.com/library/archive/technotes/tn2310/_index.html).

## Przykładowe przeliczenia

| Liczba klatek | Liczba klatek na sekundę i tryb | Kod czasowy SMPTE |
| ------------: | ------------------------------- | ----------------- |
|         1 799 | 29,97 kl./s DF                  | `00:00:59;29`     |
|         1 800 | 29,97 kl./s DF                  | `00:01:00;02`     |
|         1 800 | 29,97 kl./s NDF                 | `00:01:00:00`     |
|        17 982 | 29,97 kl./s DF                  | `00:10:00;00`     |
|         1 500 | 25 kl./s                        | `00:01:00:00`     |

Użyj ustawień liczby klatek na sekundę i trybu z Premiere Pro, Final Cut Pro, DaVinci Resolve lub specyfikacji materiału końcowego. Przy 23,976 kl./s sekunda kodu czasowego obejmuje 24 numery klatek. Znacznik czasu napisów w formacie `00:01:00.500` wyraża czas, który upłynął, z dokładnością do milisekund. Sprawdź format czasu obsługiwany przez edytor napisów przed wklejeniem wartości.
