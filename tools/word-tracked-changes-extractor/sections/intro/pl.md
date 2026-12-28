## Jak wyeksportować śledzone zmiany z Worda do Excela

Wybierz plik `.docx` programu Word, który nadal zawiera śledzone zmiany. Wyszukaj nazwisko recenzenta, frazę lub typ zmiany. Przycisk **Kopiuj listę** kopiuje wyniki jako zwykły tekst. Przycisk **Pobierz CSV** zapisuje wszystkie pasujące wpisy, także te, których jeszcze nie widać na liście. Otwórz plik CSV w Excelu, aby posortować zmiany według autora lub daty. Dokument pozostaje na Twoim urządzeniu bez zmian.

Załóżmy, że recenzent zmienia w umowie termin z **30 dni** na **45 dni**. Word może osobno zapisać usunięcie „30 dni” i wstawienie „45 dni”. Wpisz **dni**, aby zobaczyć obie pozycje. Przeniesienie tekstu również może dać dwa wpisy, po jednym dla miejsca źródłowego i docelowego.

## Jak czytać listę zmian

Każdy wiersz odpowiada jednemu fragmentowi tekstu oznaczonemu jako zmieniony. Word może podzielić jedną zmianę na kilka fragmentów. Autor i data są wyświetlane zgodnie z zapisem w pliku. Te pola mogą być puste. Kolumna „Część dokumentu” zawiera nazwę pliku wewnętrznego, np. `word/document.xml`. W każdej części numeracja akapitów zaczyna się od 1 i obejmuje puste akapity oraz akapity w komórkach tabeli. Jest niezależna od numeracji stron i elementów list.

Narzędzie odczytuje tekst główny, nagłówki, stopki oraz przypisy dolne i końcowe. Pomija komentarze, zmiany formatowania i zmiany struktury, takie jak usunięcie wiersza tabeli. Nawet jeśli lista jest pusta, dokument może zawierać śledzone zmiany. Aby sprawdzić uwagi recenzentów, [wyodrębnij komentarze z Worda](/pl/tools/word-comment-extractor/).

## Czy można odzyskać zaakceptowane zmiany?

Po zaakceptowaniu lub odrzuceniu zmiany i zapisaniu dokumentu Word zwykle usuwa jej zapis. Jeśli masz obie wersje, [porównaj dokumenty Word](/pl/tools/compare-word-documents/), aby sprawdzić różnice w treści. Przed udostępnieniem osobnej kopii sprawdź opcje [czyszczenia dokumentu Word](/pl/tools/word-document-cleaner/).

Na początku pól CSV, które arkusz kalkulacyjny mógłby odczytać jako formuły, może pojawić się ochronny apostrof. Przed udostępnieniem pliku sprawdź jego zawartość, ponieważ może obejmować usunięty tekst i nazwiska recenzentów.
