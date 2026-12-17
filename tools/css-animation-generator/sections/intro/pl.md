## Jak utworzyć animację CSS z dwiema klatkami kluczowymi?

Wybierz ustawienie wstępne i osobno dostosuj początek i koniec animacji. Aby karta stopniowo pojawiała się od dołu, ustaw na początku przesunięcie w pionie na 40 px i krycie na 0%. Na końcu ustaw przesunięcie na 0 px i krycie na 100%. Dodatnie wartości przesuwają element w prawo lub w dół. Przy skali 100% element zachowuje pierwotny rozmiar.

Ustaw czas trwania i funkcję tempa animacji, a następnie uruchom podgląd. Wstrzymaj odtwarzanie, aby przyjrzeć się ruchowi, lub odtwórz animację od początku. Zmiana wartości zatrzymuje odtwarzanie i wyświetla wybraną klatkę kluczową. Przycisk „Przywróć ustawienie wstępne” przywraca początkowe wartości wybranego wariantu.

## Jak zastosować animację do elementu?

Skopiuj kod CSS do arkusza stylów i dodaj do elementu klasę `animated`, na przykład `<div class="animated">Hello</div>`. Reguła `@keyframes` definiuje oba stany. Właściwość skrócona `animation` przypisuje animację do klasy. Jeśli używasz kilku wygenerowanych animacji na jednej stronie, nadaj każdej klasie i każdej regule klatek kluczowych unikatową nazwę oraz zaktualizuj odwołanie we właściwości skróconej.

Dopóki animacja ma zastosowanie, zastępuje dotychczasowe przekształcenie i krycie elementu. Jeśli przekształcenie jest już częścią układu strony, umieść element w dodatkowym kontenerze i animuj ten kontener. Przykład zakłada kierunek pisma od lewej do prawej. Przy kierunku od prawej do lewej obrót w CSS może przebiegać w przeciwną stronę.

## Tempo, powtarzanie i ograniczenie ruchu

Użyj `ease-out`, gdy element pojawia się na ekranie, lub `linear`, aby uzyskać jednostajny obrót. Po jednokrotnym odtworzeniu pozostaje widoczna ostatnia klatka kluczowa. W pętli animacja po każdym przebiegu wraca skokowo do początku. W trybie „Tam i z powrotem” kierunek zmienia się po każdym przebiegu, więc pełny cykl trwa dwa razy dłużej niż ustawiony czas.

Podgląd uruchamiasz ręcznie. Skopiowana klasa uruchamia animację automatycznie tylko wtedy, gdy spełniony jest warunek `prefers-reduced-motion: no-preference`. Zadbaj o to, by element działał także bez animacji, a użytkownicy mogli wstrzymać ciągły ruch na stronie.

W [generatorze CSS transform](/pl/tools/css-transform-generator/) sprawdzisz, jak punkt odniesienia wpływa na przekształcenie. W [generatorze krzywej Béziera CSS](/pl/tools/css-cubic-bezier-generator/) utworzysz własną funkcję tempa animacji do arkusza stylów.
