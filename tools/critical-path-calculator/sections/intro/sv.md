## Hur hittar jag projektets kritiska linje?

Ange en aktivitet per rad i ordningen **namn, varaktighet, föregångare**. Skilj fälten åt med semikolon eller tabbar. Exempelvis betyder `Utveckling;3;Formgivning,Granskning` att Utveckling tar tre tidsenheter och kan börja först när både Formgivning och Granskning är klara. Klistra in rader från ett kalkylblad utan rubrikraden. Namnen måste stämma exakt, men raderna kan stå i valfri ordning.

Använd samma enhet genomgående, till exempel timmar eller arbetsdagar. Ange 0 i varaktighet för en milstolpe. Tiderna räknas från projektstarten. En aktivitet på två dagar som börjar vid 0 slutar vid 2, då nästa aktivitet kan börja. Beräkningen förutsätter tillgängliga resurser utan uppehåll i kalendern eller extra väntetider mellan aktiviteterna.

I exemplet tar Planering 2 dagar, Formgivning 4 och Utveckling 3. Milstolpen Lansering tar ingen tid. Den här linjen tar **9 dagar**. Textarbete och Granskning tar tillsammans 3 dagar och löper parallellt med Formgivning. Om du summerar alla aktiviteter blir den beräknade projekttiden för lång.

## Vad är skillnaden mellan total och fri tidsmarginal?

Den totala tidsmarginalen anger hur mycket en aktivitet kan försenas utan att projektets slut flyttas fram. Den fria tidsmarginalen anger hur mycket aktiviteten kan försenas utan att den tidigaste starten för någon direkt efterföljare flyttas fram. Alla aktiviteter utan efterföljare ska vara klara senast vid projektets slut.

Textarbete slutar vid 4 och Granskning kan börja direkt. Textarbete har **1 dags total tidsmarginal** men ingen fri tidsmarginal. En dags försening flyttar Granskning till dag 5 och Utveckling kan fortfarande börja vid 6. Textarbete och Granskning delar på den dagen. Om båda använder den försenas lanseringen.

## Hur hanterar kritiska linjens metod (CPM) lika långa vägar?

Vid framåträkning väljer du det högsta värdet för tidigaste slut bland föregångarna som tidigaste start och lägger till varaktigheten. Vid bakåträkning väljer du det lägsta värdet för senaste start bland efterföljarna som senaste slut och drar av varaktigheten. Senaste start minus tidigaste start ger den totala tidsmarginalen.

Ändra varaktigheten för Granskning från 1 till 2 dagar. Båda grenarna slutar nu vid 6 och projektet tar fortfarande 9 dagar. Använd knapparna för att se båda de kritiska linjerna. Om du bara kortar den ena grenen är den andra fortfarande lika lång.
