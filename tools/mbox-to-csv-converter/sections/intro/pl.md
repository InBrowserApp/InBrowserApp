## Eksport skrzynki do arkusza

Wybierz jeden plik MBOX, aby utworzyć przeszukiwalny indeks poczty. Podgląd pokazuje do dziesięciu wiadomości. Pobierz CSV, aby filtrować całą skrzynkę według nadawcy lub znaleźć odpowiedzi o określonym temacie. Każda wiadomość ma własny wiersz w kolejności pliku, także w tej samej rozmowie.

- **Gmail:** Rozpakuj archiwum Google Takeout i wybierz plik `.mbox` w folderze Mail.
- **Thunderbird:** Dla folderu MBOX wybierz plik o nazwie na przykład `Inbox`. Odpowiadający mu `Inbox.msf` jest tylko indeksem.
- **Apple Mail:** Otwórz wyeksportowany folder `.mbox` i wybierz plik `mbox`.

## Co zawiera CSV

Pięć nazw kolumn pozostaje takich samych we wszystkich językach. `Date` zachowuje tekst nagłówka i strefę czasową. `From` i `To` zawierają nazwy i adresy. `Subject` zawiera odkodowany temat, a `Message-ID` pomaga rozpoznać kopie. Brakujące wartości pozostają puste. Na przykład dwóch odbiorców znajduje się w jednej komórce.

Importuj plik jako UTF-8 z przecinkiem jako separatorem. Wybierz kolumny tekstowe, aby zachować zapis dat. Apostrof chroni tekst, który mógłby zostać odczytany jako formuła arkusza. CSV nadal może ujawniać prywatne adresy i tematy.

Treści wiadomości i załączniki są pomijane. Aby przeczytać cały e-mail, użyj [MBOX Viewer](../mbox-viewer/). Dla osobnych plików EML, EMLX lub MSG użyj [Email to CSV Converter](../email-to-csv-converter/).
