## Zamień kod SVG na komponent React

Wklej kod SVG z edytora graficznego lub otwórz plik `.svg`. Wypróbuj przykład, aby zobaczyć gradient i ścieżkę z obrysem w kodzie React. Konwerter zachowuje `viewBox`, kształty i definicje, takie jak gradienty, maski i ścieżki przycinania. Stosuje nazwy atrybutów używane w React, między innymi `className`, `strokeWidth` i `fillRule`, a deklaracje CSS z atrybutu stylu zamienia na obiekt `style`.

## Wybierz JSX lub TSX i użyj komponentu

Nadaj komponentowi nazwę, na przykład `ArrowIcon`. Wybierz JSX dla JavaScriptu lub TSX dla TypeScriptu z typami właściwości SVG. Skopiuj kod albo pobierz plik `.jsx` lub `.tsx`. Komponent jest eksportowany jako domyślny. Zaimportuj go do projektu React i przekaż właściwości takie jak `className`, `width`, `height` czy `aria-label` do głównego elementu SVG. Kod używa nowoczesnej transformacji JSX.

## Sprawdź osadzone style i odwołania

Konwersja odbywa się w przeglądarce. Podgląd wyświetla SVG jako obraz, więc zewnętrzne fonty i obrazy mogą być niewidoczne. Komponent pomija skrypty, procedury obsługi zdarzeń w atrybutach, metadane edytora i kod HTML osadzony w `foreignObject`. Lokalne identyfikatory i selektory CSS pozostają w oryginalnej postaci. Nadaj im unikalne nazwy, jeśli kilka plików SVG na tej samej stronie ma wspólne identyfikatory lub selektory albo jeśli renderujesz na stronie kilka kopii komponentu z identyfikatorami.
