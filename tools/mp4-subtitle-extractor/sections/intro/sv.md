## Extrahera undertexter från en MP4-fil

Välj en lokal MP4-, M4V- eller MOV-fil. Det första undertextspår som stöds öppnas automatiskt. Om videon har flera spår använder du spårmenyn för att byta språk. Ett spårnummer hjälper dig att skilja undertexter med samma språk eller utan språketikett åt.

Kontrollera text och tidskoder i förhandsvisningen. Välj **SRT** för de flesta videospelare och redigerare eller **WebVTT** för en HTML-videospelare. Kopiera texten eller ladda ned en UTF-8-fil. Samma spår förblir valt när du byter utdataformat. Videon stannar oförändrad på din enhet.

## Varför finns inga undertextspår?

Verktyget läser valbara MPEG-4 Timed Text-undertexter (tx3g / UTF-8, även kallat mov_text). Prova att stänga av undertexterna i spelaren. Om texten är kvar kan den vara inbränd i bilden. En spelare kan också läsa in undertexter från en separat fil eller en strömningstjänst. De undertexterna finns utanför MP4-filen.

Bildbaserade undertexter, skyddade spår och andra format som inte stöds kan inte extraheras här. För att skapa nya undertexter från tal, prova [undertextgeneratorn för video](../video-subtitle-generator/). För Matroska-video använder du [MKV-spårextraheraren](../mkv-track-extractor/).

## Återanvänd de extraherade undertexterna

Behåll undertextfilen bredvid videon och ge båda samma basnamn för spelare som laddar separata undertextfiler automatiskt. Kombinera till exempel `lesson.mp4` med `lesson.srt`. Typsnitt, färger och placering på skärmen kan ändras vid konvertering.

Använd [undertextkonverteraren](../subtitle-converter/) för ett rent texttranskript eller ett annat undertextformat. För att göra undertexterna permanent synliga kan du [bränna in dem i videon](../burn-subtitles-into-video/).
