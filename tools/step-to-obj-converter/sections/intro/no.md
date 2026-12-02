## Konverter STEP eller STP til Wavefront OBJ

Velg **Åpne fil**, eller slipp en `.step`- eller `.stp`-modell i konvertereren. Eksporter en sammenstilling som én STEP-fil med alle delene før du konverterer den. Velg **Prøv et eksempel** for å konvertere en monteringsbrakett. Last ned `.obj`-filen og åpne den i [OBJ-viseren](../obj-viewer/) eller 3D-modelleringsprogrammet ditt. Konverteringen skjer lokalt i nettleseren.

## Behold delenes plassering, målestokken og aksene

OBJ lagrer koordinater uten måleenhet. Denne konvertereren bruker millimeter. En kant på 60 mm får dermed en koordinatlengde på 60 i OBJ-filen. Velg millimeter ved import, eller tilpass målestokken hvis prosjektet bruker meter. Aksene i STEP-modellen og delenes plassering bevares. Hvis programmet spør hvilken akse som peker opp, velger du samme orientering som i kildemodellen.

## Hva blir med i OBJ-filen?

Konvertereren deler CAD-flater som støttes, inn i trekanter, lagrer eksporterte deler som navngitte objekter og tar med normalvektorer i hjørnepunktene der de finnes. Krumme flater blir tilnærmet med trekanter. Behold STEP-filen hvis du vil redigere eller måle den opprinnelige CAD-geometrien. `.obj`-filen inneholder geometrien. Bruk [STEP til GLB-konvertereren](../step-to-glb-converter/) for å få med støttede farger på legemer og flater i én fil.
