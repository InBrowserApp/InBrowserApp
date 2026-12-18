## Jak odwrócić tekst

Wklej tekst i wybierz, co odwrócić. Wynik aktualizuje się podczas pisania. Użyj **Kopiuj wynik**, aby wkleić go do dokumentu lub arkusza. Tekst pozostaje w przeglądarce.

- **Cały tekst** — Odczytuje od ostatniego do pierwszego znaku, także ze znakami końca wiersza. Na przykład `Hello!` zmienia się w `!olleH`.

- **Znaki w każdym wierszu** — Zapisuje każdy wiersz wspak bez zmiany jego położenia. Przydatne dla kolumny krótkich ciągów.

- **Kolejność słów w każdym wierszu** — Zmienia `one two three` w `three two one`. Słowa to grupy znaków bez białych znaków. Interpunkcja pozostaje przy słowie, a odstępy, w tym tabulatory i powtórzone spacje, zachowują kolejność.

- **Kolejność wierszy** — Umieszcza ostatni wiersz na początku, na przykład aby najpierw przeczytać najstarszy wpis dziennika. Puste i powtarzające się wiersze są zachowane. Końcowy znak nowego wiersza pozostaje na końcu w tym trybie.

## Co dzieje się z emoji i tekstem od prawej do lewej?

Odwracanie znaków korzysta z granic grafemów Unicode w przeglądarce. Litera z łączącym znakiem diakrytycznym lub emoji z odcieniem skóry zwykle przesuwa się jako całość. Pola tekstowe normalizują końce wierszy do LF.

Odwracanie zmienia zapisaną kolejność znaków. Przeglądarka nadal stosuje zwykłe kierunki czytania do mieszanego tekstu arabskiego, hebrajskiego, łacińskiego i liczb.

[Sortowanie wierszy tekstu](/pl/tools/text-line-sorter/) · [Losowanie kolejności listy](/pl/tools/list-randomizer/).
