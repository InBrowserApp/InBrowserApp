## Sammenlign tillatelsene i to APK-filer

Velg den eldre byggversjonen under **Eldre APK** og den nyere under **Nyere APK**. Verktøyet leser AndroidManifest.xml i begge APK-ene og viser pakkenavn og versjoner. Se gjennom tillatelser som er lagt til og fjernet, endringer i eksisterende deklarasjoner og antallet uendrede. Bruk **Bytt om APK-ene** for å snu sammenligningen og **Kopier forskjeller** for å lagre et tekstsammendrag.

## Les endringer i Androids tillatelsesdeklarasjoner

Rapporten sammenligner tillatelser som bes med `<uses-permission>` og API-spesifikke varianter. En tillatelse som `android.permission.CAMERA` vises som lagt til når bare den nyere APK-en ber om den. En tillatelse kan beholde navnet, men endre deklarasjonen, for eksempel ved å endre grensen `maxSdkVersion` eller sette `usesPermissionFlags` til `neverForLocation`. Den SDK-spesifikke deklarasjonen `<uses-permission-sdk-23>` gjelder fra Android API-nivå 23.

## Bruk sammenligningen til å vurdere en Android-oppdatering

Bruk APK-er fra samme app for å vurdere en versjonsoppdatering. Pakkenavnene og versjonene hjelper deg å bekrefte valget. Rapporten viser hva APK-manifestene deklarerer. Android avgjør hvilke tillatelser som faktisk gis ut fra enhetens versjon, systempolicy og brukerens valg. Filene leses i nettleseren uten å installere appene.
