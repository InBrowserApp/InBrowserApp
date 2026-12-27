## Konwersja formatów adresów MAC

Wklej po jednym 48-bitowym adresie MAC w każdym wierszu. Możesz mieszać formaty w różnych wierszach. Wybierz format wyniku i w razie potrzeby włącz małe litery. Skopiuj kolumnę do arkusza kalkulacyjnego lub pobierz plik tekstowy. Lista pozostaje w przeglądarce.

Na przykład eksport inwentarza systemu Windows może zawierać `00-00-5E-00-53-AB`, a przełącznik Cisco podawać ten sam adres jako `0000.5e00.53ab`. Aby porównać listy, sformatuj je tak samo i użyj [porównywarki list](../list-comparer/).

## Cztery sposoby zapisu tego samego adresu

- **Dwukropki** oddzielają sześć bajtów, jak w `00:00:5E:00:53:AB`.
- **Łączniki** również oddzielają bajty, jak w `00-00-5E-00-53-AB`.
- **Kropki Cisco** oddzielają trzy grupy po cztery cyfry, jak w `0000.5E00.53AB`.
- **Zapis szesnastkowy bez separatorów** zawiera wszystkie 12 cyfr, jak w `00005E0053AB`.

Zmiana separatorów lub wielkości liter nie zmienia żadnego z 48 bitów. Zera początkowe, duplikaty i kolejność niepustych wierszy są zachowane. Przed wklejeniem ustaw format komórek arkusza na tekstowy, aby uniknąć automatycznej konwersji liczb.

## Dlaczego wiersz jest nieprawidłowy?

Użyj cyfr `0–9` i liter `A–F` lub `a–f`. Sprawdź, czy nie brakuje zer, nie zmieszano separatorów i nie dodano kolumn. Prefiks producenta ani identyfikator 64-bitowy nie jest pełnym 48-bitowym adresem. Przed eksportem wybierz pierwszy nieprawidłowy wiersz i popraw go. Jedna partia może zawierać do 5,000 adresów i 100,000 znaków.

Narzędzie sprawdza tylko składnię. Nie potwierdza własności urządzenia ani nie zmienia ustawień sieci. Aby sprawdzić zarejestrowany prefiks, użyj [wyszukiwarki adresów MAC](../mac-address-lookup/).
