## Jak wyodrębnić linki z HTML

Wklej źródło artykułu, menu nawigacyjnego lub szablonu e-maila albo otwórz plik HTML w UTF-8 o rozmiarze do 2 MiB. Narzędzie wyświetla linki w kolejności dokumentu, wraz z duplikatami. Odczytuje kod lokalnie, bez ładowania obrazów, uruchamiania skryptów i otwierania linków.

Użyj **Kopiuj adresy URL**, aby uzyskać jeden adres docelowy w wierszu. Wybierz **Pobierz CSV**, aby sprawdzić adresy, teksty linków i wartości `rel` w arkuszu. Powtórzenia pozwalają porównać teksty dla tego samego adresu.

## Zamiana linków względnych na pełne adresy URL

Na przykład wklej ten link i wpisz `https://example.org/docs/start` jako URL oryginalnej strony.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

Adres docelowy to `https://example.org/prices`, tekst linku to `Pricing`, a relacja to `nofollow`. Jeśli pierwszy `<base href>` w kodzie HTML jest poprawny, ma pierwszeństwo. Bez adresu bazowego linki względne pozostają względne.

## Które linki są uwzględniane?

Narzędzie odczytuje niepuste wartości `href` w elementach `<a>` i `<area>`. Uwzględnia linki internetowe, fragmenty, adresy e-mail i linki telefoniczne. Pomija inne schematy, takie jak `javascript:` i `data:`. Linki obrazkowe mogą używać tekstu alternatywnego. Etykiety pochodzą ze źródła i mogą różnić się od widocznych na stronie.

Linków tworzonych wyłącznie przez skrypty nie ma w statycznym HTML. Dla zwykłego tekstu lub Markdown użyj narzędzia [Wyodrębnianie linków z tekstu](/pl/tools/url-extractor/). Aby przeczytać otaczające akapity, użyj [Konwertera HTML na tekst](/pl/tools/html-to-text-converter/).
