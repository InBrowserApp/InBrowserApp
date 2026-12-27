## Jak wyeksportować wiadomości Androida do arkusza

Wybierz **XML wiadomości** utworzony przez SMS Backup & Restore firmy SyncTech. Jeśli kopia jest w ZIP, najpierw wypakuj XML. Rejestry połączeń, bazy telefonu i zrzuty ekranu mają inne formaty. Narzędzie odczytuje lokalny XML UTF-8 do 64 MiB i 100 000 wiadomości.

Sprawdź podgląd i pobierz CSV. Zaimportuj go jako UTF-8 z przecinkiem jako separatorem. Ustaw kolumny numerów telefonów i znaczników czasu jako **tekst**, aby zachować początkowe zera, plusy i długie liczby. Możesz też otworzyć plik w [edytorze CSV](/pl/tools/csv-editor/).

## Co zawiera każdy wiersz?

Konwerter stosuje [definicje pól XML SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Każdy SMS lub MMS tworzy wiersz w kolejności pliku. Powtórzone wiadomości pozostają.

- `date_ms` to oryginalny znacznik czasu w milisekundach. Na przykład `1704067200000` staje się `2024-01-01T00:00:00.000Z` w `date_utc`.
- `kind` rozróżnia SMS i MMS. `box` używa kodu skrzynki Androida: 1 dla odebranych, 2 dla wysłanych i 3 dla wersji roboczych. `read` używa 1 dla przeczytanych i 0 dla nieprzeczytanych.
- `address` i `contact_name` pochodzą z kopii. Nazw może brakować. Dla grupowych MMS użyj osobnych kolumn nadawcy i odbiorców. Nazwy kontaktów mogą nie odpowiadać adresom według pozycji.

## Dlaczego MMS może nie zawierać tekstu?

Konwerter łączy części tekstowe znakami nowego wiersza. MMS zawierający tylko zdjęcie też otrzymuje wiersz z pustą treścią. Multimedia i dane prezentacji są pomijane. Dla dużych kopii utwórz mniejszą kopię bez multimediów lub wybierz mniej rozmów.

Przetwarzanie pozostaje w przeglądarce. Do komórek mogących zostać odczytanymi jako formuły dodawany jest ochronny apostrof. Zachowaj oryginalny XML do przywracania i chroń pobrany CSV tak jak oryginalne wiadomości.
