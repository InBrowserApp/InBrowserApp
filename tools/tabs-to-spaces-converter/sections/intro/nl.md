## Tabs omzetten in spaties

Plak je code en kies dezelfde tabbreedte als in je editor. **Alleen inspringing** wijzigt per regel de spaties en tabs vóór het eerste andere teken. Tabs binnen commentaar, tekst en gegevensvelden blijven staan. Schakel de optie uit om ook tabs tussen kolommen in een tekstrapport te vervangen.

Met een lettertype met vaste tekenbreedte kunnen beide teksten er hetzelfde uitzien. Bekijk de teller onder het resultaat. Kopieer de tekst of download een UTF-8-bestand. De browser zet regeleinden om in LF.

## Waarom een tab soms minder dan vier spaties wordt

Bij breedte 4 staan de tabstops op kolom 4, 8, 12 enzovoort, geteld vanaf nul. Een tab springt naar de volgende stop. `→` staat voor één tab en `·` voor één spatie.

- `→item` wordt `····item`.
- Ook `··→item` wordt `····item` omdat twee kolommen al bezet zijn.
- Zonder beperking tot inspringing wordt `name→42` omgezet in `name····42`. De tab springt van kolom 4 naar 8.

## Spaties terugzetten naar tabs

Kies **Spaties naar tabs** om reeksen gewone spaties in te korten. Bij breedte 4 worden zes spaties vooraan één tab en twee spaties. Losse spaties tussen woorden blijven staan. Opnieuw uitvouwen herstelt de kolomposities, maar de combinatie van tekens kan veranderen.

Elk Unicode-codepunt telt als één kolom. Een terminal kan brede tekens, emoji en combinatietekens anders weergeven. De invoer geldt als platte tekst. Controleer tekenreeksliteralen, tabgescheiden bestanden en Makefile-recepten voor het opslaan, want tabs kunnen daar betekenis hebben.

[Spoor onzichtbare tekens op](../unicode-invisible-character-checker/) of [verwijder extra spaties](../remove-extra-spaces/) in lopende tekst.
