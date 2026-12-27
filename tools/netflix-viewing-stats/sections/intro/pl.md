## Jak pobrać historię oglądania Netflix

Otwórz konto Netflix w przeglądarce. W profilach wybierz profil do analizy i otwórz historię oglądania. Przewiń na dół i wybierz „Pobierz wszystko”. Jeśli nazwy menu są inne, skorzystaj z [instrukcji Netflix](https://help.netflix.com/pl/node/101917). Otwórz tutaj otrzymany CSV, zwykle o nazwie `NetflixViewingHistory.csv`. Połączenie konta nie jest potrzebne.

Użyj pliku jednego profilu z nagłówkiem, tytułem i datą w tej kolejności. Większy eksport danych konta `ViewingActivity.csv` ma inny układ. Otwieraj jeden plik naraz. Analiza działa lokalnie, a wyczyszczenie raportu usuwa go ze strony.

## Analiza roku oglądania

Porównaj roczne liczby lub wybierz rok, aby zobaczyć podział na miesiące. Rozwiń aktywną datę, aby zobaczyć do dziesięciu wpisów z tego dnia. Podsumowanie obejmuje do pięciu najbardziej aktywnych dat, a przy remisie najpierw nowszą. Kopiowanie podsumowania pomija tytuły.

Jeśli w piątek są trzy odcinki, a w sobotę jeden film, daje to cztery wpisy, dwa aktywne dni i serię dwóch dni. Powtórzony wiersz dodaje wpis, ale nie nowy tytuł ani dzień. Tytuły są porównywane w całości po usunięciu spacji z brzegów. Plik nie zawiera długości, więc nie podaje godzin oglądania ani informacji o ukończeniu filmu.

## Daty i serie dni

Najdłuższa seria liczy kolejne dni kalendarzowe z co najmniej jednym wpisem. Przy wyborze wszystkich lat może przekroczyć Nowy Rok. Wybór roku ogranicza serię do tego roku.

Jeśli `03/04/24` może oznaczać 4 marca lub 3 kwietnia, a reszta pliku nie rozstrzyga kolejności, wybierz najpierw miesiąc albo dzień. Dwucyfrowe lata są odczytywane jako 2000–2099. W edytowanych eksportach użyj [konwertera formatów dat](/pl/tools/date-format-converter/) do ujednolicenia dat i [edytora CSV](/pl/tools/csv-editor/) do sprawdzenia kolumn.
