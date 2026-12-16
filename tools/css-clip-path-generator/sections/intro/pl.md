## Jak utworzyć ścieżkę przycinania CSS

Wybierz kształt początkowy i przeciągnij jego ponumerowane punkty. Wybierz punkt, aby dostosować współrzędne X i Y suwakami, albo ustaw na nim fokus i naciśnij strzałkę, aby przesunąć go o jeden punkt procentowy. Ponownie wybierz ten sam kształt, aby go zresetować.

**Dodaj punkt** wstawia nowy punkt w połowie drogi do następnego, także na krawędzi zamykającej od ostatniego do pierwszego punktu. Przesuń go, aby utworzyć wcięcie lub nowy narożnik. **Usuń punkt** usuwa wybrany punkt, aż pozostaną trzy. Użyj selektora punktów, aby dotrzeć do nakładających się punktów.

## Jak działają współrzędne wielokąta

Skopiuj deklarację do reguły CSS obrazu, banera lub innego elementu. Na przykład ten trójkąt ma wierzchołek pośrodku górnej krawędzi i podstawę wzdłuż dolnej:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Każda para określa odległość poziomą od lewej i pionową od góry. Przeglądarka łączy punkty po kolei i zamyka wielokąt. Jeśli krawędzie się przecinają, przywróć punkty do kolejności obrysu. Procenty skalują się z szerokością i wysokością elementu, więc kwadratowy podgląd rozciągnie się na szerokim banerze.

Przycinanie ukrywa obszar poza wielokątem, w tym znajdujący się tam tekst. Pierwotne prostokątne pole nadal zajmuje miejsce w układzie. Do zaokrąglonych rogów wypróbuj [generator CSS border-radius](/pl/tools/css-border-radius-generator/). Aby wypełnić kształt przejściem kolorów, użyj [generatora gradientu CSS](/pl/tools/css-gradient-generator/).
