## Legg til datostempel på bilder

Velg ett eller flere stillbilder i JPEG, PNG eller WebP. Forhåndsvisningen bruker hvert bildes opprinnelige opptaksdato når den finnes. Velg hjørne, tekststørrelse og farge, og bestem om klokkeslett skal vises. Bytt mellom bildene og sjekk at ansikter og viktige detaljer er synlige.

Last ned valgt bilde eller hele samlingen som ZIP. På en tur over tre dager kan du for eksempel beholde kameraets dato for hvert bilde og bruke samme stil på alle. For skanninger fra én hendelse kan du angi én dato for hele samlingen.

## Hvor kommer datoen fra?

Verktøyet leser EXIF-feltet `DateTimeOriginal`. Kameraverdien `2024:06:15 18:30:12` kan vises som **2024-06-15 18:30**. Tiden beholdes fra kameraets klokke selv om nettleseren er i en annen tidssone. Hvis kameraklokken var feil, endre dato eller klokkeslett før eksport.

Meldingsapper og skjermbilder mangler ofte opptaksdato. Filens endringsdato kan bare være dagen den ble kopiert, så manglende datoer er tomme. Bruk [EXIF-visningen](/no/tools/exif-viewer/) for å undersøke opprinnelige metadata.

## Hva endres i den nedlastede kopien?

Stempelet blir en del av bildepikslene. Originalen er uendret. Kopien beholder viste mål og orientering. JPEG-bilder kodes på nytt som JPEG, noe som kan redusere kvaliteten litt. PNG- og WebP-inndata gir PNG-kopier med bevart gjennomsiktighet. Opprinnelige metadata kopieres ikke. For navn, opphavsrettstekst eller logo, bruk [vannmerkeverktøyet](/no/tools/image-watermark/).
