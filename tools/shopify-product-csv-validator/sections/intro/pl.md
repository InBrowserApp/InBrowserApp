## Sprawdź plik CSV z produktami przed importem do Shopify

Otwórz plik CSV przeznaczony do importu lub wklej go w polu **CSV z produktami**. Wybierz **Dodaj nowe produkty** lub **Zaktualizuj istniejące produkty**. Narzędzie wskaże wiersz arkusza i podpowie, co poprawić. Wybierz **Wypróbuj przykład**, aby zobaczyć powielony wariant i nieprawidłową cenę. Dane CSV są przetwarzane w przeglądarce.

## Popraw nagłówki i pogrupuj wiersze wariantów

Nowe produkty wymagają kolumny `Title`. Przy dodawaniu wariantów lub aktualizowaniu produktów potrzebujesz też kolumny `URL handle`. Narzędzie rozpoznaje często używane starsze nagłówki, takie jak `Handle` i `Variant Price`. Zachowaj nagłówki z eksportu Shopify, oddzielaj kolumny przecinkami i zapisz plik w kodowaniu UTF-8.

Umieść wszystkie wiersze produktu obok siebie i użyj w nich tego samego identyfikatora. Tytuł wpisz w pierwszym wierszu, a każdemu wariantowi nadaj inną kombinację wartości opcji. Na przykład koszula może mieć wiersz `Black` i wiersz `Blue` z tym samym identyfikatorem. Aby dodać następne zdjęcie, użyj wiersza zawierającego sam identyfikator i dane zdjęcia produktu.

## Przeczytaj raport i sprawdź plik ponownie

Odszukaj podany numer wiersza w arkuszu, licząc nagłówek jako wiersz 1. Najpierw popraw błędy, a potem przejrzyj ostrzeżenia zależne od ustawień importu. Na przykład zmień cenę z `$19.99` na `19.99`. Zapisz lub wklej poprawiony plik CSV i ponownie wybierz **Sprawdź CSV**.

Narzędzie sprawdza zawartość pliku. Podczas importu Shopify weryfikuje ustawienia sklepu, istniejące produkty i warianty oraz dostępność zdjęć. Zobacz [format pliku CSV z produktami Shopify](https://help.shopify.com/en/manual/products/import-export/using-csv), aby poznać znaczenie kolumn i pobrać przykładowy eksport.
