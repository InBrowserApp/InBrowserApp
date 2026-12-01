## SVG-Symbole in einem Sprite zusammenfassen

Wähle mindestens zwei SVG-Dateien aus oder probiere das Beispiel aus. Der Generator legt für jedes Symbol ein `<symbol>`-Element an und leitet aus dem Dateinamen eine eindeutige Symbol-ID ab. Dabei bleiben viewBox und Seitenverhältnis erhalten. Die internen Verweise werden umbenannt, damit Farbverläufe, Masken und Beschneidungspfade dem jeweiligen Symbol zugeordnet bleiben. Prüfe die Vorschauen und entferne Symbole, die du nicht einfügen möchtest.

## Sprite herunterladen und Symbole in HTML wiederverwenden

Lade `sprite.svg` herunter und lege die Datei auf derselben Website wie dein HTML ab. Mit der Kopierschaltfläche beim gewünschten Symbol erhältst du ein `<svg>`-Element mit einem `<use>`-Verweis wie `sprite.svg#home`. Passe den Dateipfad sowie die Breite und Höhe an deine Seite an. Der kopierte Code kennzeichnet das Symbol als dekorativ. Vermittelt das Symbol eine eigene Bedeutung, gib dem äußeren SVG eine Textbeschriftung und entferne `aria-hidden`.

## SVG-Dateien für eine wiederverwendbare Symbolsammlung vorbereiten

Verwende eigenständige SVG-Dateien mit einem `viewBox` oder mit expliziten Abmessungen. Statische CSS-Regeln lassen sich direkt auf die Elemente übertragen, für die sie gelten. Wenn Stile von Medienabfragen oder Interaktionen abhängen, wandle sie vor dem Hinzufügen in statische SVG-Attribute oder Inline-Stile um. Skripte, Editor-Metadaten und eingebettetes HTML werden ausgelassen. Die Dateien werden in deinem Browser verarbeitet.
