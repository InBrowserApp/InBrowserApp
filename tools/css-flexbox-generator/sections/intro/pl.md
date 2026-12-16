## Wyśrodkuj elementy za pomocą CSS Flexbox

Wybierz przykład z wyśrodkowaniem i skopiuj CSS. Nadaj elementowi nadrzędnemu klasę `.container` lub zastąp selektor własnym. Jego bezpośrednie elementy potomne staną się elementami flex. Aby wyśrodkować formularz logowania w pionie, nadaj rodzicowi dodatkową wysokość, na przykład `min-height: 100dvh` dla całego ekranu.

Przy `flex-direction: row` i poziomym kierunku pisma `justify-content` rozdziela miejsce poziomo, a `align-items` ustawia elementy pionowo. Po zmianie na `column` osie zamieniają się miejscami. Początek wiersza zależy od kierunku tekstu dokumentu. Odwrócenie wiersza zmienia kolejność wizualną, ale nawigacja klawiaturą nadal przebiega w kolejności dokumentu.

## Rozmieść pasek narzędzi lub zawijaj tagi

W pasku narzędzi z dwiema grupami `space-between` przesuwa je na przeciwne końce, jeśli jest miejsce. `gap` o wartości 12px zachowuje co najmniej 12 pikseli między sąsiednimi elementami. Nie dodaje wewnętrznego odstępu wokół kontenera. Jeśli elementy potomne rozrosną się i wypełnią całą przestrzeń, zmiana `justify-content` może nie dać widocznego efektu.

Wypróbuj przykład zawijania i zmień liczbę elementów. Przy `flex-wrap: wrap` elementy przechodzą do nowego wiersza, gdy przestają się mieścić. Użyj `align-content`, aby ustawić wiersze jako grupę, gdy jest dodatkowa przestrzeń w poprzek nich. Przy `nowrap` właściwość nie działa.

Każdy wiersz flex rozdziela miejsce niezależnie. Jeśli karty mają wyrównywać się w kolumnach przez kilka wierszy, wypróbuj [generator CSS Grid](/pl/tools/css-grid-generator/).
