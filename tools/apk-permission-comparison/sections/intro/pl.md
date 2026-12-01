## Porównaj uprawnienia w dwóch plikach APK

Wybierz wcześniejszą kompilację w polu **Starszy APK**, a późniejszą w polu **Nowszy APK**. Narzędzie odczytuje AndroidManifest.xml w obu plikach APK i pokazuje nazwy pakietów oraz wersje. Sprawdź dodane i usunięte uprawnienia, zmiany istniejących deklaracji oraz liczbę niezmienionych. Użyj **Zamień APK**, aby odwrócić porównanie, i **Kopiuj różnice**, aby zapisać podsumowanie tekstowe.

## Odczytywanie zmian deklaracji uprawnień Androida

Raport porównuje uprawnienia żądane przez `<uses-permission>` i warianty właściwe dla API. Uprawnienie takie jak `android.permission.CAMERA` pojawia się jako dodane, gdy żąda go tylko nowszy APK. Nazwa uprawnienia może pozostać taka sama mimo zmiany deklaracji, na przykład limitu `maxSdkVersion` lub ustawienia `usesPermissionFlags` na `neverForLocation`. Deklaracja `<uses-permission-sdk-23>` obowiązuje od poziomu API 23 Androida.

## Wykorzystaj porównanie do oceny aktualizacji Androida

Użyj plików APK tej samej aplikacji, aby sprawdzić aktualizację wersji. Nazwy pakietów i wersje pomagają potwierdzić wybór. Raport pokazuje deklaracje manifestów APK. Android ustala faktycznie przyznane uprawnienia na podstawie wersji urządzenia, zasad systemu i decyzji użytkownika. Pliki są odczytywane w przeglądarce bez instalowania aplikacji.
