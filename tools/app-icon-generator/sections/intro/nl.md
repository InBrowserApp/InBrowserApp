## Maak app-pictogrammen van één afbeelding

Open een PNG, JPG of WebP zonder animatie. Met een vierkante afbeelding van ongeveer 1024 × 1024 pixels krijgt het iOS-pictogram meer detail. Een PNG met transparante ruimte rond de afbeelding geeft je meer controle over de achtergrond. Kies een achtergrondkleur en pas de grootte van de afbeelding aan terwijl je de voorbeelden voor iOS en Android vergelijkt. De tool centreert de volledige afbeelding en behoudt de verhoudingen. De afgeronde vormen laten ongeveer zien hoe de platforms hun maskers op de pictogrammen toepassen.

## Voeg het iOS-pictogram toe aan Xcode

De ZIP bevat de map `ios/AppIcon.appiconset` met een dekkende PNG van 1024 × 1024 en `Contents.json`. Kopieer de map naar `Assets.xcassets` van je target en kies AppIcon als pictogramset voor de app. Xcode maakt de formaten voor verschillende apparaten van die ene afbeelding. De download bevat het standaardpictogram voor een assetcatalogus. Gebruik Icon Composer voor een apart Liquid Glass-pictogram met lagen. [Apple-handleiding voor de Xcode-assetcatalogus](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Voeg de startpictogrammen toe aan Android Studio

Verwijder in de bijbehorende mappen de bestaande startpictogrammen met dezelfde naam, ook als ze een andere extensie hebben, zoals WebP. Kopieer de inhoud van `android/res` naar de map `src/main/res` van je appmodule. De ZIP bevat bronnen voor vijf schermdichtheden, vierkante en ronde startpictogrammen voor oudere apparaten en aparte voorgrond- en achtergrondbronnen voor adaptieve pictogrammen op Android 8 en later. De tool plaatst de afbeelding in de veilige zone in het midden, zodat die zichtbaar blijft met verschillende launchermaskers. Met een transparante bron zie je de gekozen achtergrond door de voorgrond van het adaptieve pictogram heen. Gebruik in het appmanifest `@mipmap/ic_launcher` en, als je project een rond pictogram opgeeft, `@mipmap/ic_launcher_round`. [Android-handleiding voor adaptieve pictogrammen](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Upload het pictogram voor je Google Play-winkelvermelding

Gebruik `google-play/icon-512.png` voor de winkelvermelding in Play Console. Het is een PNG van 512 × 512 met de gekozen achtergrond en zonder masker. Google Play rondt de hoeken zelf af. De tool maakt en downloadt de ZIP in je browser. [Specificaties voor Google Play-pictogrammen](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
