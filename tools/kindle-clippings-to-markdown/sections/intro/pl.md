## Eksportuj zaznaczenia i notatki Kindle do Markdown

Jeśli Kindle przechowuje plik `My Clippings.txt`, podłącz go przez USB i poszukaj pliku w folderze documents. Skopiuj go na komputer i otwórz tutaj. Nazwa pliku może zależeć od języka urządzenia. Możesz też wkleić kilka pełnych wpisów.

Wybierz książkę lub pozostaw wszystkie. Skopiuj Markdown do notatki albo zapisz plik `.md` w skarbcu Obsidian. Aby sprawdzić wygląd wyniku, wklej go do [podglądu Markdown](/pl/tools/markdown-previewer/).

## Jak grupowane są wpisy

Każdy blok zaczyna się od wiersza z książką, po którym następuje wiersz zaczynający się od myślnika, zwykle zawierający lokalizację i datę. Dziesięć znaków równości (`==========`) oddziela wpisy. Na przykład wycinek `Field Notes (A. Reed)` z tekstem `Look for the tide line.` daje nagłówek `## Field Notes (A. Reed)`, oryginalne metadane jako element listy i cytat `> Look for the tide line.`.

Pełny wiersz książki, w tym autor, jeśli jest podany, identyfikuje grupę. Książki pojawiają się w kolejności pierwszego wystąpienia. W każdej książce zachowana jest kolejność pliku, powtórzenia i zakładki bez tekstu. Metadane pozostają w oryginalnym języku, więc zmiana języka urządzenia nie wymaga tłumaczenia dat ani etykiet lokalizacji.

## Dlaczego zaznaczenia może brakować

Najpierw sprawdź plik źródłowy. Może być starszy niż ostatnie zaznaczenia lub zawierać informację o limicie wycinków wydawcy. Konwerter odczytuje tylko ten lokalny plik i nie odzyskuje brakującego tekstu ani nie synchronizuje konta Amazon. Notatnik wyeksportowany jako HTML lub tabela CSV ma inny format.

Jeśli blok nie ma tytułu lub wiersza metadanych, sprawdź podane numery bloków w oryginalnym pliku. Licz niepuste bloki od 1. Znaki Markdown są w razie potrzeby zabezpieczane, aby nie zmieniały formatowania. Przed udostępnieniem pliku lub [konwersją do PDF](/pl/tools/markdown-to-pdf-converter/) sprawdź prywatne notatki.
