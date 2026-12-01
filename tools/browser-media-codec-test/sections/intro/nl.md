## Afspelen en opnemen in deze browser controleren

Open **Video** of **Audio** om veelgebruikte mediaformaten te vergelijken. Elke rij toont het exacte MIME-type voor de controles. Onder **Afspelen** krijgt de HTML-mediaspeler van de browser de vraag of die combinatie kan worden afgespeeld. Onder **Opnemen** controleert de MediaRecorder van de browser of dezelfde combinatie als uitvoerformaat beschikbaar is. De test controleert je browser op dit apparaat zonder video te laden, bestanden te openen of toegang tot je camera of microfoon te vragen.

Een browser kan bijvoorbeeld MP3-audio afspelen en opnemen in WebM met Opus. Kies je een formaat voor een opnamefunctie op het web, vergelijk dan de kolom **Opnemen** in de browsers die je wilt ondersteunen. Begin met **Afspelen** als je wilt weten waarom een bestand niet opent.

## Een specifieke container en codec controleren

Een container zoals MP4 of WebM kan verschillende video- en audiosporen bevatten. De optionele parameter `codecs` beschrijft die sporen nauwkeuriger dan de bestandsextensie. Wil je WebM met VP9-video en Opus-audio controleren, vul dan `video/webm; codecs="vp9,opus"` in onder **Een MIME-type controleren** en kies **Controleren**. Bekijk de sporen van een bestaand bestand in de [Media-informatieviewer](../media-info-viewer/).

## De resultaten interpreteren

- **Waarschijnlijk** betekent dat de browser verwacht het opgegeven type te kunnen afspelen. **Onzeker** betekent dat er meer informatie nodig is, vaak over de sporen of het codecprofiel.
- **Ondersteund** in de kolom **Opnemen** betekent dat MediaRecorder het opgegeven formaat kan produceren. **Niet beschikbaar** betekent dat de browser geen opnamecontrole aanbiedt.
- **Geen ondersteuning** betekent dat de browser in die kolom geen ondersteuning meldt voor het gevraagde MIME-type. Controleer de spelling en de lijst met codecs als je een eigen type invoert.

De browsermelding geldt voor het getoonde type. De opnamecontrole kan een codec herkennen zonder alle details van het profiel of niveau te controleren. Het exacte codecprofiel, de resolutie, de bitdiepte, het besturingssysteem en de beschikbare hardware kunnen invloed hebben op een echt bestand of een opname. Werkt een bestand met een ondersteund type niet, bekijk dan de sporen en probeer het af te spelen in de doelbrowser en op het doelapparaat.
