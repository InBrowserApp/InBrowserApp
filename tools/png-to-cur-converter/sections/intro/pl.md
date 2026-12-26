## Jak utworzyć kursor Windows z pliku PNG

Wybierz plik PNG z przezroczystym tłem. Dla standardowego wskaźnika zacznij od rozmiaru 32 × 32 piksele, a dla większego projektu wypróbuj 48 lub 64 piksele. Konwerter umieszcza cały obraz na środku kwadratu i dodaje przezroczyste marginesy po krótszej stronie. Jeśli wskaźnik wygląda na zbyt mały, najpierw [przytnij puste marginesy](../transparent-image-trimmer/).

W powiększonym podglądzie wybierz czubek strzałki lub środek celownika. Przesuń mysz nad obszar testowy, aby sprawdzić położenie, a następnie pobierz statyczny plik `.cur`. Obraz pozostaje w przeglądarce.

## Gdzie umieścić aktywny punkt?

Aktywny punkt to pojedynczy piksel, którego Windows używa do określenia miejsca kliknięcia. Współrzędne zaczynają się od (0, 0) w lewym górnym rogu. X rośnie w prawo, a Y w dół. Na przykład, jeśli czubek strzałki znajduje się cztery piksele od lewej krawędzi i dwa od górnej, ustaw X na 4, a Y na 2. W kursorze 32 × 32 każda współrzędna ma wartość od 0 do 31.

## Jak użyć pliku CUR w systemie Windows

Zapisz plik w stałym miejscu. Naciśnij **Win + R**, wpisz `main.cpl` i otwórz kartę **Pointers** (Wskaźniki). Wybierz rolę, np. **Normal Select** (Wybór normalny), kliknij **Browse** (Przeglądaj), otwórz plik CUR i kliknij **Apply** (Zastosuj). Windows może skalować wskaźnik zgodnie z ustawieniami ekranu i ułatwień dostępu.

Zmiana nazwy pliku PNG lub ICO nie dodaje aktywnego punktu. Do ikon aplikacji użyj [konwertera ICO](../image-to-ico/). Wskaźniki animowane korzystają z innego formatu — ANI.
