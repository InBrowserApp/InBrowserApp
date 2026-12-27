## Utwórz wskaźnik ładowania na stronę

Wybierz obracający się pierścień, pulsujące kropki lub ruchome paski. Ustaw szerokość w pikselach i czas jednego cyklu w milisekundach. Krótszy czas przyspiesza animację. Wypróbuj **24 px i 900 ms** dla małego wskaźnika obok tekstu „Zapisywanie zmian…”.

Użyj ciemnego tła, aby sprawdzić kolor na innej powierzchni. Tło podglądu i przycisk pauzy pozostają w generatorze. Do CSS trafia tylko kolor wskaźnika. Tekst dziedziczy kolor ze strony, więc [sprawdź jego kontrast](/pl/tools/color-contrast-checker/) z rzeczywistym tłem.

## Gdzie umieścić HTML i CSS

Wklej CSS do arkusza stylów, a HTML w miejscu, w którym ma pojawić się stan. Animacja korzysta z klatek kluczowych CSS. Nie wymaga biblioteki JavaScript ani pliku obrazu. Aplikacja decyduje, kiedy stan się pojawia oraz kiedy zostaje usunięty lub zastąpiony wynikiem.

Pierścień obraca się raz na cykl. Kropki i paski korzystają z trzech elementów o przesuniętych opóźnieniach. Aby użyć różnych wzorów na jednej stronie, nadaj każdemu zestawowi klas i klatek kluczowych osobne nazwy i zaktualizuj odwołania. Do własnego przejścia między dwoma stanami użyj [generatora animacji CSS](/pl/tools/css-animation-generator/).

## Przydatna wiadomość o ładowaniu bez ruchu

Wygenerowany HTML używa `role="status"` dla obszaru aktualizacji z nienachalnymi komunikatami oraz `aria-hidden="true"` dla dekoracyjnego kształtu. Aby komunikaty były niezawodnie odczytywane, najpierw umieść na stronie pusty obszar stanu i zaktualizuj jego treść po rozpoczęciu pracy. Nie powtarzaj wiadomości w każdym cyklu animacji.

Animacja działa tylko wtedy, gdy spełniony jest warunek `prefers-reduced-motion: no-preference`. Przy ograniczeniu ruchu kształt pozostaje nieruchomy, a wiadomość widoczna. Użyj wskaźnika, gdy nie wiadomo, ile pracy pozostało. Jeśli znasz procent ukończenia, element `<progress>` z etykietą może przekazać bardziej przydatne informacje.
