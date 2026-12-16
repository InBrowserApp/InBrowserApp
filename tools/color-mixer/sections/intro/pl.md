## Jak zmieszać dwa kolory?

Wybierz dwa kolory lub wklej ich kody HEX. Zarówno `#09F`, jak i `0099FF` oznaczają ten sam odcień niebieskiego. Ustaw suwakiem udział drugiego koloru lub wybierz próbkę, aby sprawdzić gotowe proporcje. Przy 0% otrzymasz pierwszy kolor, a przy 100% drugi.

Aby uzyskać jaśniejsze tło przycisku, dodaj biel do koloru marki. Dodając czerń, uzyskasz ciemniejszy odcień. Przed użyciem sprawdź kontrast tła z tekstem.

## Dlaczego wynik zależy od metody mieszania?

W **sRGB** dla każdego z trzech kanałów, czerwonego, zielonego i niebieskiego, obliczana jest średnia ważona zakodowanych wartości. Połączenie `#FF0000` i `#0000FF` w równych proporcjach daje po zaokrągleniu `#800080`. W ten sposób łatwo znaleźć kolor w połowie drogi między dwoma kodami RGB.

**Liniowe sRGB** przelicza wartości kanałów na natężenie światła przed mieszaniem, a następnie przekształca wynik z powrotem do sRGB. Połączenie czerni i bieli w równych proporcjach daje `#BCBCBC` w liniowym sRGB i `#808080` w sRGB. Różnicę najlepiej widać, gdy kolory wyjściowe znacznie się od siebie różnią.

## Którą wartość skopiować?

HEX i RGB opisują ten sam nieprzezroczysty kolor z dokładnością do 8 bitów na kanał. Skopiuj wyrażenie CSS, jeśli później chcesz zmienić metodę lub proporcje. Na przykład `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` łączy trzy części czerwieni z jedną częścią niebieskiego. CSS może zachować ułamkowe wartości kanałów aż do wyświetlenia koloru.

Narzędzie miesza nieprzezroczyste kolory wyświetlane na ekranie. Przy mieszaniu farb na efekt wpływają pigmenty i oświetlenie, więc takie same proporcje mogą dać inny odcień na papierze.
