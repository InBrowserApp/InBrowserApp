## Kontrollera ett sudoku utan att se lösningen

Välj en ruta och ange en siffra med sifferknapparna på skärmen eller tangentbordet. Flytta med piltangenterna och sudda med Backsteg eller Delete. Välj **Kontrollera sudokut** för att se om det finns exakt en lösning. Dina siffror lämnas oförändrade.

Om du vill ha en ledtråd väljer du en tom ruta och trycker på **Visa en ruta**. Om rutan redan är ifylld visas siffran i nästa tomma ruta. Välj **Lös sudoku** för att se hela lösningen. I båda fallen kan du gå tillbaka till det ursprungliga sudokut.

## Klistra in ett sudoku som text

Använd en rad med 81 tecken eller nio rader med nio tecken på varje rad. Börja längst upp till vänster och läs varje rad från vänster till höger. Ange `0` eller `.` för en tom ruta. Mellanslag och radbrytningar ignoreras. Exempelvis ger `53..7....` och `530070000` samma första rad.

När du läser in rutnätet ersätts det aktuella sudokut. Du kan kopiera den färdiga lösningen som nio rader med siffror.

## Vad betyder resultatet?

I ett vanligt sudoku ska varje siffra från 1 till 9 förekomma exakt en gång i varje rad, varje kolumn och varje block med 3×3 rutor. En dubblett bryter direkt mot regeln. Även utan synliga dubbletter kan ett sudoku sakna lösning. Jämför då siffrorna med originalet.

En unik lösning innebär att det för varje tom ruta bara finns en siffra som ger ett korrekt ifyllt rutnät. Om det finns flera lösningar lämnas rutnätet oförändrat. Kontrollera om du har missat någon av de givna siffrorna.

Sökningen prövar olika placeringar och avbryts när den hittar en andra lösning. En sökgräns hindrar svåra uppgifter från att låsa sidan. När gränsen nås är resultatet fortfarande oklart. Sudokulösaren körs i webbläsaren och följer bara standardreglerna. Den tar inte hänsyn till extra villkor för diagonaler eller summor i killersudoku.
