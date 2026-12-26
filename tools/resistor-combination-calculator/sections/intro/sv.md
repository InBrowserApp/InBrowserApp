## Hur får man 250 Ω med standardmotstånd?

Anta att en krets behöver 250 Ω och att du har en E24-sats. Ange `250`, välj Ω och sedan E24. Den närmaste enskilda resistorn är **240 Ω**, vilket är 4 % under målvärdet. Två standardkomponenter kan ge 250 Ω i båda kopplingarna.

- **Seriekoppling** — Koppla 120 Ω och 130 Ω efter varandra. Resistanserna summeras till 250 Ω.
- **Parallellkoppling** — Koppla 300 Ω och 1,5 kΩ mellan samma två punkter. Multiplicera resistanserna och dela med summan: `300 × 1500 ÷ (300 + 1500) = 250` Ω.

Kalkylatorn hittar den minsta absoluta skillnaden för varje koppling. Du kan använda två identiska komponenter. Om flera par ger samma resultat väljs paret med minst skillnad mellan värdena. Kontrollera strömmar och spänningsfall i [likströmslabbet](/sv/tools/dc-circuit-lab/).

## Vilken motståndsserie ska jag välja?

Välj den serie som motsvarar dina komponenter. E6, E12, E24 och E96 har 6, 12, 24 respektive 96 preferensvärden per dekad. E12 innehåller till exempel 4,7 Ω, 47 Ω och 470 Ω. Sökningen använder nominella standardvärden från 1 Ω till 10 MΩ. Identifiera en komponent med dess [färgkod](/sv/tools/resistor-color-code-calculator/) eller [SMD-märkning](/sv/tools/smd-resistor-code-calculator/).

## Vad betyder avvikelsen i procent?

Subtrahera målvärdet från ersättningsresistansen, dela med målvärdet och multiplicera med 100. En negativ avvikelse betyder att resultatet är för lågt och en positiv att det är för högt.

Vid 0 % stämmer de angivna nominella värdena exakt. Den verkliga resistansen varierar med tillverkningstolerans och temperatur. Kontrollera nödvändig tolerans och effektförlusten i varje resistor innan du väljer komponenter.
