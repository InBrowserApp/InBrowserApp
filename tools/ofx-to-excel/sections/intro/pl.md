## Jak przekonwertować OFX lub QFX na Excel

Pobierz wyciąg w formacie OFX lub Quicken QFX ze swojego banku albo od wystawcy karty kredytowej i otwórz go tutaj. W podglądzie sprawdź daty transakcji, opisy, znaki kwot i waluty. Wybierz **Pobierz Excel**, aby otrzymać skoroszyt .xlsx z filtrami, lub **Pobierz CSV**, aby otrzymać plik tekstowy UTF-8 do zaimportowania w programie księgowym.

Konwerter odczytuje pliki OFX 1.x i 2.x oraz pliki QFX w tym samym formacie wyciągu. Zaksięgowane transakcje bankowe i transakcje z kart kredytowych zachowują kolejność z pliku. Jeśli plik zawiera wyciągi z kilku rachunków, kolumny z rachunkiem oraz identyfikatorami banku i oddziału pomogą odróżnić transakcje.

## Co zawiera arkusz

Każda transakcja zajmuje jeden wiersz. Jeśli dane są dostępne, eksport zawiera datę księgowania, opis, kwotę, walutę, rachunek, identyfikatory banku i oddziału, typ rachunku, typ transakcji, dodatkowy opis i identyfikator transakcji. Kwoty zachowują oryginalne znaki i walutę. Tabela obejmuje transakcje, a saldo podane na wyciągu pozostaje poza nią.

W skoroszycie Excela możesz filtrować dane w wierszu nagłówków, sortować je według daty i sumować kwoty. Podczas importowania CSV do Excela ustaw format tekstowy kolumn z rachunkiem i identyfikatorem transakcji, aby zachować zera wiodące. Przed uzgodnieniem rozrachunków sprawdź w oryginalnym wyciągu wiersze bez daty lub kwoty.

## Przetwarzanie wyciągów w przeglądarce

Konwerter odczytuje plik bezpośrednio w przeglądarce, bez łączenia się z bankiem i przesyłania wyciągu. Możesz najpierw otworzyć przykładowy wyciąg, aby sprawdzić format wyniku. Do konwersji w drugą stronę użyj konwertera CSV na OFX lub Excela na OFX.
