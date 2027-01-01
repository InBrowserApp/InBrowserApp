## Jak wyświetlić historię połączeń z kopii zapasowej Androida

W aplikacji **SMS Backup & Restore** firmy SyncTech zaznacz historię połączeń podczas tworzenia kopii zapasowej. Skopiuj plik XML z historią połączeń na to urządzenie i otwórz go tutaj. Jeśli masz archiwum ZIP, najpierw je rozpakuj. Wybierz plik XML w kodowaniu UTF-8 o rozmiarze do 32 MiB, zawierający maksymalnie 100000 połączeń. Do osobnego pliku z wiadomościami użyj [konwertera kopii SMS na CSV](/pl/tools/sms-backup-to-csv-converter/).

## Jak znaleźć nieodebrane połączenia lub sprawdzić łączny czas rozmów

Najnowsze połączenia są na górze listy. Wyszukaj kontakt po nazwie lub numerze telefonu i wybierz typ połączenia. Możesz na przykład wyświetlić wszystkie nieodebrane połączenia z jednego numeru. Połączenia odrzucone i zablokowane mają osobne filtry. W przypadku numeru zastrzeżonego pole numeru może być puste, a w starszych kopiach może zawierać kod ujemny.

Liczba połączeń i łączny czas obejmują wszystkie wyniki, również powtarzające się wpisy. Czas jest podawany w godzinach, minutach i sekundach. Dwa połączenia wychodzące trwające 90 i 45 sekund dają w sumie `00:02:15`. Suma wynika z zapisanych czasów rozmów. Operator może naliczać opłaty według innych zasad. Godziny są podane w czasie UTC, więc data może się różnić od tej na telefonie.

## Jak wyeksportować historię połączeń do arkusza kalkulacyjnego

Pobierz przefiltrowaną listę jako plik CSV w kodowaniu UTF-8. Każdy wiersz zawiera datę i godzinę w UTC, oryginalny czas uniksowy w milisekundach, numer telefonu, nazwę kontaktu, typ i kod połączenia, czas trwania w sekundach oraz kod prezentacji numeru, jeśli jest dostępny. Eksport pomija identyfikatory kart SIM i cyfry wybrane po nawiązaniu połączenia. Szczegóły znajdziesz w [opisie pól XML firmy SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/).

Importuj numery telefonów jako tekst, aby zachować zera na początku. Apostrof chroni wartości, które arkusz mógłby odczytać jako formuły, w tym numery zaczynające się od znaku plus. Dane są przetwarzane w tej przeglądarce. Zachowaj pobrany plik dla siebie lub [ukryj kolumny z poufnymi danymi](/pl/tools/csv-column-redactor/) przed jego udostępnieniem.
