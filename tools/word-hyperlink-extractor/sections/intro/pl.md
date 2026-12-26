## Jak wyodrębnić hiperłącza z dokumentu Word

Wybierz niezaszyfrowany plik `.docx` do 32 MiB. Wyszukaj domenę, frazę lub część dokumentu. Skopiuj jeden adres, wszystkie pasujące adresy po jednym w wierszu albo pobierz pasujące wiersze jako CSV. Oryginalny plik pozostaje bez zmian.

Na przykład umowa może wyświetlać **Zobacz warunki**, a rzeczywisty adres to `https://example.org/terms`. Wyszukaj `example.org`, aby przed publikacją sprawdzić wszystkie odwołania do tej witryny. Powtórzone łącza pozostają osobne, aby można było znaleźć każde wystąpienie.

## Znajdowanie łącza w Wordzie

Część dokumentu to wewnętrzna nazwa pliku. Tekst główny zwykle znajduje się w `word/document.xml`. Nagłówek taki jak `word/header1.xml` jest odczytywany raz, nawet jeśli występuje na kilku stronach. Numery akapitów zaczynają się od 1 w każdej części i obejmują puste akapity oraz komórki tabel. Opisują strukturę zapisu, a nie numery drukowanych stron.

## Które łącza są uwzględniane?

Ekstraktor odczytuje standardowe hiperłącza Worda w tekście głównym, tabelach, nagłówkach, stopkach, przypisach dolnych i końcowych. Adres taki jak `#Appendix` wskazuje zakładkę w tym samym dokumencie. Łącza e-mail zachowują prefiks `mailto:`, a ścieżki względne pozostają względne.

Pominięte są adresy URL jako zwykły tekst, kody pól, łącza dołączone bezpośrednio do obrazów lub kształtów oraz usunięty tekst. Widoczne adresy internetowe można wkleić do [ekstraktora URL](/pl/tools/url-extractor/). Do uwag użyj [ekstraktora komentarzy Word](/pl/tools/word-comment-extractor/).

Przeglądarka nie odwiedza ani nie weryfikuje adresów. Sprawdź je przed użyciem. Eksport CSV może dodawać apostrofy, aby zapobiec uruchamianiu formuł arkusza. Skopiuj adres bezpośrednio, aby zachować oryginalny tekst.
