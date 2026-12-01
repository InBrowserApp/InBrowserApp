## Kontrollera uppspelning och inspelning i webbläsaren

Öppna **Video** eller **Ljud** för att jämföra vanliga medieformat. Varje rad visar exakt vilken MIME-typ testet använder. **Spela upp** frågar webbläsarens HTML-mediespelare om kombinationen kan spelas upp. **Spela in** frågar webbläsarens MediaRecorder om samma kombination stöds som utdataformat. Testet kontrollerar webbläsaren på den här enheten utan att läsa in en video, öppna en fil eller begära åtkomst till kamera eller mikrofon.

En webbläsare kan till exempel spela upp MP3-ljud och spela in till WebM med Opus. När du väljer format för en inspelningsfunktion på webben kan du jämföra kolumnen **Spela in** i de webbläsare du behöver stödja. Börja med **Spela upp** om du felsöker en fil som inte går att öppna.

## Kontrollera en viss behållare och kodek

En behållare som MP4 eller WebM kan innehålla olika video- och ljudspår. Parametern `codecs` är valfri och beskriver spåren mer exakt än filändelsen. För att kontrollera WebM med VP9-video och Opus-ljud anger du `video/webm; codecs="vp9,opus"` under **Kontrollera en MIME-typ** och väljer **Kontrollera**. Se spåren i en befintlig fil med [Visare för medieinformation](../media-info-viewer/).

## Tolka resultaten

- **Troligt stöd** innebär att webbläsaren förväntar sig att kunna spela upp den angivna typen. **Osäkert** innebär att mer information behövs, ofta om spåren eller kodekprofilen.
- **Stöds** i kolumnen **Spela in** betyder att MediaRecorder rapporterar att den kan skapa det angivna formatet. **Ej tillgängligt** betyder att webbläsaren saknar funktionen som kontrollerar inspelningsstöd.
- **Stöds inte** betyder att webbläsaren rapporterar att den begärda MIME-typen saknar stöd i den kolumnen. Kontrollera stavningen och kodeklistan när du anger en egen typ.

Webbläsarens besked gäller den typ som visas. Inspelningskontrollen kan känna igen en kodek utan att kontrollera alla detaljer i dess profil eller nivå. Den exakta kodekprofilen, upplösningen, bitdjupet, operativsystemet och tillgänglig maskinvara kan påverka en verklig fil eller inspelning. Om en fil med en typ som stöds ändå inte fungerar, granska dess spår och prova uppspelning i webbläsaren och på enheten du vill använda.
