## Jak otworzyć plik MBTiles

Wybierz lub przeciągnij plik `.mbtiles`. Przeglądarka otworzy archiwum SQLite i wyświetli mapę w pobliżu zapisanego środka lub dopasuje widok do zasięgu kafelków. Przesuwaj i powiększaj mapę, aby obejrzeć kafelki. Wybierz **Dopasuj widok do zasięgu**, aby wrócić do obszaru danych. Wypróbuj przykład, aby zobaczyć warstwy wektorowe przed otwarciem własnego pliku.

## Obrazy rastrowe i kafelki wektorowe

Archiwa rastrowe zawierają obrazy gotowe do wyświetlenia, na przykład kafelki PNG, JPEG, WebP lub AVIF. Archiwa wektorowe zawierają kafelki w formacie Mapbox Vector Tiles (MVT, często oznaczane jako PBF). Podgląd używa prostego stylu, więc kolory i etykiety mogą się różnić od tych na oryginalnej mapie. Włączaj i wyłączaj warstwy wektorowe, aby odizolować obiekty. Wybierz obiekt, aby odczytać jego atrybuty.

## Sprawdzanie poziomów powiększenia i zasięgu

W szczegółach archiwum znajdziesz format kafelków, dostępne poziomy powiększenia i zasięg geograficzny. Pusty obszar może oznaczać, że nie ma dla niego kafelków. Dopasuj widok do zasięgu i wybierz jeden z dostępnych poziomów powiększenia, aby znaleźć obszar z danymi. Podany zasięg i poziomy powiększenia dotyczą całego archiwum, więc niektóre obszary mogą mieć mniej poziomów.

## Otwieranie mapy bez wysyłania pliku

Plik MBTiles pozostaje w przeglądarce. Odczyt bazy SQLite odbywa się w tle. Dostępna pamięć przeglądarki może ograniczać rozmiar otwieranych plików. Podgląd używa kafelków z archiwum, bez pobierania zewnętrznego podkładu mapowego.
