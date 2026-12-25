## Dela ett långt meddelande efter antal tecken

Klistra in texten och ange maximal längd per del. Använd pilarna för att granska och kopiera en del i taget. Ladda ner ZIP-filen för att spara alla delar. De numrerade UTF-8-textfilerna följer ursprunglig ordning.

Om ett formulär till exempel tillåter 500 tecken, sätt maximum till 500. Med delning vid blanksteg aktiverad kan en del sluta tidigare så att nästa ord hålls ihop. Ett ord som är längre än gränsen delas. Stäng av alternativet för att fylla varje del så långt som möjligt.

## Vad räknas som ett tecken?

**Synliga tecken** räknar grafemkluster. En bokstav med kombinerad accent eller en familjeemoji kan innehålla flera Unicode-kodpunkter men ändå räknas som ett. Även mellanslag och radbrytningar räknas.

**UTF-16-kodenheter** motsvarar längdgränsen i många webbformulär. Exempelvis tar 📝 två enheter. Verktyget delar aldrig ett tecken på mitten. Om ett enda tecken överskrider gränsen, höj den eller byt räknemetod. Vissa webbplatser räknar byte, token eller länkar annorlunda.

## Kan jag sätta ihop texten igen?

Delarna behåller mellanslag och radbrytningar från textrutan. Sätt ihop dem i ordning utan extra avgränsare för att återställa texten. [Verktyget för att slå ihop textfiler](/sv/tools/merge-text-files/) kan kombinera de uppackade filerna. Bearbetningen sker i webbläsaren.
