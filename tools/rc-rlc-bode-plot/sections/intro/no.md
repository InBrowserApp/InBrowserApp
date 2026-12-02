## Tegn frekvensresponsen til et RC- eller RLC-filter

Velg et lavpass-, høypass- eller båndpassfilter, og oppgi komponentverdier i enheter som kΩ, nF eller mH. De to Bode-diagrammene bruker samme logaritmiske frekvensakse. Forsterkningen i desibel viser hvordan filteret endrer amplituden til et sinusformet inngangssignal. Fasen i grader viser hvordan utgangssignalet er forskjøvet i forhold til inngangssignalet. Flytt frekvensmarkøren eller oppgi en frekvens for å lese av de nøyaktige verdiene. Diagrammene viser området rundt grense- eller resonansfrekvensen.

Kretsskjemaet viser hvilken komponent utgangsspenningen tas over. I en RC-krets tas utgangsspenningen over kondensatoren for lavpass og over motstanden for høypass. I en seriekoblet RLC-krets tas den over kondensatoren for lavpass, motstanden for båndpass og spolen for høypass.

## Grensefrekvens, resonans og båndbredde

For et RC-filter er grensefrekvensen 1/(2πRC). Ved grensefrekvensen er amplituden 1/√2 av utgangsamplituden i passbåndet, omtrent −3,01 dB. En motstand på 1 kΩ og en kondensator på 100 nF gir for eksempel en grensefrekvens på omtrent 1,59 kHz. Fasen ved grensefrekvensen er −45° for lavpass og +45° for høypass.

I en seriekoblet RLC-krets opphever den induktive og den kapasitive reaktansen hverandre ved 1/(2π√(LC)). Q-faktoren er √(L/C)/R. En høyere Q gir et smalere passbånd for båndpassfilteret, og båndbredden ved −3 dB er R/(2πL). For RLC-lavpass og RLC-høypass viser verktøyet seriekretsens resonansfrekvens. Forsterkningen ved denne frekvensen avhenger av Q. Forsterkningstoppen eller grensefrekvensen kan ligge ved en annen frekvens.

## Hva diagrammene modellerer

Beregningen bruker ideelle komponenter, en kilde uten indre impedans og en ubelastet utgang. Kildemotstand, en tilkoblet last og tap i virkelige komponenter kan endre frekvensresponsen, særlig rundt resonansfrekvensen. Bruk kurvene til å sammenligne verdier og anslå hvordan responsen endrer seg, før du tar med disse effektene i en kretsmodell eller måler på en prototype.
