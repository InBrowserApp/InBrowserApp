## Jämför två konverteringsgrader

Använd en datarad per grupp. För ett registreringstest anger du antalet unika besökare som tilldelats varje version och hur många som registrerade sig. Använd samma observationsperiod och definition av konvertering i båda grupperna. En besökare som registrerar sig två gånger räknas en gång.

I exemplet konverterar 100 av 1000 besökare på A och 120 av 1000 på B. Andelarna är 10 % och 12 %.

- **Absolut skillnad** är B minus A: en ökning med 2 procentenheter.
- **Relativ förändring** delar skillnaden med A: en ökning med 20 %. När A är noll är kvoten odefinierad, men skillnaden i procentenheter fungerar fortfarande.

## Är skillnaden statistiskt signifikant?

Det tvåsidiga z-testet undersöker om andelarna skiljer sig åt i någon riktning. Under hypotesen om lika konverteringssannolikheter summeras konverteringarna i båda grupperna och delas med totalt antal besökare för att få r. För gruppstorlekarna nA och nB är standardfelet `√(r × (1 − r) × (1/nA + 1/nB))`. Dividera skillnaden mellan andelarna med felet för att få z.

P-värdet är under hypotesen sannolikheten för en minst lika extrem teststatistika i någon av riktningarna. I exemplet är det cirka 0,153, över gränsen 0,05. Uppgifterna påvisar ingen skillnad men bevisar inte att versionerna fungerar lika bra. En statistiskt signifikant förändring kan också vara för liten för att motivera införande.

## När används testet?

Använd oberoende, slumpmässigt tilldelade grupper och en jämförelse som planerats i förväg. Att kontrollera upprepade gånger och stoppa så snart p understiger 0,05 ökar antalet falskt positiva resultat. Flera varianter eller mått kräver också justeringar.

Kalkylatorn utför inte z-testet om en grupp har färre än 10 konverteringar eller 10 utan konvertering, observerade eller förväntade vid lika konverteringsgrader. Multiplicera varje grupps storlek med den sammanlagda andelen r och med 1 − r för att få förväntade antal. Vid små antal kan Fishers exakta test övervägas. Läs mer om svanssannolikheter i [kalkylatorn för sannolikhetsfördelning](/sv/tools/probability-distribution-calculator/).
