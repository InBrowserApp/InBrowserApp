## Jak wyeksportować wpisy z WordPressa do Markdown

W kokpicie WordPressa otwórz **Narzędzia → Eksport**. Wybierz wszystkie treści, wpisy lub strony i pobierz plik eksportu. WordPress nazywa ten format XML **WXR** (WordPress eXtended RSS). Jeśli otrzymasz archiwum ZIP, najpierw je rozpakuj i otwieraj pliki XML pojedynczo. W przypadku dużej witryny eksportuj wpisy partiami według zakresu dat.

Wyszukaj wpis lub stronę po tytule, aby zobaczyć kod źródłowy Markdown. Skopiuj tekst, pobierz jeden plik `.md` lub zapisz wszystkie przekonwertowane pliki w archiwum ZIP. Wyszukiwanie filtruje tylko listę w podglądzie.

## Co zawiera każdy plik?

Nagłówek YAML zawiera dostępne informacje o treści, takie jak tytuł, typ, oryginalna uproszczona nazwa (slug), data publikacji, kategorie i tagi. Na przykład wpis o uproszczonej nazwie `river-walk` może trafić do pliku `1-river-walk.md`. Numer na początku nazwy pozwala rozróżnić pliki o tej samej uproszczonej nazwie.

Konwerter przekształca nagłówki, listy, wyróżnienia, linki i kod z zapisanej treści. Na przykład nagłówek `<h2>Trasa</h2>` przyjmuje postać `## Trasa`. Sprawdź ręcznie krótkie kody, własne bloki, tabele i osadzone treści. Konwerter nie uruchamia wtyczek WordPressa ani nie odtwarza wyglądu motywu.

## Co nie trafia do archiwum ZIP?

Archiwum obejmuje tylko opublikowane wpisy i strony bez ochrony hasłem. Szkice, prywatne wpisy, załączniki i własne typy wpisów są liczone jako pominięte elementy. Komentarze, hasła i własne pola są pomijane.

Linki do obrazów nadal prowadzą do pierwotnych lokalizacji. Przed zamknięciem witryny zrób osobną kopię zapasową multimediów. Sprawdź treść Markdown i linki przed publikacją lub otwarciem pliku w programie, który wczytuje obrazy ze zdalnych serwerów. Po przeniesieniu plików użyj [narzędzia do sprawdzania lokalnych linków w Markdown](/pl/tools/markdown-local-link-checker/), a do pojedynczego fragmentu HTML użyj [konwertera HTML do Markdown](/pl/tools/html-to-markdown-converter/).
