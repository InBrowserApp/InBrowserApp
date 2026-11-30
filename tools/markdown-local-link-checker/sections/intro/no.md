## Slik sjekker du Markdown-lenker i en mappe

Velg prosjekt- eller dokumentasjonsmappen som inneholder Markdown-filene og filene de lenker til. Verktøyet sjekker lenker og bilder i Markdown, inkludert referanselenker og lenker til overskrifter i samme fil. Åpne kildefilen som er oppgitt ved hvert problem, for å finne og rette lenken. Verktøyet leser de valgte filene i nettleseren.

## Slik fungerer relative stier og overskriftslenker

En lenke som `../images/logo.png` tolkes relativt til Markdown-filen der lenken står. En sti som begynner med /, tolkes ut fra den valgte mappen etter GitHubs regler for lenker i et kodelager. Når lenkemålet er en Markdown-fil, sjekker verktøyet overskriftsankre i GitHub-stil, også endelsene som legges til ved gjentatte overskrifter. Eksterne nettadresser hoppes over. For andre filtyper sjekker verktøyet om målfilen finnes.

## Slik retter du ødelagte Markdown-lenker

Sjekk stavemåten og bruken av store og små bokstaver i fil- og mappenavn. Bruk `%20` for mellomrom i lenkemålet. Hvis en overskrift mangler, sammenlign delen etter `#` med overskriften i Markdown-filen lenken peker til. Hvis en lenke peker utenfor den valgte mappen, velger du prosjektets rotmappe som inneholder målet og sjekker på nytt.
