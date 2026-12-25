## Jak wygenerować kody QR z listy lub arkusza?

W każdym wierszu wklej jeden link, numer biletu lub numer inwentarzowy. Jeśli chcesz nadać plikom własne nazwy, skopiuj jednocześnie dwie kolumny z Excela lub Arkuszy Google. W pierwszej umieść nazwę pliku, a w drugiej treść, która ma się pojawić po zeskanowaniu kodu. Pomiń wiersz nagłówków. Tabulator między komórkami oddziela nazwę od wartości.

Jeśli pierwszy wiersz zawiera `Desk 7` i `https://example.org/7`, pierwszy plik PNG otrzyma nazwę `001-Desk 7.png`. Po zeskanowaniu kodu odczytasz tylko adres URL. Jeśli wkleisz jedną kolumnę wartości, pliki otrzymają nazwy z numerami, np. `001.png`. Numeracja pozwala odróżnić pliki o powtarzających się nazwach. Generator pomija puste wiersze i zastępuje niebezpieczne znaki w nazwach plików.

## Który format wybrać, PNG czy SVG?

Obrazy PNG mają rozmiar 768 × 768 pikseli i dobrze sprawdzają się w dokumentach i prezentacjach. Wybierz SVG, jeśli chcesz zmieniać rozmiar kodów do druku bez utraty ostrości krawędzi. Zachowaj biały margines wokół każdego kodu. Aby przygotować do druku arkusz z podpisami, skorzystaj z narzędzia [Masowe tworzenie etykiet z kodami kreskowymi i QR](/pl/tools/bulk-barcode-label-generator/).

## Sprawdź kody przed udostępnieniem

Generator tworzy statyczne kody QR. Przeglądarka koduje podany tekst bezpośrednio, bez otwierania linków ani tworzenia przekierowań. Aby zmienić zakodowany adres, trzeba wygenerować nowy obraz. Każdy, kto ma dostęp do obrazu, może odczytać jego treść.

Aby ograniczyć zużycie pamięci, generator przetwarza jednorazowo do 500 wierszy. Każdą wartość wpisz w osobnym wierszu, bez tabulatorów w jej treści. Przy poziomie korekcji błędów M na jeden kod przypada maksymalnie 2331 bajtów. Każdy znak spoza zestawu ASCII może zajmować kilka bajtów w kodowaniu UTF-8. Im krótsza treść, tym mniej gęsty kod. Zanim wydrukujesz całą serię, sprawdź kilka obrazów w docelowym rozmiarze za pomocą [czytnika kodów QR](/pl/tools/qr-code-reader/).
