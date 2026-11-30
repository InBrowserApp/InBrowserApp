## Så kontrollerar du Markdown-länkar i en mapp

Välj projektmappen eller dokumentationsmappen med Markdown-filerna och filerna de länkar till. Verktyget går igenom länkar och bilder i Markdown, även referenslänkar och länkar till rubriker i samma fil. Öppna källfilen vid varje problem för att hitta och rätta länken. Verktyget läser de valda filerna i webbläsaren.

## Så fungerar relativa sökvägar och rubriklänkar

En länk som `../images/logo.png` utgår från den Markdown-fil där länken står. En sökväg som börjar med / utgår från den valda mappen enligt GitHubs regler för länkar i ett kodförråd. När länkmålet är en Markdown-fil kontrollerar verktyget rubrikankare i GitHub-stil, inklusive suffix för återkommande rubriker. Externa webbadresser hoppas över. För andra filtyper kontrolleras att målfilen finns.

## Så rättar du trasiga Markdown-länkar

Kontrollera stavningen och användningen av stora och små bokstäver i fil- och mappnamnen. Använd `%20` för mellanslag i länkmålet. Om en rubrik saknas, jämför delen efter `#` med rubriken i den Markdown-fil länken pekar på. Om länken leder utanför den valda mappen väljer du projektets rotmapp som innehåller målet och kontrollerar på nytt.
