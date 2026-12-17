## Designa en knapp för din sida

Välj en startstil och ändra knapptext och färger. Färgväljaren och hexfälten med sex tecken styr samma färger. Justera det inre avståndet för att skapa utrymme innanför kanten. Till exempel ger 12 px vertikalt och 24 px horisontellt inre avstånd texten dubbelt så mycket utrymme på sidorna som ovanför och nedanför.

För pekaren över förhandsvisningen eller växla till hovringsläget på en pekskärm. Tryck på Tab för att fokusera knappen och se dess fokusring. Förhandsvisningen har ingen åtgärd kopplad till sig.

## Kontrollera båda bakgrundsfärgerna

De två förhållandena jämför texten med standardbakgrunden och bakgrunden vid hovring. Varje resultat använder WCAG AA-gränsen för normal text, minst 4,5 till 1, även när du ökar textstorleken. Vitt på #2563eb godkänns, men vitt på #93c5fd gör det inte.

Kontrollerna gäller bara etiketten. Kontrollera även knappens kant och fokusring mot bakgrunden på din egen sida. Använd [färgkontrastkontrollen](/sv/tools/color-contrast-checker/) för att jämföra andra färgpar.

## Använd HTML och CSS

Klistra in HTML där du vill ha knappen och lägg till CSS i din stilmall. Använd samma klassnamn i båda. Knappen ärver sidans teckensnittsfamilj, så radbrytningar kan ändras.

HTML-koden använder `type="button"` för att undvika att skicka ett formulär. Koppla knappen till en egen åtgärd eller använd `type="submit"` för att skicka ett formulär. För navigering använder du en länk med `href` och samma klass. Behåll regeln `:focus-visible` så att tangentbordsanvändare kan se var de är.
