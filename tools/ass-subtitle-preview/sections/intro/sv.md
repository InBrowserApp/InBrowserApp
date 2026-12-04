## Öppna en video och formaterade undertexter

Välj en video och en tillhörande `.ass`- eller `.ssa`-fil, eller dra dem till visaren. Videon spelas upp med webbläsarens inbyggda uppspelning, så vilka format och kodekar som stöds beror på webbläsaren. **Prova ett exempel** öppnar ett kort utdrag ur trailern till Big Buck Bunny med ett exempel på ett undertextspår. Dina egna filer stannar i webbläsaren.

## Kontrollera tider, placering och effekter

Spela upp videon eller sök på tidslinjen för att se undertexterna vid en viss tidpunkt. Förhandsvisningen använder libass för att rendera Advanced SubStation Alpha- och SubStation Alpha-stilar, inklusive justering, position, kontur, skugga, rörelse samt in- och uttoning. Kontrollera texten mot både ljusa och mörka delar av bilden. [Guide till ASS-formatet](https://github.com/libass/libass/wiki/ASS-File-Format-Guide)

## Matcha typsnitten i undertextfilen

Välj **Lägg till typsnitt** för att öppna lokala `.ttf`-, `.otf`-, `.woff`- eller `.woff2`-filer som används av undertexterna. Renderaren kan också använda typsnitt som är inbäddade i undertextfilen. När det begärda typsnittet inte är tillgängligt används ett ersättningstypsnitt, vilket kan ändra radbrytningar och placering. Om äldre undertexter visar oläsliga tecken, ändra **Kodning för undertexter** så att den matchar originalfilen. [Typsnittshantering i JASSUB](https://github.com/ThaUnknown/jassub#understanding-font-management)
