## Zaprojektuj przycisk na swoją stronę

Wybierz styl początkowy, a następnie zmień tekst i kolory przycisku. Selektor kolorów i sześciocyfrowe pola szesnastkowe sterują tymi samymi kolorami. Dostosuj odstępy wewnętrzne, aby dodać miejsce wewnątrz obramowania. Na przykład odstęp 12 px w pionie i 24 px w poziomie daje tekstowi dwa razy więcej miejsca po bokach niż nad i pod nim.

Przesuń wskaźnik nad podgląd lub przełącz na stan po najechaniu na ekranie dotykowym. Naciśnij Tab, aby ustawić fokus na przycisku i zobaczyć jego obrys fokusu. Podgląd nie ma przypisanej akcji.

## Sprawdź oba kolory tła

Dwa współczynniki porównują tekst z tłem domyślnym i tłem po najechaniu. Każdy wynik używa progu WCAG AA dla zwykłego tekstu, co najmniej 4,5 do 1, nawet po zwiększeniu rozmiaru czcionki. Biel na #2563eb spełnia ten wymóg, ale biel na #93c5fd nie.

Te kontrole dotyczą tylko tekstu przycisku. Sprawdź także krawędź przycisku i obrys fokusu względem tła swojej strony. Użyj [narzędzia do sprawdzania kontrastu kolorów](/pl/tools/color-contrast-checker/), aby porównać inne pary kolorów.

## Użyj HTML i CSS

Wklej HTML tam, gdzie ma być przycisk, i dodaj CSS do arkusza stylów. Użyj tej samej nazwy klasy w obu miejscach. Przycisk dziedziczy rodzinę czcionek strony, więc podziały wierszy mogą się zmienić.

HTML używa `type="button"`, aby uniknąć wysłania formularza. Połącz przycisk z własną akcją lub użyj `type="submit"` do wysłania formularza. Do nawigacji użyj linku z `href` i tą samą klasą. Zachowaj regułę `:focus-visible`, aby osoby korzystające z klawiatury widziały, gdzie się znajdują.
