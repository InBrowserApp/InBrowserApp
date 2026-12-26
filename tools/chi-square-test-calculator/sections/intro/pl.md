## Jak sprawdzić związek między dwiema zmiennymi kategorialnymi

Użyj wiersza dla każdej grupy i kolumny dla każdej odpowiedzi. Wpisz liczebności niezależnych obserwacji: każda osoba lub obiekt powinny wystąpić tylko w jednej komórce. Pomiń procenty, nagłówki i sumy. Komórki można wkleić z arkusza.

Załóżmy, że dwa sklepy pytają po 60 różnych klientów o preferowany sposób dostawy. Kolumny oznaczają kolejno odbiór osobisty, dostawę standardową i ekspresową.

```text
30  20  10
10  20  30
```

## Jak obliczyć liczebności oczekiwane i χ²

Jeśli sklep i preferencja są niezależne, liczebność oczekiwana komórki to suma wiersza razy suma kolumny podzielona przez liczebność próby. Tutaj w każdej komórce wynosi 60 × 40 ÷ 120 = **20**. Tabela oczekiwana zachowuje kolejność danych wejściowych.

Dla każdej komórki podziel kwadrat różnicy liczebności obserwowanej i oczekiwanej przez liczebność oczekiwaną. Wkład pierwszej komórki to (30 − 20)² ÷ 20 = 5. Suma sześciu wkładów wynosi **χ² = 20**. Liczba stopni swobody to (wiersze − 1) × (kolumny − 1), czyli **2**.

## Co oznacza wartość p?

Przy założeniu niezależności przybliżone prawdopodobieństwo uzyskania co najmniej tak dużej statystyki wynosi **0,0000454**. To dowód na związek, ale nie na przyczynowość. V Craméra opisuje siłę związku w skali od 0 do 1. Tutaj wynosi około **0,408**.

Kalkulator stosuje test Pearsona bez poprawki Yatesa na ciągłość, więc wyniki dla tabeli 2 × 2 mogą różnić się od wyników programów stosujących poprawkę. Małe liczebności oczekiwane pogarszają przybliżenie. Dla rzadkiej tabeli 2 × 2 rozważ dokładny test Fishera. Aby porównać średnie dwóch grup zamiast liczebności, użyj [testu t dla dwóch prób](../two-sample-t-test-calculator/).
