## Jak usunąć tagi HTML

Wklej kod źródłowy HTML z CMS, szablonu e-maila lub strony internetowej albo otwórz lokalny plik UTF-8 `.html` lub `.htm`. Zwykły tekst aktualizuje się podczas edycji. Skopiuj go do notatki lub formularza albo pobierz plik TXT w UTF-8. Jeśli skopiowano sformatowany fragment strony, użyj zamiast tego [narzędzia do czyszczenia formatowania](/pl/tools/rich-text-cleaner/).

Konwerter usuwa tagi i dekoduje odwołania do znaków. Na przykład `<p>A &amp; <strong>B</strong></p>` zmienia się w **A & B**. Akapity pozostają oddzielone, `<br>` rozpoczyna nowy wiersz, a listy zachowują punktory lub numery. Tabulatory rozdzielają komórki prostych tabel. Blok `<pre>` zachowuje spacje i podziały wierszy.

## Jak zachować adresy linków

Domyślnie `<a href="/map">Map</a>` zmienia się w **Map**. Włącz **Dołącz adresy linków**, aby otrzymać `Map (/map)`. Adresy względne pozostają względne. Obrazy dodają tekst alternatywny, jeśli jest dostępny. Aby zachować nagłówki i wyróżnienia jako formatowanie, użyj [konwertera HTML na Markdown](/pl/tools/html-to-markdown-converter/).

## Dlaczego tekst może różnić się od strony?

Przeglądarka analizuje źródło lokalnie bez renderowania strony, uruchamiania skryptów i pobierania powiązanych zasobów. Pomija skrypty, style, metadane dokumentu i elementy z atrybutem `hidden`. Reguły CSS nie są oceniane, więc tekst ukryty przez arkusz stylów może się pojawić. Treści ładowanej później przez JavaScript może brakować. Traktuj wynik jako zwykły tekst, ponieważ zakodowany przykład `&lt;b&gt;` staje się dosłownym `<b>`.
