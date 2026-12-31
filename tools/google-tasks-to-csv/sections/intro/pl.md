## Jak wyeksportować Listę zadań Google do Excela lub Arkuszy Google?

W [Google Takeout](https://takeout.google.com/) odznacz wszystkie usługi, wybierz Listę zadań Google i utwórz eksport. Pobierz i rozpakuj archiwum, a następnie otwórz tutaj plik `Tasks.json` z folderu Tasks. Sprawdź podgląd i pobierz plik CSV. Konwersja odbywa się w przeglądarce bez dostępu do Twojego konta Google.

## Jak listy i podzadania trafiają do arkusza?

Każde zadanie zajmuje osobny wiersz zgodnie z kolejnością w pliku. Jeśli „Zarezerwować salę” jest podzadaniem zadania „Zaplanować warsztaty”, w arkuszu znajdą się oba wpisy. W wierszu podzadania w kolumnie `Parent task` pojawi się „Zaplanować warsztaty”. Identyfikator zadania nadrzędnego jest wyszukiwany tylko na tej samej liście. Jeśli zadania brakuje lub identyfikator nie jest jednoznaczny, pole tytułu zadania nadrzędnego pozostaje puste, ale jego identyfikator trafia do pliku.

Plik CSV ma angielskie nagłówki i zachowuje kody stanu, takie jak `needsAction` i `completed`. Zawiera też ukończone zadania oraz usunięte i ukryte wpisy, jeśli występują w eksporcie. Aby wykluczyć usunięte i ukryte wpisy, ustaw filtry w kolumnach `Deleted` i `Hidden`. Wpisy, które nie mają ani tytułu, ani notatek, ani identyfikatora, są pomijane.

## Termin wykonania i planowane rozpoczęcie

Termin wykonania może różnić się od planowanego początku zadania. Plik CSV zawiera osobne kolumny `Due` i `Scheduled start`. Jeśli czas rozpoczęcia oznaczono jako aktualny, zostanie użyty w eksporcie. W przeciwnym razie zostanie użyty pierwszy dostępny czas rozpoczęcia. Daty zachowują oryginalne strefy czasowe. Plik przedstawia stan z chwili eksportu i nie odtwarza cyklicznych przypomnień.

Zaimportuj plik CSV w kodowaniu UTF-8 i ustaw format tekstowy kolumn z identyfikatorami i datami, aby uniknąć automatycznych zmian. Wartości, które mogą zostać odczytane jako formuły, są poprzedzane apostrofem. Przed udostępnieniem sprawdź prywatne notatki w [edytorze CSV](/pl/tools/csv-editor/) lub [przekonwertuj CSV na XLSX](/pl/tools/csv-to-xlsx-converter/), aby utworzyć skoroszyt programu Excel.
