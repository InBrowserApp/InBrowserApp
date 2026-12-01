## Préparez des icônes d’application à partir d’une image

Ouvrez une image fixe au format PNG, JPG ou WebP. Une image carrée d’environ 1024 × 1024 pixels donne davantage de détails à l’icône iOS. Un PNG avec des zones transparentes autour du visuel permet de mieux maîtriser l’arrière-plan. Choisissez sa couleur et ajustez la taille du visuel en comparant les aperçus iOS et Android. L’outil centre l’image entière et conserve ses proportions. Les formes arrondies simulent le masquage des icônes sur les différentes plateformes.

## Ajoutez l’icône iOS à Xcode

Le ZIP contient le dossier `ios/AppIcon.appiconset` avec un PNG opaque de 1024 × 1024 et le fichier `Contents.json`. Copiez le dossier dans le catalogue `Assets.xcassets` de votre cible, puis sélectionnez AppIcon comme jeu d’icônes de l’application. Xcode génère les tailles requises par les appareils à partir de cette image unique. Le téléchargement fournit l’icône par défaut pour un catalogue de ressources. Utilisez Icon Composer pour créer séparément une icône Liquid Glass composée de plusieurs calques. [Guide Apple sur les icônes dans Xcode](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Ajoutez les icônes du lanceur à Android Studio

Dans les dossiers correspondants, supprimez les fichiers d’icônes du lanceur déjà présents qui portent le même nom hors extension, même si leur extension diffère, comme pour les fichiers WebP. Copiez le contenu de `android/res` dans le dossier `src/main/res` du module de votre application. Le ZIP fournit cinq densités, des icônes carrées et rondes pour les appareils plus anciens, et des ressources séparées pour le premier plan et l’arrière-plan des icônes adaptatives sous Android 8 et versions ultérieures. L’outil place le visuel dans la zone centrale de sécurité pour le garder visible avec les différents masques du lanceur. Les zones transparentes de l’image source laissent apparaître l’arrière-plan choisi derrière le premier plan adaptatif. Dans le manifeste de l’application, utilisez `@mipmap/ic_launcher` et, si votre projet définit une icône ronde, `@mipmap/ic_launcher_round`. [Guide Android sur les icônes adaptatives](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Importez l’icône de la fiche Google Play

Utilisez `google-play/icon-512.png` dans la fiche Play Store de la Play Console. Le PNG de 512 × 512 utilise l’arrière-plan choisi et conserve ses angles droits. Google Play arrondit lui-même les coins. L’outil crée et télécharge le ZIP dans votre navigateur. [Spécifications des icônes Google Play](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
