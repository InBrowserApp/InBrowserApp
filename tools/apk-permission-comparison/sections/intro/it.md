## Confrontare i permessi di due file APK

Scegli la build precedente in **APK precedente** e quella successiva in **APK successivo**. Lo strumento legge AndroidManifest.xml in entrambi gli APK e mostra nomi dei pacchetti e versioni. Esamina i permessi aggiunti e rimossi, le modifiche alle dichiarazioni e il numero di quelli invariati. Usa **Inverti APK** per invertire il confronto e **Copia differenze** per salvare un riepilogo testuale.

## Interpretare le modifiche alle dichiarazioni dei permessi Android

Il rapporto confronta i permessi richiesti con `<uses-permission>` e le varianti specifiche per API. Un permesso come `android.permission.CAMERA` appare tra quelli aggiunti se richiesto solo dall’APK successivo. Un permesso può mantenere il nome ma cambiare dichiarazione, ad esempio modificando il limite `maxSdkVersion` o impostando `usesPermissionFlags` su `neverForLocation`. La dichiarazione specifica `<uses-permission-sdk-23>` si applica dal livello API Android 23.

## Usare il confronto per esaminare un aggiornamento Android

Usa APK della stessa app per esaminare un aggiornamento di versione. Nomi dei pacchetti e versioni aiutano a confermare la selezione. Il rapporto mostra ciò che dichiarano i manifest degli APK. Android determina i permessi effettivamente concessi in base alla versione del dispositivo, alle norme di sistema e alle scelte dell’utente. I file vengono letti nel browser senza installare le app.
