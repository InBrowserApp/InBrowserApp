## Jak podzielić plik na części

Wybierz plik w sekcji **Podziel plik** i ustaw maksymalny rozmiar części. Plik 250 MiB podzielony przy rozmiarze 100 MiB da dwie części po 100 MiB i jedną o rozmiarze 50 MiB. Pobierz części osobno lub użyj **Pobierz części jako ZIP**, aby zapisać je razem. Rozpakuj ZIP, aby uzyskać osobne części do przesłania.

## Jak połączyć ponumerowane części pliku

Otwórz **Połącz części** i wybierz wszystkie części jednego pliku. Narzędzie odczytuje numery z nazw i ustawia części w kolejności numerycznej. Obsługuje nazwy takie jak `backup.bin.part001-of-003` oraz proste sufiksy liczbowe, np. `backup.bin.001`. Gdy zestaw będzie gotowy, wybierz **Pobierz połączony plik**, aby odzyskać `backup.bin`.

## Sprawdź, czy wszystkie części są dostępne

Zachowaj każdą wygenerowaną nazwę wraz z numerem i liczbą wszystkich części. W zestawie trzech części `backup.bin.part001-of-003` i `backup.bin.part002-of-003` wskazują narzędziu brak części 3. Proste sufiksy takie jak `.001` określają kolejność. Łącząc ten format, wybierz cały zestaw, w tym ostatnią część. Dzielenie i łączenie operują na surowych bajtach na Twoim urządzeniu.
