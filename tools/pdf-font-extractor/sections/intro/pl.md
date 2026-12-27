## Jak wyodrębnić fonty z PDF

Wybierz PDF, aby znaleźć osadzone programy fontów w zasobach stron i zagnieżdżonych formularzach. Pobierz jeden plik lub zapisz kilka razem w ZIP. Narzędzie odczytuje PDF lokalnie, bez instalowania i renderowania fontów. Wyodrębniaj i wykorzystuj font ponownie tylko wtedy, gdy pozwalają na to licencja i posiadane uprawnienia.

Na przykład dwie strony mogą odwoływać się do tego samego osadzonego fontu. Dla wspólnego strumienia otrzymasz jeden plik. Osobne strumienie o tej samej nazwie fontu otrzymują różne numerowane nazwy plików, dzięki czemu nie nadpiszą się w ZIP.

## Co oznacza prefiks podzbioru?

Nazwa taka jak `ABCDEF+ExampleSans` sugeruje, że PDF zawiera podzbiór. Podczas eksportu mogły zostać zapisane tylko glify potrzebne do wyświetlenia dokumentu. Wyodrębnienie tych danych nie przywróci brakujących liter ani pierwotnego mapowania znaków. Nawet plik bez prefiksu może być niekompletny.

- Pliki **TrueType i OpenType** mają rozszerzenia `.ttf` lub `.otf`. W PDF może brakować tabel wymaganych przez aplikacje komputerowe. Sprawdź zaufany plik w [przeglądarce plików fontów](../font-file-viewer/).
- Programy **CFF i Type 1** są zapisywane jako surowe dane `.cff` i `.type1` dla specjalistycznych narzędzi. Nie są konwertowane do OpenType ani pakowane jako pliki PFB.

## Dlaczego brakuje niektórych fontów?

PDF może odwoływać się do fontów na urządzeniu czytelnika, rysować litery jako krzywe lub zawierać skan. Fonty Type 3 definiują glify za pomocą poleceń rysowania PDF i nie mają osobnego pliku fontu. Sprawdź odwołania na stronach i stan osadzenia za pomocą [narzędzia do sprawdzania fontów PDF](../pdf-font-checker/). Aby skopiować słowa, użyj [narzędzia do wyodrębniania tekstu z PDF](../pdf-text-extractor/).

Narzędzie obsługuje nieskompresowane strumienie fontów oraz strumienie skompresowane metodą Flate. Pomija nieobsługiwane kodowania i nie otwiera zaszyfrowanych plików PDF. Limity to 32 MiB na PDF, 2000 stron, 200 różnych strumieni fontów i łącznie 64 MiB zdekodowanych danych fontów.
