## Slik validerer du en PDF/A-fil

Velg en PDF eller slipp den her for å starte kontrollen. **Automatisk** bruker PDF/A-profilen som er deklarert i filen, eller **PDF/A-2b** hvis ingen profil blir funnet. Hvis arkivet, saksbehandlingssystemet eller innsendingsportalen krever en bestemt profil, velger du den under **Valideringsprofil**. Verktøyet kontrollerer originaldokumentet lokalt med veraPDF.

## Hva kontrollerer en PDF/A-validering?

PDF/A er en familie av standarder under ISO 19005 for langtidsbevaring av PDF-dokumenter. Reglene varierer med profilen og omfatter blant annet innebygde skrifttyper, fargestyring, metadata, kryptering og hvilke vedlegg som er tillatt. Resultatet viser hvilken profil filen deklarerer, og hvilken profil den ble validert mot. En PDF/A-angivelse i filen er et utsagn om hvilken profil den oppfyller. Kontrollen undersøker om filen følger reglene for profilen.

## Les resultatet og last ned en rapport

Når resultatet viser at filen oppfyller profilen, har den bestått de kontrollene veraPDF kunne utføre for profilen. Se på de oppgitte avsnittene i ISO-standarden hvis en kontroll mislykkes. Utvid en regel for å se eksempler på mislykkede kontroller og hvor problemene ble funnet. En regel kan være brutt flere steder, for eksempel på flere sider eller for flere skrifttyper. Åpne meldingene fra PDF-tolkeren for å se problemer som oppsto under lesingen. Last ned JSON-rapporten for å ta vare på profilen, antall feil og tilgjengelige diagnoseopplysninger sammen med dokumentasjonen din.

## Hvilke PDF/A-profiler kan jeg validere?

Du kan kontrollere **PDF/A-1a og 1b**, **PDF/A-2a, 2b og 2u**, **PDF/A-3a, 3b og 3u** og **PDF/A-4, 4e og 4f**. Bruk akkurat den profilen mottakeren godtar. Hvis du lager en ny arkivkopi med PDF/A-konverteren, validerer du kopien før du sender den inn.
