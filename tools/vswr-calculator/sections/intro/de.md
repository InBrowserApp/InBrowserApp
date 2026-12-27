## Wie viel Leistung reflektiert ein VSWR von 2:1?

Wähle VSWR und gib 2 ein. Etwa 11,11 % der einfallenden Leistung werden reflektiert. Von 100 W am Antennenanschluss kehren etwa 11,11 W zurück und 88,89 W werden aufgenommen. Die Fehlanpassungsdämpfung beträgt etwa 0,512 dB. Ein Teil der aufgenommenen Leistung kann zu Wärme werden, daher zeigt dieser Wert allein nicht die abgestrahlte Leistung.

## Rückflussdämpfung und S11 haben entgegengesetzte Vorzeichen

Ein Netzwerkanalysator zeigt S11 als logarithmischen Betrag mit −20 dB, wo ein Datenblatt 20 dB Rückflussdämpfung angeben kann. Wähle deinen Messwert und behalte sein Vorzeichen. Beide ergeben einen Reflexionsfaktorbetrag von 0,1, etwa 1,22:1 VSWR und nur 1 % reflektierte Leistung. Höhere Rückflussdämpfung bedeutet weniger Reflexion.

## HF-Messwerte umrechnen

Für einen passiven Port mit reeller Referenzimpedanz sei `r = |Γ|` die reflektierte Spannungsamplitude geteilt durch die einfallende Amplitude. Der reflektierte Leistungsanteil ist `r²`. Das Spannungs-Stehwellenverhältnis ist `(1 + r) / (1 − r)`. Rückflussdämpfung ist `−20 log₁₀(r)` dB und Fehlanpassungsdämpfung `−10 log₁₀(1 − r²)` dB.

Perfekte Anpassung ergibt 1:1 VSWR und unendliche Rückflussdämpfung. Bei Totalreflexion ist VSWR unendlich und Rückflussdämpfung null. Prüfe diese Grenzen mit 0 % oder 100 % reflektierter Leistung. Vergleiche Messungen bei gleicher Frequenz und Referenzebene. Eine verlustbehaftete Speiseleitung kann schlechte Antennenanpassung verdecken. Beim [Abstimmen eines Dipols](/de/tools/dipole-antenna-length-calculator/) beweist ein niedriges VSWR allein weder Resonanz noch das Vorzeichen der [Reaktanz](/de/tools/reactance-calculator/).
