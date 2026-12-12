## Podziel plik CSV według rozmiaru lub liczby wierszy

Wybierz **Rozmiar pliku**, gdy formularz przesyłania ogranicza rozmiar każdego CSV. Wybierz **Liczba wierszy**, gdy program importujący ogranicza liczbę rekordów. Wybierz **Podziel CSV**, pobierz ZIP i rozpakuj ponumerowane pliki przed zaimportowaniem ich po kolei.

## Jak podzielić CSV na pliki o rozmiarze do 5 MB

Ustaw **Maksymalny rozmiar pliku CSV** na `5` i wybierz **MB**. Każdy rozpakowany plik może zawierać do 5 000 000 bajtów. Dla limitu 500 KB wybierz **KB** i wpisz `500`. Jeden KB to 1 000 bajtów. Limit dotyczy każdego CSV przed kompresją, więc sam ZIP może być większy lub mniejszy.

Każda część zawiera nagłówek. Narzędzie liczy rzeczywiste zakodowane bajty, w tym cudzysłowy, znaki końca wiersza, ewentualny znacznik kolejności bajtów i dyrektywę separatora, jeśli występuje. Gdy kolejny rekord przekroczyłby limit, narzędzie rozpoczyna nowy plik. Długa notatka może sprawić, że jedna część będzie miała mniej wierszy niż inna. Jeśli rekord z nagłówkiem nie mieści się w pustej części, komunikat wskazuje wiersz danych i potrzebną liczbę bajtów. Zwiększ limit lub edytuj ten wiersz przed ponowną próbą.

## Przykład z 2 500 wierszami danych

Ustaw limit na 1 000, aby podzielić `orders.csv` na `orders-part-1.csv`, `orders-part-2.csv` i `orders-part-3.csv`. Części zawierają kolejno 1 000, 1 000 i 500 wierszy danych. Każda z nich ma też oryginalny nagłówek, więc można ją zaimportować osobno. Jeśli program do importowania danych wlicza nagłówek do limitu, przed podzieleniem pliku odejmij od tego limitu jeden wiersz.

## Nagłówki, komórki wielowierszowe i formaty plików

Pierwszy rekord jest traktowany jako nagłówek. Puste linie i znaki końca linii w polach ujętych w cudzysłowy są odczytywane zgodnie z regułami formatu CSV. Wielowierszowy adres dostawy lub notatka w komórce ujętej w cudzysłowy pozostają w tym samym wierszu danych. Wartości takie jak `00123` zachowują oryginalną postać tekstową, nawet jeśli arkusz kalkulacyjny wyświetli je później jako liczby.

Narzędzie zachowuje separator i kodowanie plików UTF-8 oraz plików UTF-16 ze znacznikiem kolejności bajtów (BOM). Pliki CSV i ZIP są przetwarzane w przeglądarce. Użyj narzędzia [Edytor CSV](../csv-editor/), aby sprawdzić nagłówki kolumn lub edytować długi rekord. Aby ponownie połączyć części, użyj narzędzia [Łączenie plików CSV](../merge-csv-files/) i zachowaj kolejność liczbową plików.
