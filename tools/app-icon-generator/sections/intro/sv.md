## Förbered appikoner från en enda bild

Öppna en PNG-, JPG- eller WebP-bild utan animering. En kvadratisk bild på cirka 1024 × 1024 pixlar ger iOS-ikonen mer detalj. En PNG-fil med genomskinliga ytor runt motivet ger dig mer kontroll över bakgrunden. Välj en bakgrundsfärg och justera motivets storlek medan du jämför förhandsgranskningarna för iOS och Android. Verktyget centrerar hela bilden och behåller proportionerna. De rundade formerna i förhandsgranskningen ger en ungefärlig bild av hur plattformarna maskerar ikonerna.

## Lägg till iOS-ikonen i Xcode

ZIP-filen innehåller mappen `ios/AppIcon.appiconset` med en ogenomskinlig PNG på 1024 × 1024 och filen `Contents.json`. Kopiera mappen till byggmålets `Assets.xcassets` och välj AppIcon som appens ikonuppsättning. Xcode skapar storlekar för olika enheter från samma bild. Nedladdningen innehåller standardikonen för en resurskatalog. Använd Icon Composer för en separat Liquid Glass-ikon med lager. [Apples guide till resurskatalogen i Xcode](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Lägg till startikonerna i Android Studio

Ta bort befintliga startikonfiler med samma namn i motsvarande mappar, även om de har andra filändelser, till exempel WebP. Kopiera innehållet i `android/res` till mappen `src/main/res` i din appmodul. ZIP-filen innehåller resurser för fem bildpunktstätheter, kvadratiska och runda startikoner för äldre enheter samt separata förgrunds- och bakgrundsresurser för adaptiva ikoner på Android 8 och senare. Verktyget placerar motivet i det säkra området i mitten så att det syns med olika masker på startskärmen. En genomskinlig källbild låter den valda bakgrunden synas genom den adaptiva ikonens förgrund. Använd `@mipmap/ic_launcher` i appens manifest och `@mipmap/ic_launcher_round` om projektet anger en rund ikon. [Androids guide till adaptiva ikoner](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Ladda upp ikonen för appens butikssida på Google Play

Använd `google-play/icon-512.png` för appens butikssida i Play Console. Det är en PNG på 512 × 512 med den valda bakgrunden och utan mask. Google Play rundar hörnen automatiskt. Verktyget skapar och laddar ned ZIP-filen i din webbläsare. [Specifikationer för Google Play-ikoner](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
