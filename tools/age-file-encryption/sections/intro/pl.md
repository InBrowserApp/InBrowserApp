## Szyfrowanie pliku w formacie age

Otwórz **Szyfruj** i wybierz plik. Wybierz **Fraza hasła**, aby zabezpieczyć go zapamiętaną frazą, albo użyj **Klucze publiczne odbiorców**, aby zaszyfrować go dla osoby posiadającej klucz age. Wpisz jednego odbiorcę w wierszu lub wybierz plik odbiorców. Każdy wymieniony odbiorca może odszyfrować wynikowy plik `.age` własnym kluczem prywatnym. Po szyfrowaniu wybierz **Pobierz plik**.

## Odszyfrowywanie pliku age w przeglądarce

Otwórz **Odszyfruj** i wybierz binarny plik age lub plik w formacie ASCII armor. Wpisz pierwotną frazę hasła albo wybierz **Klucz prywatny** i wpisz klucz lub wybierz jego plik tożsamości. Przeglądarka sprawdza zaszyfrowany plik przed udostępnieniem wyniku. Ponieważ age przechowuje zawartość pliku, nazwa odszyfrowanego pliku jest proponowana na podstawie wybranej nazwy.

## Używanie tych samych plików w wierszu poleceń age

Narzędzie obsługuje natywne klucze publiczne `age1`, hybrydowe `age1pq1` i odpowiadające im klucze prywatne. Na przykład `age -p -o report.pdf.age report.pdf` tworzy plik zaszyfrowany frazą hasła, a `age -d -i key.txt -o report.pdf report.pdf.age` otwiera plik zaszyfrowany dla odbiorców. Pliki ze współczynnikiem pracy frazy hasła powyżej 18 wymagają wiersza poleceń age. Przeglądarka przetwarza plik i dane uwierzytelniające lokalnie.
