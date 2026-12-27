## Hoeveel vermogen reflecteert een VSWR van 2:1?

Kies VSWR en vul 2 in. Ongeveer 11,11% van het invallende vermogen wordt gereflecteerd. Van 100 W op de antennepoort keert ongeveer 11,11 W terug en wordt 88,89 W opgenomen. Het mismatchverlies is ongeveer 0,512 dB. Een deel van het opgenomen vermogen kan warmte worden, dus deze waarde alleen bepaalt het uitgestraalde vermogen niet.

## Retourverlies en S11 hebben tegengestelde tekens

Een netwerkanalysator die S11 als logaritmische grootte toont geeft −20 dB aan waar een specificatie 20 dB retourverlies kan noemen. Kies de beschikbare meting en behoud het teken. Beide geven een reflectiecoëfficiëntgrootte van 0,1, een VSWR van ongeveer 1,22:1 en slechts 1% gereflecteerd vermogen. Hoger retourverlies betekent minder reflectie.

## RF-metingen omrekenen

Voor een passieve poort met reële referentie-impedantie is `r = |Γ|` de gereflecteerde spanningsamplitude gedeeld door de invallende amplitude. De gereflecteerde vermogensfractie is `r²`. De spanningsstaande-golfverhouding is `(1 + r) / (1 − r)`. Retourverlies is `−20 log₁₀(r)` dB en mismatchverlies is `−10 log₁₀(1 − r²)` dB.

Een perfecte aanpassing geeft 1:1 VSWR en oneindig retourverlies. Bij totale reflectie is VSWR oneindig en retourverlies nul. Gebruik 0% of 100% gereflecteerd vermogen om deze grenzen te controleren. Vergelijk metingen bij dezelfde frequentie en hetzelfde referentievlak. Een verliesgevende voedingslijn kan een slechte antenneaanpassing verhullen. Bij het [afstemmen van een dipool](/nl/tools/dipole-antenna-length-calculator/) bewijst een lage VSWR op zichzelf geen resonantie en onthult die het teken van de [reactantie](/nl/tools/reactance-calculator/) niet.
