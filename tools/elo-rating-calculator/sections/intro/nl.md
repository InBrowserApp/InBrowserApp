## Hoeveel Elo-punten kun je winnen of verliezen?

Vul de ratings van vóór de partij in en kies voor elke speler een K-factor. Bekijk de rij voor winst van A, remise of winst van B. In elke resultaatcel zie je de nieuwe rating en het verschil in punten. Wissel de spelers om dezelfde partij vanuit het andere perspectief te bekijken.

Heeft A bijvoorbeeld 1600 punten en B 1400, dan is de verwachte score van A ongeveer **75,97%**. Met een K-factor van 20 voor beide spelers krijgt A er bij winst **4,81** punten bij. Bij remise verliest A **5,19** punten en bij verlies **15,19**. Bij gelijke K-factoren verandert de rating van B met evenveel punten in de tegenovergestelde richting.

## De verwachte score en de Elo-formule

Bij ratings A en B is de verwachte score voor A `E = 1 / (1 + 10^((B − A) / 400))`. Voor B is dat `1 − E`. Bij gelijke ratings is de verwachte score voor beide spelers een half punt. Als remise mogelijk is, telt de helft van de remisekans mee in de verwachte score. Je kunt er dus niet rechtstreeks de winstkans uit afleiden.

De behaalde score is 1 bij winst, 0,5 bij remise en 0 bij verlies. De ratingwijziging is `K × (score − E)`. Tel die op bij de oorspronkelijke rating. Hoe hoger K, hoe sterker de rating verandert bij dezelfde uitslag. Bij verschillende K-factoren kan de ene speler meer of minder punten winnen dan de andere verliest.

## Welke K-factor gebruik je?

Gebruik de waarde die je club of je competitie voorschrijft. In het voorbeeld is dat 20. De calculator gebruikt de schaal van 400 punten zonder het ratingverschil te begrenzen. Pas na de berekening worden de getoonde waarden afgerond op twee decimalen. Een heel kleine wijziging kan daardoor als nul worden weergegeven.

Officiële schaakratings kunnen worden berekend met scoretabellen, bovengrenzen en aanpassingen per ratingperiode. Sommige online platforms gebruiken Glicko of een ander systeem. Voor een clubtoernooi kun je ook een [toernooischema](../tournament-bracket-scheduler/) maken en de [schaakklok](../online-chess-clock/) gebruiken.
