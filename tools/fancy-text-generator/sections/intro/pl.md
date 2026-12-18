## Kopiowanie ozdobnego tekstu do profilu lub wiadomości

Zastąp przykład krótką nazwą, opisem profilu lub podpisem. Porównaj podglądy i skopiuj wybrany styl. Na przykład `Mia 24` staje się pogrubionym `𝐌𝐢𝐚 𝟐𝟒` lub zakreślonym `Ⓜⓘⓐ ②④`. Wklej wynik w docelowej aplikacji i sprawdź wygląd przed publikacją.

Każdy styl zastępuje zwykłe litery znakami Unicode. Znaki zachowują wygląd również w zwykłym polu tekstowym. Nie trzeba instalować czcionki. Do tworzenia dużych obrazów z małych znaków użyj [generatora grafiki ASCII](/pl/tools/ascii-art-generator/).

## Które znaki się zmieniają?

Generator zmienia A–Z i a–z. Pogrubienie, podwójna kreska, styl w kółku, pogrubienie bezszeryfowe, stała i pełna szerokość zmieniają również cyfry. W piśmie ozdobnym cyfry w `Mia 24` pozostają jako `24`. Pojawiają się tylko style zmieniające wpisany tekst.

Litery ze znakami diakrytycznymi, inne systemy pisma, interpunkcja, emoji i podziały wierszy pozostają bez zmian. Limit wynosi 280 punktów kodowych Unicode. Jedno emoji może zawierać kilka punktów kodowych. Aplikacja docelowa może liczyć znaki inaczej.

## Kiedy wybrać zwykły tekst

Niektóre urządzenia wyświetlają puste kwadraty zamiast brakujących znaków. Wyszukiwarki mogą inaczej traktować ozdobne litery, a czytniki ekranu mogą odczytywać symbole matematyczne pojedynczo. Ważne informacje, linki i etykiety dostępności pozostaw jako zwykły tekst.

Aby odzyskać zwykłe litery, wypróbuj NFKC w [normalizatorze Unicode](/pl/tools/unicode-normalizer/). Sprawdź wynik, ponieważ zmieniają się też inne zgodne znaki, w tym niektóre ułamki.
