## Sprawdź plik produktowy Google Shopping przed przesłaniem

Otwórz plik produktowy dla Google Merchant Center lub wklej jego treść. Narzędzie odczytuje tekst rozdzielany tabulatorami oraz pliki XML Google w formacie RSS lub Atom. Możesz też sprawdzić dane CSV, zanim zapiszesz je jako plik rozdzielany tabulatorami dla Merchant Center. Wybierz **Wypróbuj przykład**, aby zobaczyć, jak raport wskazuje brakujące atrybuty i błędne linki. Plik jest przetwarzany w przeglądarce.

## Popraw atrybuty, ceny, dostępność i linki

Każdy produkt wymaga unikalnego atrybutu `id` i podstawowych danych, takich jak tytuł, opis, link do produktu, link do zdjęcia, cena i dostępność. Używaj angielskich nazw atrybutów i znaków podkreślenia w nazwach takich jak `image_link`. Raport wskazuje wiersz arkusza lub pozycję produktu w XML i wyświetla identyfikator, jeśli jest dostępny.

Zapisuj ceny w formacie `19.99 USD`, z kropką dziesiętną i trzyliterowym kodem waluty. Dostępność określ jako `in_stock`, `out_of_stock`, `preorder` lub `backorder`. Dodaj `availability_date` dla produktów w przedsprzedaży lub z odroczoną realizacją zamówienia. Używaj pełnych linków HTTP lub HTTPS, a spacje w adresach zapisuj jako `%20`.

## Ponownie sprawdź poprawiony plik

Zmień oryginalny plik, a następnie otwórz go ponownie lub wklej zaktualizowane dane i wybierz **Sprawdź plik**. W plikach tekstowych pierwszy wiersz to nagłówek. W plikach XML numeracja produktów odpowiada ich kolejności w pliku.

Narzędzie sprawdza zawartość pliku i format linków. Merchant Center porównuje także dane ze stronami produktów i stosuje reguły zależne od rynku, kategorii i konta. Te wymagania i dodatkowe atrybuty znajdziesz w [specyfikacji danych produktów Google](https://support.google.com/merchants/answer/7052112?hl=en).
