## Ile znaków mieści się w jednym SMS-ie?

Wklej tekst, aby zobaczyć kodowanie i szacowaną liczbę segmentów SMS. Telefon może pokazać kilka segmentów jako jedną wiadomość, ale operator może naliczać opłatę za każdy segment.

| Kodowanie        | Jeden SMS | Każdy segment dłuższego SMS-a |
| ---------------- | --------: | ----------------------------: |
| GSM-7            |       160 |                           153 |
| Unicode (UTF-16) |        70 |                            67 |

Limity dotyczą jednostek kodowania. Dłuższa wiadomość wymaga nagłówka w każdym segmencie, aby telefon mógł połączyć części. Na przykład 161 zwykłych angielskich liter zajmuje dwa segmenty, pozostawiając 145 jednostek w drugim.

## Dlaczego emoji lub typograficzny cudzysłów zmienia liczbę?

Większość angielskich liter, cyfr i spacji zajmuje jedną jednostkę GSM-7. Znaki rozszerzone, takie jak `€`, `^`, `{` i `}`, zajmują dwie. Wiadomość zawierająca 159 liter `A` i `€` wymaga dwóch segmentów.

Jeden znak spoza GSM-7 przełącza cały tekst na Unicode. Na przykład zastąpienie prostego apostrofu przez `’` w angielskiej wiadomości o 80 znakach może zwiększyć liczbę segmentów z jednego do dwóch. Każdy chiński znak w `你好` zajmuje jedną jednostkę UTF-16. Emoji 🙂 zajmuje dwie, a połączone emoji może zajmować więcej.

Wybierz znak na liście, aby znaleźć jego pierwsze wystąpienie. Licznik pokazuje do sześciu różnych przykładów. Aby sprawdzić ukryte spacje, użyj narzędzia [Sprawdzanie niewidocznych znaków Unicode](/pl/tools/unicode-invisible-character-checker/).

## Co obejmuje szacunek

Licznik nie rozdziela znaków zajmujących dwie jednostki i liczy każdy podział wiersza w edytorze raz. Używa domyślnego alfabetu GSM i liczy Unicode w jednostkach UTF-16, zachowując całe punkty kodowe przy podziale. Operatorzy mogą inaczej obsługiwać połączone emoji, zastępować interpunkcję, dodawać tekst rezygnacji lub używać innych nagłówków. Sprawdź końcową wiadomość u operatora przed masową wysyłką.
