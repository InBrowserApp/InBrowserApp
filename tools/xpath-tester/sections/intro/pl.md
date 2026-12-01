## Testowanie wyrażeń XPath na danych XML

Wklej XML lub otwórz plik UTF-8. Wpisz wyrażenie XPath i wybierz **Oblicz XPath**. Sprawdź selektor za pomocą wbudowanego w przeglądarkę mechanizmu XPath 1.0, zanim użyjesz go w integracji, teście lub skrypcie. Dane i wyniki pozostają w przeglądarce.

## Jak odczytać i wykorzystać wynik

XPath może wybrać węzły albo zwrócić tekst, liczbę lub wartość logiczną. Pasujące elementy są widoczne jako XML. W przypadku atrybutów i węzłów tekstowych wyświetlane są ich wartości. Wczytaj przykład i użyj `//ns:book/@id`, aby pobrać identyfikatory książek, lub `count(//ns:book)`, aby policzyć książki. Skopiuj wynik, jeśli chcesz użyć go gdzie indziej.

## Zapytania do XML z przestrzeniami nazw

Użyj prefiksów zadeklarowanych w elemencie głównym XML lub dodaj własne w sekcji **Przypisania prefiksów**. Przypisanie `b=urn:books` pozwala na przykład wykonać zapytanie `//b:book`. Jeśli element główny deklaruje domyślną przestrzeń nazw, narzędzie przypisuje wolny prefiks, taki jak `ns`, i pokazuje go obok wyniku. Dodaj ten prefiks do nazw elementów w wyrażeniu, nawet jeśli w źródłowym XML go nie ma.
