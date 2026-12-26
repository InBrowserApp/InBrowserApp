## Wstawianie podziałów wierszy według liczby znaków

Wklej zwykły tekst i wybierz liczbę znaków w wierszu. **Twarde podziały wierszy** pozostaną po skopiowaniu tekstu lub pobraniu pliku UTF-8. Na wąskich ekranach podgląd przewija się w poziomie, więc każdy widoczny wiersz odpowiada jednemu wierszowi wyniku.

Wypróbuj 72 znaki w treści opisu commita w Git, 78 w wiadomości e-mail bez formatowania lub 80 w pliku README. Są to wartości orientacyjne. Narzędzie liczy widoczne znaki (klastry grafemów). Litera z akcentem lub emoji rodziny może liczyć się jako jeden znak mimo kilku punktów kodowych. Szeroki znak może zajmować w terminalu dwie kolumny.

## Gdzie następuje podział wiersza?

Przy limicie 9 znaków tekst `one two three` zajmie dwa wiersze. W pierwszym znajdzie się `one two`, a w drugim `three`. Podział następuje w miarę możliwości na spacjach i tabulatorach. Znikają one z obu końców wiersza, a ich ciągi są zastępowane jedną spacją. Może to zmienić wcięcia w kodzie i układ tabel.

Domyślnie istniejące podziały pozostają bez zmian. Po wklejeniu akapitu z pliku PDF można najpierw połączyć jego wiersze. Pojedyncze podziały zastępuje spacja, a puste wiersze między akapitami zostają zachowane.

Wyłącz dzielenie słów, aby zachować długi adres URL lub identyfikator w osobnym wierszu. Może on wtedy przekroczyć limit. Aby usunąć podziały bez dodawania nowych, wybierz [usuwanie podziałów wierszy](../remove-line-breaks/). Aby wysłać długą wiadomość w częściach, wybierz [dzielenie tekstu](../text-splitter/).
