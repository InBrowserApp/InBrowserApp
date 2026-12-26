## Jak znaleźć powtarzające się frazy

Wklej tekst lub odpowiedzi ankiety. Zacznij od dwóch słów we frazie, aby znaleźć powtarzające się pary, takie jak **szybka dostawa**. Wybierz jedno słowo, aby uzyskać listę częstotliwości słów, lub od trzech do pięciu dla dłuższych wyrażeń. Filtr pozwala znaleźć frazy zawierające dane słowo lub jego część. Pobierz pasujące wiersze jako CSV w kodowaniu UTF-8.

## Jak obliczane są liczby i udziały?

Ciąg kolejnych słów to **n-gram**. Para to bigram, a grupa trzech słów to trygram. Okno zliczania przesuwa się o jedno słowo, więc wystąpienia mogą się nakładać.

Na przykład **czerwony niebieski czerwony niebieski** zawiera trzy pary. **czerwony niebieski** występuje dwa razy, a **niebieski czerwony** raz. Ich udziały wynoszą **66,67%** i **33,33%**. Mianownikiem jest łączna liczba wystąpień wybranej długości, także po filtrowaniu. Przy równych liczbach decyduje kolejność pierwszego wystąpienia.

## Co liczy się jako słowo?

Przeglądarka rozpoznaje słowa na podstawie języka strony. Liczby też się liczą. Koniec wiersza lub osobny znak interpunkcyjny kończy ciąg, więc odpowiedzi ankiety w różnych wierszach nie tworzą wspólnej frazy. Przeglądarka może zachować wewnętrzny znak interpunkcyjny, taki jak apostrof, w słowie.

Wielkie i małe litery są grupowane, chyba że włączysz rozróżnianie wielkości liter. Różne końcówki pozostają osobne. Czas czytania i łączną liczbę słów znajdziesz w [statystykach tekstu](/pl/tools/text-statistics/). Aby zwizualizować pojedyncze słowa, wypróbuj [generator chmury słów](/pl/tools/word-cloud-generator/).

Limit wynosi 50 000 jednostek kodowych UTF-16; niektóre znaki, na przykład emoji, liczą się jako dwie.
