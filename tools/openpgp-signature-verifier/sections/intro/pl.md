## Jak zweryfikować podpis PGP lub GPG pliku

Wybierz pobrany plik, a następnie jego **Oddzielny podpis**. Nazwy plików podpisu często kończą się na `.asc`, `.sig` lub `.gpg`. W sekcji **Klucz publiczny** wybierz plik klucza publicznego wydawcy albo wklej jego tekst w formacie ASCII armor. Wybierz **Weryfikuj podpis**. Przeglądarka przetwarza wszystkie trzy dane lokalnie.

## Znajdź podpis pasujący do pliku

Oddzielny podpis jest osobnym plikiem OpenPGP, na przykład `release.tar.gz.asc` obok `release.tar.gz`. Wybierz tę samą wersję i platformę dla obu plików. Odpowiadające polecenie GnuPG to `gpg --verify release.tar.gz.asc release.tar.gz`. Podpisy w trybie tekstowym normalizują końce wierszy podczas weryfikacji. Użyj oryginalnego pobranego pliku w dostarczonej postaci.

## Sprawdź podpisującego i odcisk klucza publicznego

Prawidłowy podpis pasuje do pliku i podanego klucza publicznego. Porównaj odcisk klucza z odciskiem opublikowanym w zaufanym źródle. Jeśli brak pasującego klucza publicznego, uzyskaj klucz użyty do podpisania tej wersji. Jeśli weryfikacja nie powiedzie się z oczekiwanym kluczem, sprawdź, czy pobrany plik i oddzielny podpis do siebie pasują.
