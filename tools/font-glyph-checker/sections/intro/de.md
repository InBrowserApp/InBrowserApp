## Eine Schrift mit dem vorgesehenen Text prüfen

Finde fehlende chinesische Schriftzeichen, japanische Kana, Akzente und Symbole, bevor du einen Andruck freigibst oder eine Webschrift veröffentlichst. Öffne eine TTF-, OTF-, WOFF- oder WOFF2-Datei und füge den endgültigen Text ein. Die Schriftdatei und der Text werden in deinem Browser gelesen.

## Fehlende Zeichen finden und kopieren

Öffne über **Schriftdatei auswählen** genau die Schriftdatei, die ausgeliefert wird, etwa die auf eine Zeichenauswahl reduzierte WOFF2-Datei deiner Website. Füge deinen Text in **Text zur Prüfung** ein oder teste mit **Beispieltext einfügen** eine Mischung aus verschiedenen Schriftsystemen und Symbolen.

Das Ergebnis listet jedes fehlende Zeichen einmal auf. Dazu siehst du seinen Unicode-Codepunkt und die Anzahl der Vorkommen. Wähle **Fehlende Zeichen kopieren**, um die Liste mit einer weiteren Schrift zu prüfen oder für die Gestaltung weiterzugeben. Wenn zum Beispiel `漢` zweimal vorkommt und die Schrift keine Zuordnung dafür enthält, zeigt das Ergebnis `U+6F22` und zwei Vorkommen an.

## Zeichenabdeckung und Ersatzschriften einordnen

Die Prüfung sucht die Unicode-Codepunkte in der Zeichentabelle der ausgewählten Schrift. Leerzeichen, Steuerzeichen und standardmäßig ignorierbare Zeichen wie Variationsselektoren werden übersprungen. Ein kombinierender Akzent wird als eigener Codepunkt geprüft, wenn er separat im Text vorkommt.

Ein Browser oder Editor kann ein fehlendes Zeichen mit einer Ersatzschrift darstellen. Der Bericht macht solche Lücken sichtbar. Prüfe anschließend einen Abzug im tatsächlichen Layout, um Ligaturen, Emoji-Sequenzen, Varianten und weitere Effekte der Glyphenformung zu beurteilen.
