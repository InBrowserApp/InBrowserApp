## Przygotuj ikony aplikacji z jednego obrazu

Otwórz PNG, JPG lub WebP bez animacji. Kwadratowy obraz o wymiarach około 1024 × 1024 pikseli zapewnia więcej szczegółów ikonie iOS. Plik PNG z przezroczystym obszarem wokół grafiki daje większą kontrolę nad tłem. Wybierz kolor tła i dostosuj rozmiar grafiki, porównując podglądy dla iOS i Androida. Narzędzie wyśrodkowuje cały obraz i zachowuje jego proporcje. Zaokrąglone kształty w podglądach pokazują w przybliżeniu, jak platformy nakładają maski na ikony.

## Dodaj ikonę iOS w Xcode

W ZIP znajdziesz folder `ios/AppIcon.appiconset` z nieprzezroczystym plikiem PNG o wymiarach 1024 × 1024 i plikiem `Contents.json`. Skopiuj ten folder do `Assets.xcassets` odpowiedniego celu i wybierz AppIcon jako zestaw ikon aplikacji. Xcode tworzy rozmiary dla urządzeń z pojedynczego obrazu. Pobierany plik zawiera domyślną ikonę do katalogu zasobów. Osobną, warstwową ikonę Liquid Glass możesz przygotować w Icon Composer. [Przewodnik Apple po katalogu zasobów Xcode](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Dodaj ikony programu uruchamiającego w Android Studio

Usuń z odpowiednich folderów istniejące pliki ikon programu uruchamiającego o tych samych nazwach, nawet jeśli mają inne rozszerzenia, na przykład WebP. Skopiuj zawartość `android/res` do folderu `src/main/res` w module aplikacji. ZIP zawiera pliki dla pięciu gęstości ekranu, kwadratowe i okrągłe ikony programu uruchamiającego dla starszych urządzeń oraz oddzielne zasoby pierwszego planu i tła dla ikon adaptacyjnych w Androidzie 8 i nowszych wersjach. Narzędzie umieszcza grafikę w centralnym obszarze bezpiecznym, aby była widoczna przy różnych maskach programu uruchamiającego. Przezroczyste obszary grafiki źródłowej odsłaniają wybrane tło ikony adaptacyjnej. W manifeście aplikacji użyj `@mipmap/ic_launcher` oraz `@mipmap/ic_launcher_round`, jeśli projekt przewiduje okrągłą ikonę. [Przewodnik Androida po ikonach adaptacyjnych](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Prześlij ikonę na stronę aplikacji w Google Play

Użyj `google-play/icon-512.png` na stronie aplikacji w Play Console. To plik PNG o wymiarach 512 × 512 z wybranym tłem i bez maski. Google Play sam zaokrągla rogi. Narzędzie tworzy i pobiera ZIP w przeglądarce. [Specyfikacja ikon Google Play](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
