## Jak wygenerować transformację CSS

Przesuń suwak lub użyj strzałek do małych zmian. Wybierz punkt obrotu w siatce dziewięciu punktów i skopiuj deklaracje do reguły CSS. Podgląd w razie potrzeby oddala widok, aby pokazać pole pierwotne i przekształcone. To oddalenie jest niezależne od skali w CSS.

Na przykład te deklaracje przesuwają kartę o 24 piksele w prawo i obracają ją o 15 stopni wokół lewego górnego rogu.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Dlaczego kolejność transformacji ma znaczenie?

Generator zapisuje funkcje w stałej kolejności i pomija te bez efektu. Aby prześledzić punkt elementu, zacznij z prawej od `scale()`, `skewY()`, `skewX()`, `rotate()`, a następnie `translate()`. Umieszczenie przesunięcia na końcu tego obliczenia utrzymuje ruch poziomy i pionowy zgodnie z osiami strony. Zamiana kolejności obrotu i przesunięcia może zmienić pozycję końcową.

## Jak działa punkt transformacji?

Domyślny `transform-origin` dla pola HTML to `50% 50%`. Pierwsza wartość procentowa jest liczona od lewej krawędzi, a druga od górnej. Wybierz narożnik, aby obracać element jak panel na zawiasie. Zmiana punktu nie ma widocznego wpływu na samo przesunięcie.

Transformacja zmienia sposób rysowania elementu. Otaczające elementy nadal korzystają z jego pierwotnego miejsca w układzie. Aby złagodzić przejście między stanami, wypróbuj [generator krzywej Béziera CSS](/pl/tools/css-cubic-bezier-generator/).
