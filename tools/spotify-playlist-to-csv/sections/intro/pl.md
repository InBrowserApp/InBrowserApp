## Jak wyeksportować playlisty Spotify do CSV

Zaloguj się do Spotify. W ustawieniach prywatności w sekcji **Pobierz swoje dane** poproś o pakiet **Dane konta**. Gdy archiwum ZIP będzie gotowe, pobierz je i otwórz tutaj. Jeśli pliki są już rozpakowane, wybierz jednocześnie wszystkie pliki z playlistami z tego samego archiwum, na przykład `Playlist1.json` i `Playlist2.json`. Ani link do publicznej playlisty, ani plik z historią odtwarzania nie zawiera wymaganych danych eksportu.

Wybierz wszystkie playlisty lub jedną z nich i pobierz plik CSV. Zawiera on metadane z chwili eksportu, bez nagrań audio. Konwersja niczego nie zmienia w Spotify. Przetwarzanie plików odbywa się lokalnie. Przed udostępnieniem arkusza sprawdź nazwy playlist i tytuły.

## Jak arkusz zachowuje kolejność na playliście

Każda pozycja otrzymuje osobny wiersz, nawet jeśli utwór się powtarza. Jeśli ten sam utwór jest pierwszy i czwarty, plik CSV zachowa obie pozycje. Aby po sortowaniu przywrócić pierwotną kolejność, posortuj dane liczbowo najpierw według `playlist_number`, a następnie według `position`. Numer playlisty pozwala odróżnić listy o tej samej nazwie w ramach jednej konwersji.

Plik zawiera dostępne tytuły, nazwy wykonawców lub podcastów, albumy, daty dodania i identyfikatory URI Spotify. Starsze eksporty i utwory lokalne mogą zawierać mniej informacji. Pola bez danych pozostają puste. Nierozpoznany element zachowuje swoją pozycję i otrzymuje typ `unknown`. Puste playlisty nie zajmują żadnych wierszy. Aby sprawdzić faktyczne odtworzenia, [wyeksportuj historię słuchania w Spotify do CSV](/pl/tools/spotify-history-to-csv/).

## Jak otworzyć plik w Excelu lub Arkuszach Google

Jeśli kolumny nie rozdzielą się automatycznie, podczas importu wybierz kodowanie UTF-8 i przecinek jako separator. Apostrof zabezpiecza tekst, który arkusz mógłby wykonać jako formułę. Aby policzyć wystąpienia utworu na wszystkich playlistach, pogrupuj dane według `spotify_uri` i pomiń puste wartości. Zapisz skoroszyt za pomocą [konwertera CSV na XLSX](/pl/tools/csv-to-xlsx-converter/).
