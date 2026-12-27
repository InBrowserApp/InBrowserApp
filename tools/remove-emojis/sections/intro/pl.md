## Jak usunąć emoji z tekstu

Wklej wiadomość z czatu, podpis do posta lub nazwę produktu. Oczyszczony tekst aktualizuje się podczas pisania. Skopiuj go do dokumentu lub formularza. Tekst pozostaje w przeglądarce.

Domyślnie `Przerwa☕kawowa` zmienia się w `Przerwakawowa`. Włącz odstępy między wyrazami, aby otrzymać `Przerwa kawowa`. Opcja dodaje jedną spację tam, gdzie ciąg emoji rozdziela litery lub cyfry. Istniejące spacje, tabulatory i podziały wierszy pozostają bez zmian. Na przykład po usunięciu emoji otoczonego dwiema spacjami obie spacje zostają.

## Dlaczego niektóre emoji zawierają kilka znaków

Flaga taka jak 🇯🇵 używa dwóch wskaźników regionalnych. W 👩🏽‍💻 modyfikator odcienia skóry i łącznik o zerowej szerokości pomagają połączyć osobę i laptop w jeden symbol. Narzędzie usuwa takie sekwencje w całości. Usuwa też emoji klawiszy, takie jak 1️⃣, zachowując zwykłe cyfry, # i *.

## Co pozostaje w tekście?

Niektóre znaki mogą występować jako tekst lub emoji. Zwykłe © i ♥ pozostają. Ich formy emoji ©️ i ♥️ zawierają niewidoczny selektor prezentacji i są usuwane. Tekstowa buźka, taka jak `:-)`, pozostaje bez zmian. Rozpoznawanie nowych emoji zależy od wersji Unicode w przeglądarce.

Aby sprawdzić ukryte znaki formatowania, użyj [narzędzia do sprawdzania niewidocznych znaków Unicode](../unicode-invisible-character-checker/). Aby porównać oryginał i oczyszczony tekst wiersz po wierszu, użyj [porównywarki tekstu](../text-diff/).
