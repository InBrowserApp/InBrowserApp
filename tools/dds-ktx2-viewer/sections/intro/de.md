## Eine DDS- oder KTX2-Textur öffnen

Wähle **Textur öffnen** oder ziehe eine `.dds`- oder `.ktx2`-Datei auf den Betrachter. Die Werkzeugleiste zeigt die ursprünglichen Abmessungen in Pixeln und die Texturkodierung an. Wähle **Beispiel ausprobieren**, um eine Textur mit transparenten und halbtransparenten Bereichen zu sehen. Deine Datei wird lokal in deinem Browser verarbeitet.

## Farbe und Transparenz prüfen

**Farbe** zeigt das Ausgangsbild mit transparenten Bereichen vor einem Schachbrettmuster. So lassen sich ein Hintergrund oder unerwartete Ränder bei einem Spiel-Sprite oder 3D-Asset leicht erkennen. Wähle **Alpha**, um die Deckkraftwerte separat anzuzeigen. Schwarz steht für vollständig transparente Pixel, Weiß für vollständig deckende Pixel und Grau für teilweise Deckkraft. Eine Textur ohne Transparenz erscheint in dieser Ansicht weiß.

## Welche DDS- und KTX2-Formate kann ich anzeigen?

Der Betrachter unterstützt standardmäßige 2D-DDS-Texturen mit DXT1- (BC1), DXT3- (BC2) oder DXT5-Kodierung (BC3) sowie unkomprimiertes BGRA8. Bei KTX2 werden Basis Universal ETC1S, Basis Universal UASTC und RGBA8 unterstützt. DDS (DirectDraw Surface) wird häufig in Spielen verwendet. KTX2 (Khronos Texture 2) wird für Grafik-Assets verwendet, darunter Texturen, die mit glTF-Modellen bereitgestellt werden.

Die Vorschau zeigt die Bildebene in voller Auflösung. Cubemaps, Textur-Arrays, Volumentexturen und andere Kodierungen wie BC7-DDS und HDR-KTX2 werden nicht unterstützt. Für die Anzeige ist WebGL 2 erforderlich. Komprimierte DDS-Texturen erfordern außerdem Browser-Unterstützung für S3TC-Texturkompression.
