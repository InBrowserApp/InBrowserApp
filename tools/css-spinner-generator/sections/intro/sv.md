## Skapa en laddningsindikator för en webbsida

Välj en roterande ring, pulserande prickar eller rörliga staplar. Ange bredden i pixlar och tiden för en cykel i millisekunder. En kortare tid gör animationen snabbare. Prova **24 px och 900 ms** för en kompakt indikator bredvid ”Sparar ändringar…”.

Använd den mörka bakgrunden för att kontrollera färgen mot en annan yta. Förhandsgranskningens bakgrund och pausknappen stannar i generatorn. Bara indikatorns färg följer med i CSS-koden. Texten ärver färgen från din sida, så [kontrollera kontrasten](/sv/tools/color-contrast-checker/) mot den faktiska bakgrunden.

## Var ska HTML och CSS placeras

Klistra in CSS-koden i stilmallen och placera HTML-koden där statusen ska visas. Animationen använder CSS-nyckelbilder och behöver varken ett JavaScript-bibliotek eller en bildfil. Din app styr när statusen visas och när den tas bort eller ersätts med ett resultat.

Ringen roterar ett varv per cykel. Prickarna och staplarna använder tre element med förskjutna fördröjningar. Om du vill använda flera designer på samma sida ger du varje uppsättning klasser och nyckelbilder egna namn och uppdaterar hänvisningarna. Använd [generatorn för CSS-animationer](/sv/tools/css-animation-generator/) för en egen övergång mellan två lägen.

## Gör laddningsmeddelandet användbart även utan rörelse

Den genererade HTML-koden använder `role="status"` för en live-region med ett icke brådskande meddelande och `aria-hidden="true"` för den dekorativa formen. För tillförlitliga uppläsningar placerar du först en tom statusregion på sidan och uppdaterar innehållet när arbetet börjar. Undvik att upprepa meddelandet vid varje animationscykel.

Animationen körs bara när `prefers-reduced-motion: no-preference` matchar. Vid minskad rörelse står formen stilla och meddelandet är synligt. Använd en laddningsindikator när det återstående arbetet är okänt. Om du vet hur många procent som är klara kan ett `<progress>`-element med etikett ge bättre information.
