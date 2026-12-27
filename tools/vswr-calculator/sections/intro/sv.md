## Hur mycket effekt reflekterar VSWR 2:1?

Välj VSWR och ange 2. Cirka 11,11 % av den infallande effekten reflekteras. Av 100 W som når antennporten går cirka 11,11 W tillbaka och 88,89 W tas emot. Missanpassningsförlusten är cirka 0,512 dB. En del av den mottagna effekten kan bli värme, så värdet ensamt visar inte utstrålad effekt.

## Returförlust och S11 har motsatta tecken

En nätverksanalysator som visar S11 som logaritmiskt belopp visar −20 dB där ett datablad kan ange 20 dB returförlust. Välj den mätning du har och behåll tecknet. Båda ger reflektionskoefficientens belopp 0,1, VSWR cirka 1,22:1 och bara 1 % reflekterad effekt. Högre returförlust betyder mindre reflektion.

## Omvandla RF-mätningar

För en passiv port med reell referensimpedans är `r = |Γ|` den reflekterade spänningsamplituden delad med den infallande amplituden. Andelen reflekterad effekt är `r²`. Spänningsståendevågsförhållandet är `(1 + r) / (1 − r)`. Returförlusten är `−20 log₁₀(r)` dB och missanpassningsförlusten `−10 log₁₀(1 − r²)` dB.

Perfekt anpassning ger VSWR 1:1 och oändlig returförlust. Vid total reflektion är VSWR oändligt och returförlusten noll. Använd 0 % eller 100 % reflekterad effekt för att kontrollera gränserna. Jämför mätningar vid samma frekvens och referensplan. En förlustbringande matarledning kan dölja dålig antennanpassning. Vid [justering av en dipol](/sv/tools/dipole-antenna-length-calculator/) bevisar låg VSWR ensam inte resonans och visar inte tecknet för [reaktansen](/sv/tools/reactance-calculator/).
