## Eksport skrzynki pocztowej do arkusza kalkulacyjnego

Wybierz jeden plik MBOX, aby utworzyć przeszukiwalny wykaz wiadomości. Podgląd pokazuje do dziesięciu wiadomości. Pobierz CSV, aby filtrować całą skrzynkę według nadawcy lub znaleźć odpowiedzi o danym temacie. Każda wiadomość zajmuje osobny wiersz w kolejności z pliku, nawet w tym samym wątku.

- **Gmail** Rozpakuj archiwum Google Takeout i wybierz plik `.mbox` w folderze Mail.
- **Thunderbird** Dla folderu MBOX wybierz plik o nazwie takiej jak `Inbox`. Odpowiadający mu plik `Inbox.msf` jest tylko indeksem.
- **Apple Mail** Otwórz wyeksportowany folder `.mbox` i wybierz plik o nazwie `mbox`.

## Co zawiera plik CSV?

Nazwy pięciu kolumn są takie same we wszystkich językach. `Date` zachowuje oryginalny zapis daty i strefę czasową z nagłówka. `From` i `To` zawierają nazwy i adresy. `Subject` zawiera zdekodowany temat, a `Message-ID` pomaga znaleźć kopie tej samej wiadomości. Brakujące wartości pozostają puste. Dwaj odbiorcy jednej wiadomości trafiają do tej samej komórki.

Importuj plik w kodowaniu UTF-8 z przecinkiem jako separatorem. Ustaw kolumny jako tekstowe, aby zachować oryginalne daty. Początkowy apostrof chroni tekst, który mógłby zostać odczytany jako formuła. CSV nadal może ujawniać prywatne adresy i tematy.

Porównaj wynik z liczbą pojedynczych wiadomości w programie pocztowym. Uszkodzone separatory mogą powodować pomijanie wiadomości. Konwerter odczytuje do 64 KiB nagłówków każdej wiadomości.

Eksport pomija treść i załączniki. Pełne wiadomości przeczytasz w [przeglądarce MBOX](../mbox-viewer/). Do pojedynczych plików EML, EMLX lub MSG użyj [konwertera e-maili na CSV](../email-to-csv-converter/).
