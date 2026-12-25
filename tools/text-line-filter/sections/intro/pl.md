## Jak zachować lub usunąć wiersze zawierające tekst

Wklej dziennik, kolumnę identyfikatorów zamówień lub listę ścieżek. Wpisz szukany tekst i wybierz **Zachowaj**, aby wyodrębnić pasujące wiersze, lub **Usuń**, aby je wykluczyć. Oryginał pozostaje bez zmian. Skopiuj przefiltrowane wiersze lub zapisz je jako plik tekstowy UTF-8.

Na przykład wyszukaj `error` w tych trzech wierszach.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

Domyślne wyszukiwanie zachowuje dwa ostatnie wiersze, ponieważ `error` występuje również w `errors`. Wyszukaj `ERROR` z włączoną opcją **Uwzględniaj wielkość liter**, aby zachować tylko wiersz o przekroczeniu czasu.

## Dopasowanie początku lub końca wiersza

Użyj **Zaczyna się od** i `#`, aby usunąć wiersze komentarzy. Spacja przed `#` uniemożliwia dopasowanie. Użyj **Kończy się na** i `.pdf`, aby zachować ścieżki PDF. Kropka jest traktowana dosłownie, a spacja po rozszerzeniu ma znaczenie.

Filtr zachowuje kolejność, odstępy i duplikaty wybranych wierszy. Puste wiersze są liczone, ale końcowy znak nowego wiersza nie dodaje kolejnego wiersza. Aby usunąć duplikaty lub posortować wynik, użyj narzędzia [Sortowanie wierszy tekstu](/pl/tools/text-line-sorter/).
