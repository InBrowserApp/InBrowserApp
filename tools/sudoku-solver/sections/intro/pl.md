## Jak sprawdzić sudoku bez oglądania rozwiązania?

Wybierz pole i wprowadź cyfrę za pomocą przycisków na ekranie lub klawiatury. Strzałkami przechodzisz między polami, a klawiszem Backspace lub Delete usuwasz cyfrę. Wybierz **Sprawdź sudoku**, aby ustalić, czy istnieje dokładnie jedno rozwiązanie. Wpisane cyfry pozostaną bez zmian.

Jeśli potrzebujesz podpowiedzi, zaznacz puste pole i wybierz **Odkryj jedno pole**. Gdy zaznaczone pole jest już zajęte, pojawi się cyfra w następnym pustym polu. Aby zobaczyć całe rozwiązanie, wybierz **Rozwiąż sudoku**. Po każdej z tych czynności możesz wrócić do początkowej planszy.

## Wklejanie sudoku jako tekstu

Użyj jednego wiersza z 81 znakami lub dziewięciu wierszy po dziewięć znaków. Zacznij od lewego górnego rogu i czytaj każdy wiersz od lewej do prawej. Puste pole oznacz znakiem `0` lub `.`. Spacje i podziały wierszy są pomijane. Na przykład `53..7....` i `530070000` oznaczają ten sam pierwszy wiersz.

Wczytanie planszy zastępuje bieżące zadanie. Gotowe rozwiązanie możesz skopiować jako dziewięć wierszy cyfr.

## Co oznaczają wyniki?

W klasycznym sudoku każda cyfra od 1 do 9 występuje dokładnie raz w każdym wierszu, każdej kolumnie i każdym bloku 3×3. Powtórzenie cyfry bezpośrednio narusza tę zasadę. Zadanie może jednak nie mieć rozwiązania nawet bez widocznych powtórzeń. Porównaj wtedy wpisane cyfry z oryginałem.

Przy jednoznacznym rozwiązaniu w każdym pustym polu można umieścić tylko jedną cyfrę pozwalającą poprawnie wypełnić całą planszę. Jeśli rozwiązań jest kilka, plansza pozostaje bez zmian. Sprawdź, czy przy przepisywaniu nie zabrakło którejś z podanych cyfr.

Program sprawdza możliwe ustawienia cyfr i kończy wyszukiwanie po znalezieniu drugiego rozwiązania. Limit wyszukiwania zapobiega zawieszeniu strony przy trudnych zadaniach. Po jego osiągnięciu wynik pozostaje nierozstrzygnięty. Program działa w przeglądarce i stosuje tylko klasyczne zasady. Pomija dodatkowe ograniczenia dotyczące przekątnych oraz sum w obszarach Killer Sudoku.
