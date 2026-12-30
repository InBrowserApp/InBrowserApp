## Exportera dina X-inlägg till CSV

Begär en kopia av dina data i kontoinställningarna på X (tidigare Twitter). När nedladdningen är klar, packa upp ZIP-filen på enheten och öppna mappen `data`. Välj `tweets.js` eller den äldre `tweet.js`. Om du även ser filer som `tweets-part1.js`, välj dem tillsammans.

Förhandsvisa upp till tio inlägg och ladda ner hela CSV-filen. Endast valda inläggsfiler läses. Konverteraren behöver inte lösenord, direktmeddelanden eller mediemappen. Den läser JSON i arkivets tilldelning utan att köra JavaScript.

## Vad innehåller varje rad?

Varje läsbart inlägg blir en rad. De första kolumnerna visar UTC-tid, arkiverad text, gilla-markeringar och återpubliceringar. Två filer med 80 och 20 giltiga inlägg ger exempelvis **100 rader** plus rubrik. Rader följer filvalet och sedan arkivordningen. Upprepade inlägg behålls.

CSV-filen innehåller även inläggs-ID och länk, språk, svarsuppgifter, hashtaggar och utökade webblänkar när de finns. Antal avser exportdatumet. Kortlänkar i texten förblir som arkiverade. Mediefiler och separata filer för långa inlägg utelämnas. Poster utan användbart ID eller textfält räknas som utelämnade.

## Behåll långa ID:n i Excel

Importera UTF-8-filen som kommaseparerade data. Ställ in kolumnerna för inläggs- och svars-ID som **Text** före inläsning. Direkt öppning kan avrunda långa tal. Fält som kan starta en kalkylbladsformel kan få en skyddande apostrof.

Använd [CSV Editor](../csv-editor/) för att filtrera rader eller [CSV Column Redactor](../csv-column-redactor/) för att ta bort känsliga kolumner före delning. Kontrollera även inläggstexten efter personuppgifter.
