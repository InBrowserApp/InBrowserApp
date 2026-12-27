## Jak otworzyć plik RIS w Excelu

Wyeksportuj opisy z bazy naukowej lub menedżera bibliografii, takiego jak Zotero albo EndNote. Wybierz RIS i dołącz abstrakty oraz słowa kluczowe, jeśli są potrzebne do selekcji. Upuść tutaj plik UTF-8, sprawdź podgląd i pobierz CSV. W Excelu lub Google Sheets zaimportuj go jako plik rozdzielany przecinkami. Ustaw kolumny identyfikatorów i dat jako tekst, aby zachować początkowe zera i oryginalne daty.

Każdy opis, także duplikat, staje się jednym wierszem. Konwerter działa lokalnie i nie wyszukuje brakujących metadanych. Limit pliku to 10 MiB, a tabeli milion komórek.

## Co oznaczają nagłówki kolumn?

CSV zachowuje oryginalne dwuznakowe znaczniki RIS jako nagłówki. Rekord zaczyna się od `TY` (typ), a kończy na `ER`, który oznacza granicę i nie ma kolumny. Typowe pola to `TI` dla tytułu, `AU` dla autora, `PY` dla daty publikacji, `DO` dla DOI, `AB` dla abstraktu i `KW` dla słów kluczowych.

Na przykład dwa wiersze `AU` zawierające **Lee, Kim** i **Costa, Ana** stają się **Lee, Kim | Costa, Ana** w jednej komórce. Zawinięte wiersze są łączone spacjami. Brakujące pola pozostają puste. Alternatywne znaczniki, takie jak `TI` i `T1`, pozostają osobnymi kolumnami, nawet jeśli podgląd pokazuje oba jako tytuły. Apostrof na początku chroni tekst, który arkusz mógłby odczytać jako formułę.

## Przygotowanie przeglądu literatury

Posortuj arkusz według roku lub dodaj kolumny na decyzje o włączeniu i notatki. Zachowaj plik RIS jako oryginalną bibliotekę. Do BibTeX lub sformatowanych cytowań użyj [konwertera bibliografii](/pl/tools/bibliography-converter/). Aby przed selekcją sprawdzić powtarzające się DOI, wypróbuj [narzędzie do usuwania duplikatów CSV](/pl/tools/csv-duplicate-remover/).
