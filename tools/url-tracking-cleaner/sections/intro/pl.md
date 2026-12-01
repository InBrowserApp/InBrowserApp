## Jak usunąć parametry śledzenia z linku

Wklej adres HTTP lub HTTPS w polu **Linki do oczyszczenia**. Aby oczyścić kilka adresów URL, wpisz po jednym w wierszu. Wynik aktualizuje się podczas pisania i pokazuje liczbę oraz nazwy usuniętych parametrów. Wybierz **Kopiuj wynik**, aby skopiować listę. Narzędzie edytuje tekst w przeglądarce bez otwierania linków.

## Które parametry śledzenia są usuwane?

Narzędzie usuwa popularne tagi kampanii, takie jak `utm_source` i `utm_campaign`, identyfikatory kliknięć reklam, takie jak `fbclid` i `gclid`, oraz niektóre identyfikatory udostępnień w serwisach YouTube, Instagram, Spotify i Bilibili. Na przykład `https://example.com/search?q=coffee&utm_source=newsletter#results` zmienia się w `https://example.com/search?q=coffee#results`. Wyszukiwana fraza i fragment nadal wskazują te same wyniki.

## Co pozostaje w oczyszczonym adresie URL?

Narzędzie zachowuje ścieżkę, fragment oraz zapis, kodowanie i kolejność pozostawionych parametrów zapytania. Dotyczy to m.in. znaczników czasu YouTube i nieznanych parametrów witryn. Adresy z popularnymi polami podpisu, takimi jak `X-Amz-Signature` lub `sig`, pozostają nietknięte, ponieważ zmiana zapytania może uniemożliwić dostęp. Nieobsługiwane adresy i inne niepuste wiersze pozostają w niezmienionej postaci.
