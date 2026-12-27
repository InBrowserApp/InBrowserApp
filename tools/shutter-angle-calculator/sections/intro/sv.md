## Omvandla slutarvinkel och slutartid

Välj bildfrekvensen som kameran spelar in med. Ange slutarvinkeln för att få exponeringstiden, eller välj slutartid och ange ett bråk som `1/50` för att få vinkeln. Jämförelsen visar hur samma vinkel kan behållas vid andra bildfrekvenser. Använd närmaste tillgängliga kamerainställning och kontrollera den faktiska vinkeln om den exakta slutartiden inte finns.

En roterande filmslutare exponerar varje bildruta genom en öppning som mäts i grader. Digitalkameror använder samma princip för att beskriva hur stor del av varje bildintervall som samlar ljus.

- Exponeringstid i sekunder = slutarvinkel ÷ (360 × bildrutor per sekund).
- Slutarvinkel = exponeringstid i sekunder × bildrutor per sekund × 360.

Vid 24 fps ger `1/50` s 172,8°. Vid 25 fps ger samma tid 180°. En vinkel på 360° täcker ett helt bildintervall och är den övre gränsen för beräkningen. Kamerans avläsning kan begränsa den längsta tillgängliga exponeringen.

## Vad innebär 180°-slutarregeln?

Vid 180° är slutaren öppen under halva varje bildintervall. Vid 24 fps är det `1/48` s, cirka 20,83 ms; vid 60 fps blir det `1/120` s. Om du spelar in med 120 fps och spelar upp med 24 fps för slow motion, använd **120 fps** i räknaren. Med 180° behövs då `1/240` s.

En mindre vinkel minskar rörelseoskärpan och släpper in mindre ljus. En större vinkel ger mer oskärpa vid samma bildfrekvens. 180°-regeln är en utgångspunkt. Testa med den faktiska belysningen: dimrade LED-lampor och nätanslutna ljuskällor kan orsaka flimmer även vid 180°.

## Bildfrekvenser med decimaler

Förinställningarna 23,976, 29,97 och 59,94 fps använder `24000/1001`, `30000/1001` och `60000/1001` fps. En anpassad bildfrekvens använder det angivna värdet. Exempelvis ger 180° vid förinställningen 23,976 cirka `1/47,952` s.

Använd [SMPTE-tidskodräknaren](/sv/tools/timecode-calculator/) för att omvandla bildrutenummer till positioner på tidslinjen. Om bilden är för ljus vid den valda slutartiden visar [ND-filterräknaren](/sv/tools/nd-filter-calculator/) hur mycket ljus ett filter släpper igenom.
