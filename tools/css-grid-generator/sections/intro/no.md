## Lag et CSS Grid-oppsett

Start med et sideoppsett, kort i rutenett eller et tomt rutenett. Angi antall kolonner og rader, og juster avstanden mellom dem. Under **Sporstørrelser** kan du angi bredden på hver kolonne og høyden på hver rad. Med et sidefelt på `12rem` og en innholdskolonne på `1fr` får innholdskolonnen for eksempel resten av plassen.

## Plasser elementer i navngitte rutenettområder

Velg en tom celle og deretter det motsatte hjørnet av rektangelet. Velg samme celle to ganger for å lage et område på én celle. Velg et eksisterende område hvis du vil gi det nytt navn eller fjerne det. CSS-koden bruker `grid-template-areas` på beholderen og `grid-area` på hvert element. Hvert navngitte område må være rektangulært, så et nytt område trenger egne celler.

## Kopier CSS og HTML til prosjektet ditt

Kopier CSS-koden til stilarket og HTML-koden til siden eller komponenten din. De genererte klassenavnene knytter elementene til områdene sine. Bytt ut plassholderteksten med ditt eget innhold. Bruk enheter som `fr`, `rem` og `%`, eller en sporstørrelse som `minmax(8rem, 1fr)`, slik at oppsettet kan tilpasse seg beholderen.

## Forstå spor og avstander

Et spor er plassen én rad eller kolonne tar opp. Et spor med enheten `fr` får en andel av den gjenværende plassen, mens `auto` kan tilpasse sporet til innholdet. Avstanden skiller spor som ligger ved siden av hverandre. Bruk innvendig avstand på beholderen hvis du vil ha luft rundt hele rutenettet.
