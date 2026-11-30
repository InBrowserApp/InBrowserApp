## Jak sprawdzić linki Markdown w folderze

Wybierz folder repozytorium lub dokumentacji zawierający pliki Markdown i powiązane zasoby. Narzędzie sprawdza linki i obrazy, w tym linki referencyjne i linki do nagłówków w tym samym pliku. Otwórz plik źródłowy wskazany przy danym problemie, aby znaleźć link i go poprawić. Wybrane pliki są odczytywane w przeglądarce.

## Jak działają ścieżki względne i linki do nagłówków

Ścieżka taka jak `../images/logo.png` jest rozpoznawana względem folderu pliku Markdown, w którym jej użyto. Ścieżki zaczynające się od / są rozpoznawane względem wybranego folderu, zgodnie z zasadami linkowania w repozytoriach GitHub. Dla plików Markdown narzędzie sprawdza kotwice nagłówków według reguł GitHub, w tym przyrostki dodawane do powtarzających się nagłówków. Zewnętrzne adresy URL są pomijane. W przypadku linków do innych plików narzędzie sprawdza, czy plik istnieje.

## Jak naprawić niedziałające linki Markdown

Sprawdź pisownię i wielkość liter w nazwach plików i folderów. Spacje w adresie linku zapisz jako `%20`. Jeśli brakuje nagłówka, porównaj fragment po `#` z nagłówkiem w docelowym pliku Markdown. Jeśli link prowadzi poza wybrany folder, wybierz folder główny projektu zawierający cel linku i ponów sprawdzanie.
