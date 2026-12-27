## TSS voor fietsen berekenen

Vul je functioneel drempelvermogen (FTP) op de datum van de rit in en het genormaliseerde vermogen (NP) van je fietscomputer of trainingsapp. Gebruik de tijd waarin de activiteitentimer liep, zonder pauzes. Je kunt 90 minuten of 1 uur en 30 minuten invullen. Lege tijdvelden tellen als nul.

Open voor het importeren een FIT-activiteit met één fietssessie. De calculator leest de opgeslagen sessievelden `normalized_power` en `total_timer_time`. Je vult FTP afzonderlijk in. Sommige apparaten registreren vermogensmetingen zonder NP op te slaan. De calculator reconstrueert NP niet uit die metingen en gebruikt ook niet het gemiddelde vermogen als vervanging.

## Training Stress Score en Intensity Factor

De Intensity Factor (IF) is het genormaliseerde vermogen gedeeld door FTP. Vermenigvuldig de ritduur in uren met het kwadraat van IF en vervolgens met 100 om de vermogensgebaseerde Training Stress Score (TSS) te krijgen.

Bij een rit van 90 minuten met 200 W NP en 250 W FTP is de IF `200 ÷ 250 = 0,8`. De rit levert `1,5 × 0,8² × 100 = 96` TSS op, of 64 punten per uur. Eén uur op FTP levert 100 TSS op. Korte, zware inspanningen kunnen een IF boven 1 hebben. De berekening gebruikt de niet-afgeronde verhouding.

## Waarom kan mijn score afwijken van mijn trainingsapp?

Genormaliseerd vermogen weegt zware inspanningen zwaarder mee dan een gewoon gemiddelde. Op een heuvelachtige rit of bij intervallen kan het verschil groot zijn. Controleer de FTP op de ritdatum, hoe pauzes worden verwerkt en of de app NP opnieuw berekent. Scores op basis van hartslag en hardlopen gebruiken andere methoden. Twee ritten met dezelfde TSS kunnen heel verschillende intensiteitspatronen hebben.

Bekijk de [formule van TrainingPeaks](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/). Gebruik de [vermogenszonecalculator](/nl/tools/cycling-power-zone-calculator/) om FTP om te zetten in trainingszones of [exporteer FIT-metingen naar CSV](/nl/tools/fit-to-csv-converter/) om geregistreerde watts te bekijken.
