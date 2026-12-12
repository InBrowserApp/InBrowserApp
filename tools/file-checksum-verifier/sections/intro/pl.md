## Jak sprawdzić sumę kontrolną pliku

Wybierz instalator, obraz ISO, archiwum lub kopię zapasową do sprawdzenia. Skopiuj sumę ze strony wydawcy lub pliku sum, wklej ją w polu **Opublikowana suma kontrolna** i wybierz **Sprawdź sumę**. Narzędzie wykryje algorytm i porówna sumę z bajtami pliku. Odczytuje plik na Twoim urządzeniu, bez przesyłania go.

## Jakie formaty można wkleić?

Narzędzie akceptuje szesnastkowe wartości MD5, SHA-1, SHA-256, SHA-384 i SHA-512 zapisane wielkimi lub małymi literami. Możesz też wkleić wiersz taki jak `SHA256 (release.zip) = …` albo skrót i nazwę pliku z `sha256sum`. Po wklejeniu listy, np. `SHA256SUMS`, narzędzie wyszuka wpis dla wybranej nazwy pliku. Jeśli nazwa pobranego pliku została zmieniona, wklej osobno jego pierwotny wiersz.

## Sprawdź folder względem SHA256SUMS

Wybierz **Wiele plików** i folder z pobranymi plikami. Otwórz plik sum kontrolnych wydawcy w UTF-8 lub wklej listę, a następnie wybierz **Sprawdź pliki**. Jeśli lista zawiera tylko nazwy plików, możesz też wybrać pojedyncze pliki. Przetwarzanie odbywa się w przeglądarce.

Jeśli na przykład lista zawiera `images/disk.iso` i `docs/guide.pdf`, wybierz folder zawierający zarówno `images`, jak i `docs`. W ścieżkach rozróżniana jest wielkość liter i używane są ukośniki. Początkowe `./` jest opcjonalne. Pliki o tej samej nazwie w różnych folderach są sprawdzane osobno. Puste wiersze i komentarze zaczynające się od `#` są pomijane.

Raport zawiera jeden wynik dla każdej ścieżki i algorytmu. Brak oznacza, że żaden wybrany plik nie pasował do ścieżki. Nieczytelnego pliku nie można było sprawdzić. Pliki spoza listy są zliczane i pomijane, w tym sam plik sum kontrolnych, jeśli został wybrany. Użyj **Pokaż tylko problemy**, aby przejrzeć różnice, lub **Pobierz raport CSV**, aby otrzymać wszystkie wymienione sumy i obliczone wartości.

## Co oznacza zgodność sum?

Zgodność potwierdza, że plik daje taki sam skrót jak podana wartość referencyjna. Przy sprawdzaniu pobranych plików pobierz wartość referencyjną od wydawcy i wybierz SHA-256 lub silniejszy algorytm, jeśli jest dostępny. MD5 i SHA-1 przydają się do porównywania starszych plików z istniejącymi zapisami. Jeśli wydawca podpisuje sumy, sprawdź podpis, aby ustalić pochodzenie wartości referencyjnej. [Poradnik weryfikacji Ubuntu](https://ubuntu.com/tutorials/how-to-verify-ubuntu) wyjaśnia działanie obu kontroli.

## Dlaczego sumy się nie zgadzają?

Upewnij się, że wartość referencyjna dotyczy tej samej wersji, systemu operacyjnego i architektury. Porównaj plik w pobranej postaci, przed rozpakowaniem lub edycją. Jeśli wartość jest prawidłowa, pobierz plik ponownie od wydawcy i powtórz sprawdzenie. Kolejna niezgodność oznacza, że pobrane bajty nadal różnią się od wartości referencyjnej.
