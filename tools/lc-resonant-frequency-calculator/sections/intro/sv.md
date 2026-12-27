## Stäm av en LC-krets

Välj den storhet som ska beräknas och ange de två kända värdena. En spole på 10 µH och en kondensator på 100 pF resonerar till exempel vid cirka **5,033 MHz**. För att stämma av spolen till **5 MHz**, välj kapacitans och ange 5 MHz och 10 µH. Det ideala värdet är cirka **101,32 pF**. Använd [kalkylatorn för kondensatorkombinationer](../series-parallel-capacitor-calculator/) för att prova värden du har till hands.

## Hur fungerar LC-resonans?

Energi växlar mellan spolens magnetfält och kondensatorns elektriska fält. Vid resonans är de två [reaktansernas belopp](../reactance-calculator/) lika stora. En ideal seriekopplad LC-krets har impedansen noll vid resonans, medan en ideal parallellkopplad LC-krets har oändlig impedans.

- Resonansfrekvens i hertz — `f = 1 / (2π√(LC))`
- Induktans i henry — `L = 1 / ((2πf)²C)`
- Kapacitans i farad — `C = 1 / ((2πf)²L)`

Om bara ett komponentvärde fördubblas delas frekvensen med √2. Om båda fördubblas halveras frekvensen.

## Hur mycket kan komponenttoleranserna förskjuta frekvensen?

Välj varje komponents symmetriska tolerans eller sätt den till 0 % för att hålla värdet fast. För 10 µH ±5 % och 100 pF ±10 % är den lägsta frekvensen cirka **4,683 MHz** när båda värdena är maximala. Den högsta är cirka **5,443 MHz** när båda är minimala.

Detta är gränserna för värsta fallet i den ideala modellen. När en komponent beräknas används dess oavrundade värde för intervallet. Strökapacitans, förluster i spolen och belastning kan ändra den uppmätta responsen. Undersök resistans och bandbredd med [RLC-bodediagrammet](../rc-rlc-bode-plot/).
