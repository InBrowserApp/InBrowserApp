## Które wiadomości z Discorda mogę wyeksportować?

[Pakiet danych Discorda](https://support.discord.com/hc/pl/articles/360004957991) zawiera wiadomości **wysłane przez Ciebie** w rozmowach prywatnych, czatach grupowych i kanałach serwerów. Poproś o nie w sekcji Ustawienia użytkownika → Dane i prywatność. Brakuje odpowiedzi innych osób i usuniętych przez Ciebie wiadomości, więc nie da się odtworzyć całej rozmowy.

## Łączenie kanałów lub eksport jednego kanału

Otwórz ZIP, aby połączyć dane z folderów kanałów. Narzędzie odczytuje tylko pliki JSON z wiadomościami. Aby wybrać jeden kanał, wypakuj z jego folderu plik `messages.json` i otwórz go osobno. Starsze pakiety z `messages.csv` zawierają już pliki CSV i nie są obsługiwane.

Limity: 512 MiB na ZIP lub łącznie, 32 MiB na plik wiadomości i 500 000 wiadomości.

Każdy wiersz zachowuje oryginalny znacznik czasu, identyfikator wiadomości, treść i linki do załączników. Dla wiadomości z `Messages/c123456789012345678/messages.json` kolumna `channel_id` zawiera `123456789012345678`. Sam plik JSON nie zawiera nazwy folderu, więc kolumna pozostaje pusta. Linki mogą wygasnąć. Konwerter zapisuje je bez pobierania załączników.

## Jak zachować długie identyfikatory w Excelu?

Wybierz **Dane → Z tekstu/CSV** i przed załadowaniem ustaw typ **Tekst** dla obu kolumn z identyfikatorami. Przy bezpośrednim otwieraniu CSV Excel może zaokrąglić identyfikatory dłuższe niż 15 cyfr. Plik UTF-8 używa przecinków jako separatorów i cudzysłowów, aby zachować podziały wiersza. Początkowy apostrof chroni komórki, które mogłyby zostać odczytane jako formuły.

Filtruj według kanału w [edytorze CSV](../csv-editor/). Zanim udostępnisz fragment, sprawdź tekst pod kątem prywatnych informacji i [usuń kolumny z danymi wrażliwymi](../csv-column-redactor/), np. linki do załączników.
