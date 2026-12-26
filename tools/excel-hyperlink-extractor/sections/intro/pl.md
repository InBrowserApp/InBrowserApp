## Jak wyodrębnić hiperłącza z Excela

Wybierz niezaszyfrowany plik `.xlsx` lub `.xlsm` do 32 MiB. Wybierz arkusz lub wyszukaj adres docelowy, adres komórki albo tekst linku. Skopiuj jeden adres, wszystkie wyniki po jednym w wierszu albo pobierz CSV z arkuszem, komórką, adresem i tekstem. Powtórzone linki zachowują pierwotne położenia.

Na przykład katalog produktów może pokazywać **Instrukcja** w komórce B7, a rzeczywisty adres to `https://example.org/manual.pdf`. Eksport samego widocznego tekstu utraciłby adres. Link wewnętrzny, taki jak `#Prices!A1`, wskazuje komórkę w tym samym skoroszycie.

## Które linki są uwzględniane?

Narzędzie odczytuje wstawione linki komórek i bezpośrednie formuły, takie jak `=HYPERLINK("https://example.org","Guide")`, z adresem w cudzysłowie. Połączony zakres pojawia się raz z tekstem pierwszej komórki. Zapisane wartości mogą różnić się od formatowania w Excelu. Ścieżki względne pozostają względne.

Formuły budujące adres z innych komórek nie są obliczane. Sprawdź je w [narzędziu do formuł Excel](../excel-formula-extractor/). Linki na obrazach i kształtach są pomijane. Adresy będące zwykłym tekstem wklej do [narzędzia do wyodrębniania URL](../url-extractor/).

Przetwarzanie odbywa się w przeglądarce. Sprawdź adresy przed użyciem. Aby arkusz nie potraktował tekstu jako formuły, podczas eksportu do CSV na początku pola lub po separatorze wewnątrz adresu może pojawić się apostrof. Aby zachować oryginalny adres, skopiuj go bezpośrednio z wyników.
