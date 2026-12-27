## Så beräknar du ersättningskapacitansen

Ange värdet på varje kondensator och välj enhet. Lägg till en rad för varje ytterligare komponent. Båda resultaten uppdateras samtidigt så att du kan jämföra de två kopplingssätten med samma komponenter. Om en keramisk kondensator är märkt `104` tolkar [kalkylatorn för kondensatorkoder](../capacitor-code-calculator/) det som 100 nF.

Exempelvis är 100 nF och 0,1 µF lika stora eftersom 1 µF är 1000 nF. Dessa två kondensatorer ger **50 nF** i serie eller **200 nF** parallellt. Det hjälper dig att välja komponenter till en [RC-tidskrets](../rc-time-constant-calculator/).

## Vilken formel gäller?

Använd samma enhet för alla värden när du räknar för hand.

- **I serie** bildar kondensatorerna en enda väg utan förgreningar mellan dem. Addera inverserna och ta inversen av summan. För två kondensatorer gäller `C = C1 × C2 / (C1 + C2)`. Resultatet är mindre än den minsta kapacitansen.
- **Parallellt** är varje kondensator ansluten till samma två noder. Kapacitanserna adderas direkt, alltså `C = C1 + C2 + …`. Resultatet är större än den största kapacitansen.

I en blandad krets ersätter du en grupp som är helt serie- eller parallellkopplad med dess ersättningskapacitans. Upprepa sedan för de återstående grupperna.

## Kan jag addera märkspänningarna?

Kalkylatorn använder ideala kapacitanser. Den bestämmer inte en säker driftspänning. Vid parallellkoppling ligger hela den tillförda spänningen över varje komponent. Vid seriekoppling kan spänningen fördelas ojämnt på grund av skillnader i kapacitans och läckström. Kontrollera komponenternas datablad innan du bygger en krets.
