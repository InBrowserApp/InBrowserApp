## Rita frekvenssvaret för ett RC- eller RLC-filter

Välj ett lågpass-, högpass- eller bandpassfilter och ange komponentvärden i enheter som kΩ, nF eller mH. De två Bodediagrammen har en gemensam logaritmisk frekvensaxel. Förstärkningen i decibel visar hur filtret ändrar amplituden hos en sinusformad insignal. Fasen i grader visar hur utsignalen förskjuts i förhållande till insignalen. Flytta frekvensmarkören eller skriv in en frekvens för att läsa av exakta värden. Diagrammen visar området kring gräns- eller resonansfrekvensen.

Kretsschemat visar över vilken komponent utspänningen tas ut. I en RC-krets tas utspänningen över kondensatorn för ett lågpassfilter och över resistorn för ett högpassfilter. I en seriekopplad RLC-krets tas den över kondensatorn för lågpass, resistorn för bandpass och spolen för högpass.

## Gränsfrekvens, resonans och bandbredd

För ett RC-filter är gränsfrekvensen 1/(2πRC). Vid den frekvensen är amplituden 1/√2 av utspänningens amplitud i passbandet, ungefär −3,01 dB. En resistor på 1 kΩ och en kondensator på 100 nF ger till exempel en gränsfrekvens nära 1,59 kHz. Fasen vid gränsfrekvensen är −45° för lågpass och +45° för högpass.

I en seriekopplad RLC-krets tar den induktiva och den kapacitiva reaktansen ut varandra vid 1/(2π√(LC)). Kvalitetsfaktorn Q är √(L/C)/R. Högre Q ger ett smalare passband för bandpassfiltret. Dess bandbredd vid −3 dB är R/(2πL). För RLC-lågpass och RLC-högpass visar verktyget seriekretsens resonansfrekvens. Förstärkningen vid den frekvensen beror på Q. Förstärkningens topp eller gränsfrekvensen kan ligga vid en annan frekvens.

## Vad diagrammen beskriver

Beräkningen utgår från ideala komponenter, en källa utan inre impedans och en obelastad utgång. Källresistans, en ansluten last och förluster i verkliga komponenter kan ändra frekvenssvaret, särskilt nära resonansen. Använd kurvorna för att jämföra värden och förutse trender innan du tar med dessa effekter i en kretsmodell eller mäter på en prototyp.
