## Jak uzyskać historię słuchania Spotify

Otwórz ustawienia prywatności na koncie Spotify i poproś o pobranie danych. Dane konta zawierają ostatnią historię odtwarzania. Wybierz rozszerzoną historię odtwarzania, aby uzyskać wcześniejsze lata. Gdy plik będzie gotowy, otwórz tutaj archiwum ZIP lub wybierz razem pliki JSON z muzyką. Typowe nazwy to `StreamingHistory_music_0.json` i `Streaming_History_Audio_2023-2024_0.json`.

Używaj jednego eksportu naraz. Nakładające się pobrane dane mogą spowodować podwójne zliczenie odtworzeń. Pliki mogą zawierać adresy IP i informacje o urządzeniach. To narzędzie odczytuje je w przeglądarce bez łączenia z kontem.

## Poznaj swoje słuchanie rok po roku

Wybierz rok, aby zobaczyć miesięczne sumy oraz maksymalnie dziesięciu wykonawców i dziesięć utworów uszeregowanych według czasu słuchania. Wybierz wszystkie lata, aby porównać roczne sumy. Skopiuj podsumowanie wybranego okresu, aby zapisać je poza przeglądarką.

Czas pochodzi z pola `msPlayed` lub `ms_played`. Odtworzenie utworu przez 90 sekund, a później przez 30 sekund daje dwa odtworzenia i dwie minuty. Utwory są grupowane według wykonawcy i tytułu, więc nagrania o tym samym wykonawcy i tytule trafiają do jednego wpisu.

## Dlaczego sumy mogą się różnić od Spotify Wrapped

Liczy się każde odtworzenie o dodatnim czasie, także utworu pominiętego po kilku sekundach. Cały czas trafia do miesiąca, w którym odtwarzanie zakończyło się według UTC. Utwór zakończony tuż po północy 1 stycznia UTC zostanie zaliczony do nowego roku. Wrapped może stosować inny okres i inne zasady zliczania.

Raport pomija odcinki podcastów, audiobooki oraz rekordy bez poprawnej daty, dodatniego czasu, wykonawcy lub tytułu utworu. Aby uzyskać arkusz z poszczególnymi rekordami, otwórz plik historii w [konwerterze JSON na CSV](../json-to-csv-converter/). Aby sprawdzić zapisaną playlistę, użyj [konwertera M3U na CSV](../m3u-to-csv-converter/).
