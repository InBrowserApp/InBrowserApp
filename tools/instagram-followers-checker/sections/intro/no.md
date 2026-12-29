## Slik ser du hvem som ikke følger deg tilbake på Instagram

Åpne **Kontosenter** i Instagram. Under **Informasjonen din og tillatelser** velger du **Eksporter informasjonen din**, oppretter en eksport for Instagram-profilen din og velger å eksportere til enheten. Velg **Følgere og følger**, tidsrommet **Hele tiden** og formatet **JSON**. Et kortere tidsrom kan utelate eldre forbindelser. Menynavn kan variere.

Når nedlastingen er klar, åpner du ZIP-filen her. Du kan også pakke den ut og velge `following.json` sammen med `followers_1.json` og alle ekstra deler som `followers_2.json`. Se i `connections/followers_and_following`. Bruk filer fra én konto og én eksport. En manglende siste del kan ikke oppdages automatisk.

## Hva betyr de tre gruppene?

Hvis du følger **alex** og **sam**, mens **sam** og **lee** følger deg, følger alex deg ikke tilbake, du følger ikke lee tilbake, og du og sam følger hverandre. Sammenligningen skiller ikke mellom store og små bokstaver og teller duplikater én gang. Søk i en gruppe og kopier treffene, ett navn per linje.

## Kan jeg se hvem som har sluttet å følge meg?

Én eksport viser ett tidspunkt. Noen som mangler blant følgerne dine, har kanskje aldri fulgt deg. For å sjekke endringer kan du sammenligne to daterte lister med [listesammenligneren](../list-comparer/). Et endret brukernavn eller en deaktivert konto kan også forklare en forskjell.

Sammenligningen kjører i nettleseren og leser bare relevante JSON-filer i ZIP-filen. Den logger ikke inn på Instagram, kontakter ikke profiler og endrer ikke hvem du følger. Behandle nedlastede arkiver og kopierte lister som private.
