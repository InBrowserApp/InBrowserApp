## Jak połączyć dwa pliki CSV według kolumny

Otwórz oba pliki CSV i wybierz w każdym kolumnę do dopasowania. Nagłówki mogą się różnić. W cenniku może to być `SKU`, a w eksporcie stanów magazynowych `Product code`. Umieść nagłówki kolumn w pierwszym niepustym wierszu obu plików. Wybierz **Połącz pliki**, aby połączyć rekordy.

Wartości w wybranych kolumnach muszą się dokładnie zgadzać. Na przykład `0012` i `12` to różne klucze. Puste klucze pozostają bez dopasowania. Wypróbuj przykład z cennikiem i zapasami, aby zobaczyć produkt z pasującym wpisem magazynowym, produkt bez wpisu magazynowego i zapas produktu nieobecnego w cenniku.

## Sprawdzanie dopasowań i wierszy bez pary

Widok **Dopasowane** zawiera połączone wiersze, dla których znaleziono parę. **Tylko w pierwszym pliku** i **Tylko w drugim pliku** pokazują rekordy bez odpowiednika w drugim lub pierwszym pliku. Widok **Wszystkie wiersze** zawiera zarówno dopasowane, jak i niedopasowane rekordy. Pobrany plik zawiera wszystkie wiersze z bieżącego widoku, nawet jeśli podgląd pokazuje tylko kilka pierwszych.

Raport łączy kolumny służące do dopasowania w jedną kolumnę z kluczem i dodaje status dopasowania. Pozostałe kolumny z obu plików są zachowane, a powtarzające się nagłówki otrzymują różne nazwy. Jeśli klucz się powtarza, każda dopasowana para zajmuje osobny wiersz. Na przykład jeden wiersz z ceną i dwa wiersze ze stanem magazynowym dla tego samego SKU dadzą dwa połączone wiersze.

## Jak użyć CSV w arkuszu kalkulacyjnym

Pobierasz plik CSV w kodowaniu UTF-8, który możesz zaimportować do Excela, Arkuszy Google lub LibreOffice. Jeśli potrzebujesz zachować zera wiodące, zaimportuj kolumny z identyfikatorami jako tekst. Oba pliki źródłowe są przetwarzane w przeglądarce.
