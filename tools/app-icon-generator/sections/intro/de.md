## Erstelle App-Icons aus einem Bild

Öffne ein statisches PNG-, JPG- oder WebP-Bild. Ein quadratisches Ausgangsbild mit etwa 1024 × 1024 Pixeln liefert mehr Details für das iOS-Icon. Bei einem PNG mit transparenten Flächen um das Motiv lässt sich der Hintergrund leichter gestalten. Wähle eine Hintergrundfarbe und passe die Motivgröße an, während du die iOS- und Android-Vorschauen vergleichst. Das Tool zentriert das gesamte Bild und erhält seine Proportionen. Die abgerundeten Formen zeigen ungefähr, wie die Plattformen Icons maskieren.

## Füge das iOS-Icon zu Xcode hinzu

Die ZIP-Datei enthält den Ordner `ios/AppIcon.appiconset` mit einem deckenden PNG mit 1024 × 1024 Pixeln und der Datei `Contents.json`. Kopiere den Ordner in `Assets.xcassets` deines Xcode-Targets und wähle AppIcon als App-Icon-Set aus. Xcode erzeugt die Gerätegrößen aus diesem einen Bild. Der Download liefert das Standard-Icon für einen Asset-Katalog. Erstelle ein mehrschichtiges Icon mit Liquid Glass separat in Icon Composer. [Apple-Anleitung für App-Icons in Xcode](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Füge die Launcher-Icons zu Android Studio hinzu

Entferne in den entsprechenden Ordnern vorhandene Launcher-Icons mit demselben Basisnamen auch bei einer anderen Dateiendung wie WebP. Kopiere den Inhalt von `android/res` in den Ordner `src/main/res` deines App-Moduls. Die ZIP-Datei enthält fünf Pixeldichten, quadratische und runde Launcher-Icons für ältere Geräte sowie getrennte Vorder- und Hintergrundressourcen für adaptive Icons ab Android 8. Das Tool passt das Motiv in den zentralen sicheren Bereich ein, damit es unter verschiedenen Launcher-Masken sichtbar bleibt. Bei einem transparenten Ausgangsbild scheint der gewählte Hintergrund durch die transparenten Stellen im adaptiven Vordergrund. Verwende im App-Manifest `@mipmap/ic_launcher` und, wenn dein Projekt ein rundes Icon vorsieht, `@mipmap/ic_launcher_round`. [Android-Anleitung für adaptive Icons](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Lade das Icon für den Google-Play-Eintrag hoch

Verwende `google-play/icon-512.png` für deinen Store-Eintrag in der Play Console. Das PNG mit 512 × 512 Pixeln hat den gewählten Hintergrund und behält seine eckige Form. Google Play rundet die Ecken selbst ab. Das Tool erstellt und lädt die ZIP-Datei direkt im Browser herunter. [Spezifikationen für Google-Play-Icons](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
