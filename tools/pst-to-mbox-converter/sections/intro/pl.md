## Jak przekonwertować folder poczty z pliku PST Outlooka na MBOX

Wybierz lub przeciągnij tutaj plik danych programu Outlook (`.pst`), wybierz folder, np. Skrzynkę odbiorczą lub Elementy wysłane, i kliknij **Eksportuj do MBOX**. Gdy plik `.mbox` będzie gotowy, pobierz go. Każdy plik MBOX zawiera wiadomości znajdujące się bezpośrednio w wybranym folderze. Aby przenieść podfolder, wybierz go i powtórz eksport. Możesz zacząć od małego folderu i sprawdzić wynik w nowym programie pocztowym przed przeniesieniem pozostałych.

Aby utworzyć plik PST, otwórz klasycznego Outlooka dla Windows i wybierz **Plik → Otwórz i eksportuj → Importuj/Eksportuj → Eksportuj do pliku → Plik danych programu Outlook (.pst)**. Wybierz folder, którego kopię chcesz utworzyć. Uwzględnij podfoldery, jeśli chcesz je później wyeksportować pojedynczo. Jeżeli masz już kopię zapasową PST, otwórz ją bezpośrednio tutaj.

## Jak zaimportować MBOX do Apple Mail lub Thunderbirda

- **Apple Mail na Macu:** W aplikacji Poczta wybierz **Plik → Importuj skrzynki pocztowe**, wybierz **Pliki w formacie mbox** i wskaż pobrany plik. Zaimportowane wiadomości znajdziesz w skrzynce **Import** na pasku bocznym. Przenieś je do wybranej skrzynki pocztowej.
- **Thunderbird:** Zainstaluj [dodatek ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/). W sekcji **Foldery lokalne** kliknij prawym przyciskiem myszy folder docelowy. Otwórz menu dodatku i wybierz opcję importowania pliku MBOX.

Przed importem możesz otworzyć plik w [Przeglądarce MBOX](../mbox-viewer/) i sprawdzić wiadomości. Jeśli potrzebujesz osobnego pliku dla każdej wiadomości, użyj [Konwertera MBOX na EML](../mbox-to-eml-converter/).

## Co zawiera wyeksportowany plik

MBOX przechowuje wiele wiadomości w jednym pliku. Konwerter odtwarza każdą wiadomość z pliku PST, uwzględniając zapisane daty, gdy są dostępne, czytelną treść w formacie tekstowym i HTML oraz pliki zapisane jako załączniki. Kontakty, wydarzenia kalendarza i zadania pozostają w pliku PST. Kategorie i reguły pozostają w Outlooku. Plik MBOX zawiera zachowane daty i godziny w czasie UTC. Osadzone elementy Outlooka i wiadomości, których treść zapisano wyłącznie w formacie RTF, mogą być niekompletne. Jeśli konwerter zgłosi brak części zawartości, porównaj folder z oryginałem, zanim użyjesz wyniku jako kopii zapasowej.

Przeglądarka odczytuje plik PST i tworzy plik MBOX na Twoim urządzeniu. Możesz przekonwertować posiadane archiwum bez logowania i instalowania Outlooka. W przypadku dużego archiwum zacznij od mniejszego folderu. Jeśli masz plik pamięci podręcznej OST, najpierw wyeksportuj plik PST z Outlooka.
