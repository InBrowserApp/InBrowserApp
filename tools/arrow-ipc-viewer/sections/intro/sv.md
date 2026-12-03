## Öppna en Arrow- eller Feather-fil

Välj **Öppna datafil** eller släpp en `.arrow`- eller `.feather`-fil på visaren. Apache Arrow IPC-filer och -strömmar stöds. Feather v2 använder samma Arrow IPC-filformat. Visaren läser okomprimerade data och data som komprimerats med LZ4 eller Zstandard. Om du har en Feather v1-fil kan du spara den som Feather v2 i programmet som skapade den.

## Bläddra bland rader och läs schemat

Använd sidkontrollerna under **Data** för att bläddra bland posterna. Markera en cell för att se hela värdet, inklusive långa texter, listor och nästlade poster. Tabellen visar saknade värden som `null`. Under **Schema** kan du kontrollera varje kolumns datatyp, följa de indragna fälten i nästlade typer och se om ett fält kan innehålla null-värden.

## Kontrollera tal och tidsstämplar lokalt

Visaren bevarar siffrorna i 64-bitars heltal och decimaltal. Tidsstämplar med tidszon visas i UTC, och den ursprungliga tidszonen och precisionen anges i schemat. Filen avkodas i en webbläsarworker på din enhet. Hur stor fil du kan öppna beror på hur mycket minne som är tillgängligt i webbläsaren.
