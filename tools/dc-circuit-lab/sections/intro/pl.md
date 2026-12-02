## Oblicz prąd, spadek napięcia i moc w obwodzie prądu stałego

Wybierz połączenie **Szeregowe**, **Równoległe** lub **Szeregowo-równoległe**, a następnie ustaw napięcie źródła i wartości rezystorów `R1`, `R2` i `R3`. Dla każdego rezystora wybierz `Ω`, `kΩ` lub `MΩ`. Schemat i wyniki aktualizują się podczas edycji. Wartości pozostają zachowane po zmianie połączenia, więc możesz sprawdzić, co się zmienia, gdy te same elementy są połączone inaczej.

Wyniki pokazują rezystancję zastępczą widzianą przez źródło, prąd całkowity i całkowitą moc wydzielaną w rezystorach. Tabela przedstawia spadek napięcia, prąd i moc każdego rezystora. Obwód zawiera idealne źródło napięcia stałego oraz rezystory o stałych wartościach.

## Wypróbuj obwód szeregowo-równoległy

W przykładzie początkowym `R1 = 100 Ω` jest połączony szeregowo z równoległą parą `R2 = 200 Ω` i `R3 = 300 Ω`. Rezystancja zastępcza tej pary wynosi `120 Ω`, co daje w sumie `220 Ω`. Przy źródle `9 V` prąd całkowity wynosi około `40.91 mA`. Na `R1` występuje spadek napięcia około `4.09 V`, a na obu gałęziach równoległych napięcie wynosi `4.91 V`. Przełącz na połączenie **Szeregowe** z tymi samymi elementami, aby zobaczyć wzrost rezystancji całkowitej do `600 Ω` i spadek prądu do `15 mA`.

## Jak połączenia wpływają na wynik?

- W połączeniu **szeregowym** rezystancje się sumują, a przez każdy rezystor płynie ten sam prąd. Większa rezystancja oznacza większy spadek napięcia.
- W połączeniu **równoległym** na rezystorach występuje to samo napięcie. Suma prądów w gałęziach daje prąd całkowity. Rezystancja zastępcza jest odwrotnością sumy odwrotności poszczególnych rezystancji.
- W połączeniu **szeregowo-równoległym** najpierw oblicz rezystancję zastępczą pary równoległej, a następnie dodaj rezystancję połączoną szeregowo.

Użyj prawa Ohma `V = I × R`, aby sprawdzić napięcie i prąd w każdej części obwodu. Moc wynosi `P = V × I`. Ujemne napięcie źródła odwraca znaki prądu i spadku napięcia względem oznaczeń na schemacie, natomiast moc wydzielana w rezystorach nadal pozostaje dodatnia.
