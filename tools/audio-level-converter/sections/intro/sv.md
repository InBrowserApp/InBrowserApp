## Så omvandlar du dBu och dBV till volt

Jämför utgångsnivån från ett ljudgränssnitt med ingångsspecifikationen för en mixer eller förstärkare. Ange nivån i ursprunglig enhet. För att utgå från en mätning ändrar du RMS-spänningen.

Båda skalorna beskriver spänningsförhållanden. Omvandlaren använder de vanliga avrundade referenserna **0,775 V RMS för 0 dBu** och **1 V RMS för 0 dBV**. Vissa specifikationer använder den historiska referensen cirka 0,7746 V för dBu, så de sista siffrorna kan skilja sig.

- Från dBu: `V RMS = 0,775 × 10^(dBu / 20)`.
- Från dBV: `V RMS = 10^(dBV / 20)`.
- Från spänning: `nivå = 20 × log₁₀(V RMS / referens)`. Noll volt har ingen ändlig decibelnivå.

## Vad är skillnaden mellan +4 dBu och −10 dBV?

En professionell nominell linjenivå på **+4 dBu** är cirka **1,228 V RMS**. En vanlig konsumentnivå på **−10 dBV** är cirka **0,316 V RMS**. Skillnaden är cirka **11,79 dB** eftersom referensspänningarna skiljer sig. Kontrollera maximal ingångsnivå separat för att bedöma klippning.

## Läs en sinusvåg på ett oscilloskop

För en sinusvåg centrerad kring noll är toppspänningen RMS-spänningen multiplicerad med `√2`. Topp-till-topp-spänningen är dubbla toppen. En sinusvåg på **2 Vpp** har toppen **1 V** och cirka **0,707 V RMS**. Musik och andra vågformer kan ha andra förhållanden.

Digitala dBFS-avläsningar kräver ett kalibreringsvärde från gränssnittet för att ge en analog spänning. Ljudtryck i dB SPL beror också på omvandlaren. Använd [kalkylatorn för Ohms lag](/sv/tools/ohms-law-calculator/) med RMS-spänning och resistans för effekt i en resistiv last. För hörlurskänslighet och lyssningsnivåer, se [hörlurseffektkalkylatorn](/sv/tools/headphone-power-calculator/).
