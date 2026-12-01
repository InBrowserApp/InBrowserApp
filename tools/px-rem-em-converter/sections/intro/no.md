## Regn om mellom px, rem og em

Endre ett av de tre feltene for å regne om verdien til de to andre enhetene. Bruk skriftstørrelsene som gjelder i stilarket ditt. Verdien du sist endret, forblir den samme når du endrer en referansestørrelse. Bruk kopieringsknappen ved et resultat for å få en CSS-lengde som `1.5rem`.

## Bruk skriftstørrelsen for rotelementet til rem

I de fleste CSS-deklarasjoner beregnes `rem` ut fra skriftstørrelsen for rotelementet, vanligvis `html`. Hvis skriftstørrelsen for rotelementet er `16px`, tilsvarer `1rem` nøyaktig `16px`, og `24px` tilsvarer `1.5rem`. Skriv inn sidens beregnede skriftstørrelse for rotelementet i feltet.

## Velg riktig skriftstørrelse for em

Når du angir `font-size` i `em`, bruker du den arvede skriftstørrelsen som referanse. For egenskaper som `padding` eller `margin` bruker du elementets egen beregnede skriftstørrelse. Med `20px` som referanse tilsvarer `1.2em` nøyaktig `24px`. Referansestørrelsene for em og rem kan være forskjellige i samme oppsett.

## Sjekk formelen for omregning

Regn om fra piksler ved å dele på den aktuelle referansestørrelsen. Regn tilbake til piksler ved å gange med samme størrelse. For eksempel tilsvarer `24px` en verdi på `1.5rem` med `16px` for rotelementet, eller `1.2em` med `20px` som referanse for em. Her betyr `px` en CSS-piksel. Du kan bruke desimaltall og tall med fortegn der CSS-egenskapen tillater det.
