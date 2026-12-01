## Machtigingen in twee APK-bestanden vergelijken

Kies de eerdere build bij **Oudere APK** en de latere bij **Nieuwere APK**. De tool leest AndroidManifest.xml in beide APK’s en toont hun pakketnamen en versies. Bekijk toegevoegde en verwijderde machtigingen, wijzigingen in bestaande declaraties en het aantal ongewijzigde machtigingen. Gebruik **APK’s omwisselen** om de vergelijking om te draaien en **Verschillen kopiëren** om een tekstoverzicht te bewaren.

## Wijzigingen in Android-machtigingsdeclaraties lezen

Het rapport vergelijkt machtigingen die met `<uses-permission>` en API-specifieke varianten worden aangevraagd. Een machtiging zoals `android.permission.CAMERA` verschijnt als toegevoegd als alleen de nieuwere APK deze aanvraagt. Een machtiging kan dezelfde naam houden maar een andere declaratie krijgen, bijvoorbeeld door de limiet `maxSdkVersion` te wijzigen of `usesPermissionFlags` op `neverForLocation` te zetten. De SDK-specifieke declaratie `<uses-permission-sdk-23>` geldt vanaf Android API-niveau 23.

## Een Android-update beoordelen met de vergelijking

Gebruik APK’s van dezelfde app om een versie-update te beoordelen. De pakketnamen en versies helpen je selectie te bevestigen. Het rapport toont wat de APK-manifesten declareren. Android bepaalt de daadwerkelijk verleende machtigingen op basis van apparaatversie, systeembeleid en keuzes van de gebruiker. De bestanden worden in je browser gelezen zonder apps te installeren.
