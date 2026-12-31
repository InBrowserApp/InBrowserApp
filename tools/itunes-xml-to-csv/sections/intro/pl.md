## Jak wyeksportować bibliotekę lub playlistę do XML?

W aplikacji Muzyka na Macu wybierz **Plik → Biblioteka → Eksportuj bibliotekę muzyczną**. Aby wyeksportować jedną playlistę, zaznacz ją, wybierz **Plik → Biblioteka → Eksportuj playlistę** i ustaw format XML. Możesz też otworzyć starszą kopię zapasową o nazwie iTunes Music Library.xml. Bazę danych iTunes z rozszerzeniem .itl lub pakiet .musiclibrary trzeba najpierw wyeksportować do XML.

Wybierz plik XML, sprawdź utwory w podglądzie i pobierz plik CSV. Nie musisz się logować ani mieć dostępu do plików audio. W przypadku playlisty M3U lub M3U8 użyj [konwertera M3U na CSV](../m3u-to-csv-converter/).

## Dlaczego liczba wierszy może się zmienić?

Po wybraniu opcji „Wszystkie utwory z pliku XML” każdy wpis w słowniku Tracks trafia do osobnego wiersza w kolejności z pliku XML. Po wybraniu playlisty o kolejności wierszy decyduje lista identyfikatorów utworów. Na przykład identyfikatory 42, 7 i 42 dają trzy wiersze, choć dotyczą tylko dwóch różnych utworów. Konwerter zlicza i pomija odwołania do brakujących utworów. W przypadku playlist inteligentnych korzysta z pozycji zapisanych w eksporcie bez ponownego stosowania reguł.

## Jak odczytać plik CSV w Excelu?

Posortuj utwory według liczby odtworzeń, aby znaleźć te najczęściej słuchane, lub według daty dodania, aby zobaczyć najnowsze pozycje. Puste pole oznacza, że w eksporcie zabrakło danej wartości. Ocena 80 w skali 0–100 odpowiada czterem gwiazdkom na pięć. Czas trwania podany jest w milisekundach, więc 180000 oznacza trzy minuty.

Zaimportuj plik CSV w kodowaniu UTF-8 z przecinkiem jako separatorem i ustaw format tekstowy dla identyfikatorów. Wartości przypominające formuły są zabezpieczone apostrofem na początku. Lokalne ścieżki do plików są pomijane, ale historia słuchania może zawierać prywatne informacje. Sprawdź plik przed udostępnieniem lub [przekonwertuj CSV na skoroszyt programu Excel](../csv-to-xlsx-converter/).
