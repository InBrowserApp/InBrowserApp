## Hur många Elo-poäng kan du vinna eller förlora?

Ange spelarnas ratingtal före partiet och välj en K-faktor för varje spelare. Läs av raden för vinst för A, remi eller vinst för B. Varje resultatcell visar den nya ratingen och förändringen i poäng. Byt plats på spelarna för att se samma möte ur motståndarens perspektiv.

Om A till exempel har 1600 poäng och B har 1400 är den förväntade poängen för A cirka **75,97 %**. Med en K-faktor på 20 för båda får A **4,81** poäng vid vinst, tappar **5,19** vid remi och tappar **15,19** vid förlust. När K-faktorerna är lika ändras B:s rating med lika många poäng i motsatt riktning.

## Förväntad poäng och Elo-formeln

Med ratingtalen A och B är den förväntade poängen för A `E = 1 / (1 + 10^((B − A) / 400))`. För B är den `1 − E`. Två spelare med samma rating har en förväntad poäng på en halv poäng var. Om partiet kan sluta med remi ingår halva sannolikheten för remi i den förväntade poängen. Därför kan du inte utläsa vinstchansen enbart ur det värdet.

Resultatet i partiet (score) är 1 vid vinst, 0,5 vid remi och 0 vid förlust. Ratingförändringen är `K × (score − E)`. Lägg den till ratingen före partiet. Ju högre K, desto mer ändras ratingen vid samma resultat. Om spelarna har olika K-faktorer kan den ena vinna fler eller färre poäng än den andra förlorar.

## Vilken K-faktor ska du använda?

Använd värdet som klubben eller tävlingsledningen har bestämt. I exemplet är det 20. Kalkylatorn använder en skala på 400 poäng utan att sätta ett tak för ratingskillnaden. Värdena som visas avrundas till två decimaler efter beräkningen. En mycket liten förändring kan avrundas till noll.

Officiella schackratingar kan bygga på poängtabeller, gränsvärden och samlade uppdateringar per ratingperiod. Vissa nätplattformar använder Glicko eller andra system. Inför en klubbtävling kan du också skapa ett [spelschema](../tournament-bracket-scheduler/) och använda [schackklockan](../online-chess-clock/).
