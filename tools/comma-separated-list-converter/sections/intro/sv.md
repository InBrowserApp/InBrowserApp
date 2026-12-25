## Gör om en kolumn till en kommaseparerad lista

Klistra in en kolumn med produktkoder från Excel eller Google Kalkylark. Välj **Ett värde per rad** för originallistan och **Komma (,)** för resultatet. Då blir de tre raderna `0012`, `0085` och `0012` till `0012,0085,0012`. Ordningen, inledande nollor och dubbletter bevaras.

Välj **Byt plats på avgränsarna** för att vända på konverteringen utan att ändra originaltexten. Välj **Tabb** som avgränsare i resultatet om du vill klistra in värdena i flera celler på samma rad i ett kalkylark. För att byta plats på rader och kolumner i en hel tabell kan du använda [Transponera en CSV-fil](/sv/tools/csv-transposer/).

## Hur delar jag upp en lista med kommatecken i namnen?

Välj **Komma (,)** för originallistan och **Ett värde per rad** för resultatet. Listan `"Lee, Sam",Robin` ger två rader. På den första står `Lee, Sam` och på den andra `Robin`. Sätt det inledande citattecknet allra först i fältet. Om själva värdet innehåller ett dubbelt citattecken skriver du det två gånger, som i `"Size ""M"""`.

Med **Ett värde per rad** som inmatning läses varje rad precis som den står. Med andra avgränsare tolkar verktyget fält inom citattecken och slår ihop raderna i tur och ordning. Om ett värde inom citattecken sträcker sig över flera rader väljer du en annan avgränsare än radbrytning i resultatet för att behålla värdet i ett enda fält.

## Behåll eller ta bort tomma värden

Som standard tar verktyget bort blanksteg före och efter varje värde och hoppar över tomma värden. Avmarkera **Hoppa över tomma värden** för att behålla det tomma fältet i `A,,C`. Om du vill behålla indrag avmarkerar du även **Ta bort blanksteg före och efter varje värde**. Använd [Textradssorterare](/sv/tools/text-line-sorter/) för att sortera rader eller ta bort dubbletter.

Om du klistrar in text från en källa som du inte litar på i ett kalkylark bör du först formatera cellerna som ren text. Vissa kalkylprogram tolkar värden som börjar med `=` som formler.
