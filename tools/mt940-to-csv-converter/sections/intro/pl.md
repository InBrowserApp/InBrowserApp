## Otwieranie wyciągu MT940 w Excelu

Wybierz tekstowy wyciąg bankowy SWIFT MT940, często zapisany jako `.sta`, `.mt940` lub `.txt`. Sprawdź podgląd i pobierz CSV. Konwersja odbywa się w przeglądarce. Jeśli to możliwe, użyj UTF-8. Gdy narzędzie wykryje inne kodowanie, spróbuje Windows-1252. Sprawdź nazwy i znaki diakrytyczne z oryginałem.

W Excelu zaimportuj CSV jako UTF-8 z przecinkiem jako separatorem. Ustaw rachunki, daty i referencje jako **Tekst**, aby zachować początkowe zera. Kwoty używają kropki dziesiętnej. Przed sumowaniem filtruj według rachunku i waluty.

## Jak czytać transakcje

Każdy wpis `:61:` tworzy jeden wiersz. Z perspektywy posiadacza rachunku obciążenie `D12,50` staje się **-12.50**, a uznanie `C25,00` — **25.00**. Odwrócone obciążenie (`RD`) jest dodatnie, a odwrócone uznanie (`RC`) ujemne. Salda otwarcia i zamknięcia są pomijane.

- `:25:` identyfikuje rachunek. Saldo otwarcia dostarcza walutę wyciągu.
- Data waluty pozostaje w formacie **YYMMDD**. Opcjonalna data księgowania pozostaje w formacie **MMDD**. Plik nie określa stulecia.
- CSV zachowuje kod transakcji, referencje i ewentualne szczegóły `:86:`. Kody właściwe dla banku pozostają tekstem. Apostrof na początku może chronić tekst przypominający formułę arkusza.

## Jakie pliki są obsługiwane?

Użyj kompletnych wyciągów z saldem otwarcia `:60F:` lub `:60M:` i saldem zamknięcia `:62F:` lub `:62M:`. Limit to 8 MiB i 50 000 transakcji. Konwerter nie uzgadnia sald ani nie przetwarza raportów śróddziennych MT942. Zachowaj oryginalny wyciąg do weryfikacji.

Dla wyciągów ISO 20022 XML użyj [CAMT.053 do CSV](/pl/tools/camt-to-csv-converter/). Aby utworzyć skoroszyt, użyj [CSV do XLSX](/pl/tools/csv-to-xlsx-converter/).
