## Ein Milchglaspanel mit CSS erstellen

Wähle einen hellen oder dunklen Farbton und passe Unschärfe und Deckkraft über dem Beispielbild oder einem Foto von deinem Gerät an. Probiere für eine Karte über einem detailreichen Foto 16 px Unschärfe und 60 % Farbtondeckkraft. Eine höhere Deckkraft verdeckt mehr vom Hintergrund. Bei 100 % ist das Panel einfarbig; die Unschärfe hat dann keine sichtbare Wirkung.

Kopiere das CSS in dein Stylesheet und ergänze `class="glass-panel"` an einer Karte oder Navigationsleiste. Lege Innenabstand und Layout in deinen eigenen Stilen fest. Platziere ein Foto oder einen [CSS-Farbverlauf](/de/tools/css-gradient-generator/) hinter dem Panel. Das Vorschaubild bleibt in deinem Browser und ist nicht im kopierten CSS enthalten.

## Warum ist der Text scharf, aber der Hintergrund unscharf?

Die Eigenschaft `backdrop-filter` verändert die Pixel hinter dem Panel. Ein halbtransparenter Hintergrund lässt sie durchscheinen; Text und Symbole des Panels bleiben scharf. `opacity` auf dem gesamten Element würde auch dessen Inhalt verblassen lassen. Um das Bild selbst unscharf zu machen, nutze den [CSS-Filtergenerator](/de/tools/css-filter-generator/).

Eine einfarbige Fläche enthält keine Details, die unscharf werden können. Fehlt der Effekt, prüfe, ob das Panel den Hintergrund überlappt und ob ein Elternelement mit eigener Deckkraft oder eigenem Filter den Hintergrundbereich begrenzt. Unschärfe ist ein visueller Effekt und verbirgt vertrauliche Inhalte nicht zuverlässig.

## Alternative und Textkontrast prüfen

Die Regel beginnt mit einem einfarbigen Hintergrund. Browser mit Unterstützung für Hintergrundfilter zeigen den Glaseffekt, sofern keine unterstützte Einstellung für reduzierte Transparenz ein einfarbiges Panel verlangt. Schalte die einfarbige Vorschau ein, um beide Versionen ohne Codeänderung zu vergleichen.

Prüfe die Lesbarkeit über den hellsten und dunkelsten Bereichen, besonders wenn sich das Panel beim Scrollen bewegt. Für normalen Text sollte das Kontrastverhältnis mindestens 4,5 zu 1 betragen. Ermittle die dargestellte Hintergrundfarbe hinter dem Text und prüfe sie mit dem [Farbkontrastprüfer](/de/tools/color-contrast-checker/).
