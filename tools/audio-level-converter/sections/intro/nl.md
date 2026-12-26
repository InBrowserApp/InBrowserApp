## dBu en dBV naar volt omrekenen

Vergelijk het uitgangsniveau van een audio-interface met de ingangsspecificatie van een mengpaneel of versterker. Vul het niveau in de oorspronkelijke eenheid in. Wijzig de RMS-spanning om vanuit een meting terug te rekenen.

Beide schalen beschrijven spanningsverhoudingen. Deze converter gebruikt de gebruikelijke afgeronde referenties **0,775 V RMS voor 0 dBu** en **1 V RMS voor 0 dBV**. Sommige specificaties gebruiken de historische referentie van ongeveer 0,7746 V voor dBu, waardoor de laatste cijfers kunnen verschillen.

- Vanuit dBu: `V RMS = 0,775 × 10^(dBu / 20)`.
- Vanuit dBV: `V RMS = 10^(dBV / 20)`.
- Vanuit spanning: `niveau = 20 × log₁₀(V RMS / referentie)`. Nul volt heeft geen eindig decibelniveau.

## Wat is het verschil tussen +4 dBu en −10 dBV?

Een professioneel nominaal lijnniveau van **+4 dBu** is ongeveer **1,228 V RMS**. Een gangbaar consumentenniveau van **−10 dBV** is ongeveer **0,316 V RMS**. Het verschil is ongeveer **11,79 dB** doordat de referentiespanningen verschillen. Controleer het maximale ingangsniveau afzonderlijk voor clipping.

## Een sinus aflezen op een oscilloscoop

Bij een sinus rond nul is de piekspanning de RMS-spanning maal `√2`. De piek-piekspanning is tweemaal de piek. Een sinus van **2 Vpp** heeft een piek van **1 V** en ongeveer **0,707 V RMS**. Muziek en andere golfvormen kunnen andere verhoudingen hebben.

Digitale dBFS-metingen hebben een kalibratiewaarde van de interface nodig om een analoge spanning te bepalen. Geluidsdruk in dB SPL hangt ook af van de omzetter. Gebruik de [wet van Ohm-calculator](/nl/tools/ohms-law-calculator/) met RMS-spanning en weerstand voor vermogen in een resistieve belasting. Voor hoofdtelefoongevoeligheid en luisterniveaus gebruik je de [hoofdtelefoonvermogencalculator](/nl/tools/headphone-power-calculator/).
