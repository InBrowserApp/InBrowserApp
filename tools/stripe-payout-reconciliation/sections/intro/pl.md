## Porównaj wypłaty Stripe z wpływami na konto

W Stripe otwórz **Payout reconciliation** i pobierz plik CSV **Itemized** dla wypłat automatycznych. Uwzględnij identyfikator i datę wypłaty, identyfikator transakcji salda, kategorię raportowania, walutę, kwotę brutto, opłatę i kwotę netto. Dodaj kod referencyjny wypłaty lub identyfikator śledzenia, jeśli jest dostępny. Wyeksportuj wyciąg z tego samego rachunku za okres obejmujący te wypłaty.

Otwórz oba pliki CSV i w razie potrzeby przypisz kolumny wyciągu do pól daty, kwoty i waluty. Jeśli w pliku nie ma kolumny z walutą, wybierz walutę rachunku. Podaj kwoty w podstawowych jednostkach waluty, np. `1234.56` USD. Wpływy na wyciągu powinny mieć dodatnie kwoty. Możesz przypisać też kolumnę z numerem referencyjnym lub opisem operacji, aby ułatwić dopasowanie wypłat. Oba pliki pozostają w przeglądarce.

Dodaj nazwy kolumn w pierwszym wierszu bankowego pliku CSV. W eksporcie ze Stripe użyj kropki jako separatora dziesiętnego dla kwot.

## Sprawdź dopasowania, opłaty i zwroty dla każdej wypłaty

Narzędzie grupuje wiersze Stripe według identyfikatora wypłaty, sumuje kwoty netto i pokazuje opłaty oraz zwroty w tej samej walucie. Najpierw szuka unikalnego identyfikatora wypłaty, kodu referencyjnego lub identyfikatora śledzenia. Jeśli numer referencyjny się zgadza, ale kwota lub waluta jest inna, pozycja pozostaje w raporcie do weryfikacji. Gdy nie ma numeru referencyjnego, narzędzie sugeruje pojedynczy wpływ o tej samej kwocie i w tej samej walucie, z datą oddaloną o najwyżej trzy dni od daty wypłaty Stripe.

Jeśli pasuje kilka wpływów lub wypłat, sprawdź wyciąg przed wybraniem dopasowania. Data wypłaty Stripe jest datą raportowania. Bank może zaksięgować wpływ innego dnia. Jeśli plik bankowy obejmuje też inne wpłaty, mogą one zostać wyświetlone jako niedopasowane wpływy.

## Wyeksportuj różnice do dalszej weryfikacji

Wybierz **Eksportuj różnice**, aby zapisać w pliku CSV sugerowane dopasowania, różnice w kwocie lub walucie oraz niedopasowane wiersze. Użyj identyfikatora wypłaty i numeru wiersza wyciągu, aby znaleźć każdą pozycję w oryginalnych plikach. Informacje o polach eksportu i terminach automatycznych wypłat znajdziesz w [raporcie Stripe dotyczącym uzgadniania wypłat](https://docs.stripe.com/reports/payout-reconciliation).

Różnica to wpływ na konto pomniejszony o kwotę netto Stripe. Obliczamy ją tylko dla kwot w tej samej walucie.
