## Jak wyodrębnić linki z tekstu?

W polu **Tekst źródłowy** wklej zapis rozmowy, newsletter lub notatki w formacie Markdown. Narzędzie wyświetla adresy w kolejności, w jakiej występują w tekście, każdy w osobnym wierszu. Działa w przeglądarce i nie otwiera linków. Lista aktualizuje się od razu po każdej zmianie tekstu.

Na przykład z tekstu `Przeczytaj [poradnik](https://example.org/guide).` otrzymasz adres `https://example.org/guide`. Każde kolejne wystąpienie tego adresu zwiększa liczbę znalezionych linków. Gdy opcja **Usuń duplikaty** jest włączona, na listę trafia tylko pierwsze wystąpienie. Wyłącz ją, aby zachować wszystkie powtórzenia, na przykład gdy chcesz sprawdzić, jak często tekst odsyła do tego samego źródła.

## Które adresy trafią na listę?

Narzędzie szuka adresów zaczynających się od `http://`, `https://` lub `www.`. Pomija adresy e-mail, ścieżki względne takie jak `/guide` oraz same nazwy domen, na przykład `example.org`. Kopiując treść ze strony, dołącz rzeczywiste adresy linków. Z samego napisu „Czytaj więcej” nie da się wyodrębnić adresu URL.

Narzędzie zwykle pomija znaki interpunkcyjne otaczające link i nawiasy zamykające bez pary. Zachowuje nawiasy wewnątrz adresu, na przykład w `https://example.org/wiki/Paris_(Texas)`. W zwykłym tekście granica linku bywa niejasna. Jeśli kropka lub znak zapytania na końcu mogą należeć do adresu, porównaj go z oryginałem przed użyciem listy.

## Jak skopiować linki lub zapisać je w pliku tekstowym?

Kliknij **Kopiuj**, aby skopiować widoczną listę do schowka i wkleić ją do arkusza lub dokumentu. Przycisk **Pobierz TXT** zapisuje tę samą listę w pliku tekstowym w kodowaniu UTF-8. Obie czynności pozostawiają tekst źródłowy bez zmian.

Narzędzie zachowuje pisownię adresu, parametry zapytania i fragment po znaku kratki. W adresie `www.example.org/news?id=7#today` pozostają więc identyfikator artykułu i odwołanie do sekcji. Adresy różniące się wielkością liter, parametrami lub ukośnikiem na końcu są traktowane jako osobne linki.

Aby usunąć znaczniki kampanii z linków HTTP i HTTPS, otwórz narzędzie [Usuwanie parametrów śledzenia z URL](/pl/tools/url-tracking-cleaner/). Adresy zaczynające się od `www.` pozostaną bez zmian. Do sprawdzenia poszczególnych części jednego pełnego adresu służy [Parser i konstruktor URL](/pl/tools/url-parser-builder/).
