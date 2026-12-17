## Så beräknar du nettonuvärdet

Ange det du betalar i dag som ett positivt belopp för grundinvesteringen. Skriv 0 om du inte har någon kostnad från början. Klistra in nettokassaflödena i tidsordning, ett per rad. Perioderna är lika långa och varje in- eller utbetalning sker i slutet av perioden. Sätt ett minustecken framför utbetalningar och skriv `0` på en egen rad för varje period utan kassaflöde. Använd samma valuta för alla belopp.

Anpassa kalkylräntan till periodens längd. Använd årsränta för årliga kassaflöden och månadsränta för månatliga kassaflöden. Om varje rad motsvarar ett år anger du `10` för en årsränta på 10 %.

## Formel och räkneexempel för nettonuvärde (NPV)

Dela varje framtida kassaflöde med `(1 + r)^t`, där `r` är kalkylräntan i decimalform och `t` är periodens nummer. Summera nuvärdena och dra av grundinvesteringen. Beloppet i period 0 diskonteras inte. Kalkylatorn visar beloppen avrundade till två decimaler men beräknar summan med de oavrundade värdena.

En maskin kostar 10 000 i dag och ger under de kommande tre åren kassaflöden på 3 000, 4 200 respektive 6 800. Med en kalkylränta på 10 % är betalningarna värda 11 307,29 i dag. Efter avdrag för inköpspriset blir nettonuvärdet **1 307,29**. I svensk Excel är formeln `=NETNUVÄRDE(10%;3000;4200;6800)-10000`. Dra av grundinvesteringen utanför funktionen NETNUVÄRDE.

## Så tolkar du resultatet

Ett positivt nettonuvärde innebär att de förväntade kassaflödena är värda mer i dag än grundinvesteringen vid den valda kalkylräntan. Är nettonuvärdet negativt är de värda mindre. Prova en högre kalkylränta eller lägre förväntade inbetalningar för att se hur känsligt resultatet är för dina antaganden.

Använd Excel-funktionen XNUVÄRDE om betalningarna sker med ojämna mellanrum. Med [ränta på ränta-kalkylatorn](/sv/tools/compound-interest-calculator/) kan du uppskatta hur ditt saldo växer med regelbundna insättningar.
