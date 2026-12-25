## Hur lång tid tar det att ladda en kondensator?

Ange resistans och kapacitans och välj laddning eller urladdning. Ange förfluten tid för att se kondensatorspänningen då. Ange en målspänning för att hitta tiden tills kretsen passerar tröskeln. De två avläsningarna är oberoende.

RC-tidskonstanten är `τ = R × C`. Med ohm och farad får du sekunder. Med **10 kΩ och 100 µF** är tidskonstanten **1 s**. En fördubbling av endera komponenten fördubblar tiden till samma andel av spänningsändringen.

- **Laddning** från noll mot konstant matning följer `V(t) = Vs × (1 − exp(−t/τ))`. Med 5 V når kondensatorn cirka 3,161 V efter 1 s och passerar 3,3 V efter cirka 1,079 s.
- **Urladdning** genom motståndet följer `V(t) = V₀ × exp(−t/τ)`. Från 5 V återstår cirka 1,839 V efter 1 s. I båda riktningarna tar halva ändringen cirka 0,693 s i exemplet.

## Varför fem tidskonstanter?

Efter en tidskonstant är cirka 63,2 % av spänningsändringen klar; efter fem cirka 99,33 %. Den ideala kurvan närmar sig slutspänningen asymptotiskt, så välj ett mål strikt mellan noll och full spänning.

För en RC-fördröjning använder du ingångens omslagströskel från databladet. Modellen antar konstant resistans och kapacitans utan läckage eller extra last. Toleranser och belastning kan ändra fördröjningen. För gränsfrekvens och fas, se [RC- och RLC-Bodediagrammet](../rc-rlc-bode-plot/).
