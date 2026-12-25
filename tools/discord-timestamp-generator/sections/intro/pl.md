## Jak dodać znacznik czasu do wiadomości na Discordzie

Wybierz strefę czasową wydarzenia i wpisz obowiązujące w niej datę oraz godzinę. Skopiuj znacznik i wklej go bezpośrednio do wiadomości, bez odwrotnych apostrofów. Podgląd używa strefy czasowej Twojego urządzenia. Discord pokazuje tę samą chwilę w strefie czasowej i języku każdego odbiorcy, więc data może różnić się o jeden dzień.

## Którego formatu czasu Discorda użyć?

W ogłoszeniu o wydarzeniu połącz pełną datę i godzinę z odliczaniem. Na przykład `<t:1767225600:F>` i `<t:1767225600:R>` oznaczają 1 stycznia 2026 r. o 00:00 UTC. Pierwszy pokazuje dzień tygodnia, datę i godzinę. Drugi zmienia się w miarę zbliżania się wydarzenia, a po nim pokazuje czas, który upłynął.

[Style znaczników czasu Discorda](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) rozróżniają wielkość liter. Użyj `t` lub `T` dla godziny, `d` lub `D` dla daty, `f` lub `F` dla daty z nazwą miesiąca i godziną, a `s` lub `S` dla daty liczbowej z godziną. Sformułowania i zaokrąglenia w podglądzie są przybliżone do tych z Discorda.

## Dlaczego godzina wygląda na błędną?

Discord używa całkowitych sekund Unix. Wklejenie milisekund dodaje trzy cyfry. Sprawdź liczbę za pomocą [konwertera czasu Unix](/pl/tools/unix-timestamp-converter/). W dniu cofnięcia zegarów ta sama godzina lokalna może wystąpić dwukrotnie. Przed skopiowaniem wybierz właściwe przesunięcie UTC. Użyj [planera czasu spotkań](/pl/tools/meeting-time-planner/), aby znaleźć godzinę odpowiednią dla kilku miast.
