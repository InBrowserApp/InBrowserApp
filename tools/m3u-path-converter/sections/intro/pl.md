## Popraw ścieżki listy po przeniesieniu biblioteki

Lista M3U zawiera lokalizacje plików. Po skopiowaniu listy i multimediów na inne urządzenie może ona wskazywać dysk lub folder, który już nie istnieje. Otwórz tutaj listę, wybierz separator używany przez nowy odtwarzacz i sprawdź zmienione ścieżki przed zapisaniem pliku `.m3u8` w UTF-8. Zachowaj oryginał do czasu przetestowania nowej kopii.

Na przykład lista Windows zawiera `D:\Audio\Field\Rain.flac`. Ustaw oryginalny folder na `D:\Audio`, nowy folder na `/mnt/audio`, a separator na `/`. Nowy wpis to `/mnt/audio/Field/Rain.flac`. Wpis w `D:\AudioBooks` pozostanie bez zmian, ponieważ nazwa folderu musi być zgodna w całości.

## Utwórz przenośną listę M3U

Aby przechowywać listę w głównym folderze biblioteki, wpisz tylko oryginalny folder. Przykład zmieni się w `./Field/Rain.flac` z ukośnikami. Zapisz listę obok folderu `Field`. Możesz teraz przenieść całe drzewo folderów razem, jeśli odtwarzacz rozwiązuje ścieżki względne od lokalizacji listy.

Gdy oba pola folderów są puste, konwerter zmienia separatory we wszystkich lokalnych ścieżkach. Sama zmiana ukośników nie mapuje litery dysku Windows na punkt montowania Linux. Dopasowanie folderów uwzględnia wielkość liter i traktuje oba rodzaje ukośników jako separatory. Nie rozwiązuje `..` ani nie sprawdza istnienia plików.

## Co pozostaje w pliku?

Konwerter zachowuje komentarze, informacje o utworach `#EXTINF`, puste wiersze, duplikaty i kolejność wpisów. Adresy URL, w tym `file://`, pozostają bez zmian. Manifesty strumieni HLS są wykluczone. Utwory nie są kopiowane, odtwarzane ani pobierane.

Jeśli starszy plik M3U używa dawnego kodowania znaków, zapisz go najpierw jako UTF-8 za pomocą [konwertera kodowania tekstu](/pl/tools/text-encoding-converter/). Aby sprawdzić nowy układ, porównaj wynik ze ścieżkami względnymi z [generatora listy plików](/pl/tools/file-list-generator/).
