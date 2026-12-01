## Lag appikoner fra ett bilde

Åpne en PNG-, JPG- eller WebP-fil uten animasjon. Et kvadratisk bilde på rundt 1024 × 1024 piksler gir iOS-ikonet flere detaljer. En PNG-fil med gjennomsiktig plass rundt motivet gir bedre kontroll over bakgrunnen. Velg bakgrunnsfarge og juster størrelsen på motivet mens du sammenligner forhåndsvisningene for iOS og Android. Verktøyet sentrerer hele bildet og beholder proporsjonene. De avrundede formene i forhåndsvisningene viser omtrent hvordan plattformene maskerer ikonene.

## Legg til iOS-ikonet i Xcode

ZIP-filen inneholder mappen `ios/AppIcon.appiconset` med en ugjennomsiktig PNG-fil på 1024 × 1024 og filen `Contents.json`. Kopier mappen til `Assets.xcassets` for byggmålet ditt, og velg AppIcon som appens ikonsett. Xcode lager størrelser for ulike enheter fra det samme bildet. Nedlastingen inneholder standardikonet for en ressurskatalog. Bruk Icon Composer for å lage et eget Liquid Glass-ikon med lag. [Apples veiledning for ressurskatalogen i Xcode](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Legg til startikonene i Android Studio

Fjern eksisterende startikonfiler med samme navn fra de tilsvarende mappene, selv om de har en annen filendelse, for eksempel WebP. Kopier innholdet i `android/res` til mappen `src/main/res` i appmodulen. ZIP-filen inneholder ressurser for fem pikseltettheter, kvadratiske og runde startikoner for eldre enheter og separate forgrunns- og bakgrunnsressurser for adaptive ikoner på Android 8 og nyere. Verktøyet plasserer motivet i det sikre området i midten, slik at det vises med ulike ikonmasker. Med et gjennomsiktig kildebilde vises den valgte bakgrunnen gjennom forgrunnen i det adaptive ikonet. Bruk `@mipmap/ic_launcher` i appmanifestet og, hvis prosjektet angir et rundt ikon, `@mipmap/ic_launcher_round`. [Androids veiledning for adaptive ikoner](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Last opp ikonet til butikkoppføringen i Google Play

Bruk `google-play/icon-512.png` i butikkoppføringen i Play Console. Det er en PNG-fil på 512 × 512 med den valgte bakgrunnen og uten maske. Google Play avrunder hjørnene automatisk. Verktøyet lager og laster ned ZIP-filen i nettleseren. [Spesifikasjoner for Google Play-ikoner](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
