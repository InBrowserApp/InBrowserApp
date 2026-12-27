## So entfernst du Emojis aus Text

Füge eine Chatnachricht, eine Bildunterschrift oder einen Produkttitel ein. Der bereinigte Text wird während der Eingabe aktualisiert. Kopiere ihn in dein Dokument oder Formular. Der Text bleibt in deinem Browser.

Standardmäßig wird aus `Kaffee☕pause` der Text `Kaffeepause`. Aktiviere die Wortabstände, um `Kaffee pause` zu erhalten. Die Option fügt ein Leerzeichen ein, wenn eine Folge von Emojis Buchstaben oder Zahlen trennt. Vorhandene Leerzeichen, Tabulatoren und Zeilenumbrüche bleiben erhalten. Stehen beispielsweise zwei Leerzeichen um ein Emoji, bleiben beide nach dem Entfernen erhalten.

## Warum manche Emojis aus mehreren Zeichen bestehen

Eine Flagge wie 🇯🇵 besteht aus zwei Regionalindikatoren. Bei 👩🏽‍💻 verbinden ein Hauttonmodifikator und ein Zero-Width Joiner eine Person und einen Laptop zu einem Symbol. Das Werkzeug entfernt solche Sequenzen zusammen. Es entfernt auch Tastenkappen-Emojis wie 1️⃣ und behält gewöhnliche Ziffern, # und * bei.

## Was bleibt im Text erhalten?

Manche Zeichen können als Text oder Emoji erscheinen. Einfache © und ♥ bleiben erhalten. Ihre Emoji-Formen ©️ und ♥️ enthalten einen unsichtbaren Darstellungsselektor und werden entfernt. Ein Text-Smiley wie `:-)` bleibt unverändert. Ob neu erschienene Emojis erkannt werden, hängt von der Unicode-Version deines Browsers ab.

Um unsichtbare Formatierungszeichen zu prüfen, verwende den [Unicode-Prüfer für unsichtbare Zeichen](../unicode-invisible-character-checker/). Mit [Textvergleich](../text-diff/) kannst du Original und bereinigten Text Zeile für Zeile vergleichen.
