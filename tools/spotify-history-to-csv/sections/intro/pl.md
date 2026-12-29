## Jak wyeksportować historię słuchania Spotify do Excela

Poproś o swoje dane w ustawieniach prywatności konta Spotify. Dane konta obejmują niedawną historię odtwarzania. Aby uzyskać starsze odtworzenia, poproś o rozszerzoną historię odtwarzania. Otwórz tutaj pobrane archiwum ZIP albo wybierz razem pliki JSON historii. Szukaj nazw takich jak `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` i `Streaming_History_Audio_2023-2024_0.json`.

Pobierz CSV i otwórz go w Excelu lub Google Sheets. Jeśli wszystko pojawia się w jednej kolumnie, zaimportuj plik jako UTF-8 z przecinkiem jako separatorem. Każde odtworzenie ma osobny wiersz, także powtórzenia i odtworzenia o długości zero milisekund. Używaj jednego eksportu naraz, aby nie liczyć dwukrotnie nakładających się pobrań.

## Co oznacza wiersz?

Znacznik czasu określa koniec odtwarzania w UTC. Standardowy eksport podaje czas z dokładnością do minuty. Czas słuchania oznacza faktycznie odsłuchany fragment, niezależnie od długości utworu. Na przykład `90000` milisekund to 90 sekund. Aby porównać wykonawców, w kolumnie `type` wybierz tylko `track`, co wykluczy podcasty. W tabeli przestawnej pogrupuj dane według `artist_or_show`, zsumuj wartości `ms_played` i podziel przez `3600000`, aby uzyskać godziny.

## Puste pola i prywatność

Jeśli brakuje danych lub mają one nieprawidłowy format, komórka pozostaje pusta. Rekordy bez prawidłowego czasu zakończenia lub nieujemnej całkowitej liczby milisekund są pomijane. CSV nie zawiera pól konta, adresu IP, urządzenia ani lokalizacji. Nadal ujawnia jednak zwyczaje słuchania, więc sprawdź go przed udostępnieniem. Apostrof zabezpiecza tekst, który arkusz mógłby zinterpretować jako formułę.

Rankingi i miesięczne sumy znajdziesz w narzędziu [Statystyki słuchania Spotify](../spotify-listening-stats/). Aby zapisać skoroszyt Excela, użyj [CSV do XLSX](../csv-to-xlsx-converter/).
