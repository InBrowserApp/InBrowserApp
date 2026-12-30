## Jak wyeksportować posty X do CSV

Poproś o kopię danych w ustawieniach konta X (dawniej Twitter). Gdy pobieranie będzie gotowe, rozpakuj ZIP na urządzeniu i otwórz folder `data`. Wybierz `tweets.js` lub starszy `tweet.js`. Jeśli są też pliki takie jak `tweets-part1.js`, wybierz je razem.

Sprawdź podgląd do dziesięciu postów i pobierz pełny CSV. Odczytywane są tylko wybrane pliki postów. Konwerter nie potrzebuje hasła, wiadomości prywatnych ani folderu multimediów. Odczytuje JSON w przypisaniu archiwum bez uruchamiania JavaScriptu.

## Co zawiera każdy wiersz?

Każdy czytelny post to jeden wiersz. Pierwsze kolumny pokazują czas UTC, zarchiwizowany tekst, polubienia i ponowne publikacje. Na przykład dwa pliki z 80 i 20 poprawnymi postami dają **100 wierszy** oraz nagłówek. Wiersze zachowują kolejność wyboru plików, a potem kolejność archiwum. Powtórzone posty pozostają.

CSV zawiera też, jeśli dostępne, ID i link posta, język, dane odpowiedzi, hashtagi i rozwinięte linki. Liczby odpowiadają dacie eksportu. Krótkie linki pozostają jak w archiwum. Multimedia i osobne pliki długich postów są pomijane. Wpisy bez użytecznego ID lub pola tekstu liczą się jako pominięte.

## Jak zachować długie ID w Excelu

Importuj plik UTF-8 jako dane rozdzielone przecinkami. Przed załadowaniem ustaw kolumny ID postów i odpowiedzi jako **Tekst**. Bezpośrednie otwarcie może zaokrąglić długie liczby. Pola mogące uruchomić formułę arkusza mogą otrzymać ochronny apostrof.

Użyj [CSV Editor](../csv-editor/) do filtrowania wierszy lub [CSV Column Redactor](../csv-column-redactor/) do usunięcia poufnych kolumn przed udostępnieniem. Sprawdź też tekst postów pod kątem danych osobowych.
