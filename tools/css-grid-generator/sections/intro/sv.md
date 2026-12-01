## Bygg en layout med CSS Grid

Börja med en sidlayout, ett rutnät med kort eller ett tomt rutnät. Ange antalet kolumner och rader och justera sedan mellanrummen. Under **Rad- och kolumnstorlekar** anger du bredden för varje kolumn eller höjden för varje rad. En sidopanel på `12rem` bredvid en innehållskolumn på `1fr` lämnar till exempel resten av utrymmet åt innehållet.

## Placera element i namngivna områden

Välj en tom cell och sedan rektangelns motsatta hörn. Välj samma cell två gånger för att skapa ett område med en enda cell. Välj ett befintligt område för att byta namn på eller ta bort det. Den genererade CSS-koden använder `grid-template-areas` på behållaren och `grid-area` på varje element. Varje område måste bilda en rektangel, så varje nytt område behöver egna celler.

## Kopiera CSS och HTML till ditt projekt

Kopiera CSS-koden till stilmallen och HTML-koden till sidan eller komponenten. De genererade klassnamnen kopplar elementen till deras områden. Ersätt platshållartexten med ditt eget innehåll. Använd enheter som `fr`, `rem` och `%` eller en storlek som `minmax(8rem, 1fr)` så att layouten kan anpassas till behållaren.

## Förstå spår och mellanrum i rutnätet

Ett spår är det utrymme som en rad eller kolumn tar upp. Ett spår i `fr` får en andel av det återstående utrymmet, medan `auto` kan anpassa spårets storlek till innehållet. Ett mellanrum skiljer angränsande spår åt. Använd en inre marginal på behållaren när du behöver utrymme runt hela rutnätet.
