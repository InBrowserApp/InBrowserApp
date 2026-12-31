## Jak przenieść subskrypcje YouTube do czytnika RSS?

W Google Takeout wybierz „YouTube i YouTube Music”, a na liście danych do wyeksportowania zaznacz subskrypcje. Utwórz eksport, pobierz archiwum i rozpakuj je. Otwórz tutaj plik `subscriptions.csv`. Nazwy plików i folderów mogą się różnić w zależności od języka konta.

Użyj oryginalnego pliku CSV z kolumnami zawierającymi kolejno identyfikator, adres URL i nazwę kanału. Narzędzie odczytuje rozpakowany plik lokalnie. Nie loguje się na Twoje konto, nie wysyła listy na serwer ani nie pobiera stron kanałów.

## Wybierz kanały i pobierz plik OPML

Na początku wszystkie prawidłowe kanały są zaznaczone. Wyszukaj kanały według nazwy lub identyfikatora i odznacz te, które chcesz pominąć. Aby wyeksportować tylko kilka kanałów, wyczyść pole wyszukiwania, odznacz wszystkie wyniki i zaznacz wybrane kanały. Zmiana zapytania nie wpływa na zaznaczenie.

Pobierz plik OPML i skorzystaj z funkcji importu w czytniku RSS. Wszystkie źródła trafią do folderu „YouTube”. W [edytorze OPML](../opml-editor/) możesz zmienić ich nazwy lub uporządkować je inaczej. Jeśli czytnik przyjmuje pojedyncze adresy źródeł, skopiuj wybrane adresy. Każdy znajdzie się w osobnym wierszu.

## Co z duplikatami i brakującymi kanałami?

Dla każdego unikalnego identyfikatora kanału powstaje jeden adres źródła w formacie `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. Konwerter zachowuje pierwsze wystąpienie każdego identyfikatora. Jeśli brakuje nazwy, używa zamiast niej identyfikatora. Pomija wiersze bez prawidłowego identyfikatora i nie sprawdza, czy kanał jest nadal dostępny.

Plik OPML zawiera listę subskrypcji bez filmów. Nie wprowadza zmian na koncie YouTube. Do pracy z listą obejrzanych filmów użyj narzędzia [Historia oglądania YouTube do CSV](../youtube-watch-history-to-csv/).
