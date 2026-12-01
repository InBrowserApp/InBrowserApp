## Prepara le icone dell’app a partire da un’immagine

Apri un’immagine statica in formato PNG, JPG o WebP. Un’immagine quadrata di circa 1024 × 1024 pixel offre più dettagli per l’icona iOS. Un PNG con spazio trasparente attorno alla grafica ti consente di gestire meglio lo sfondo. Scegli il colore di sfondo e regola la dimensione della grafica confrontando le anteprime per iOS e Android. Lo strumento centra l’intera immagine e ne mantiene le proporzioni. Le forme arrotondate delle anteprime simulano le maschere delle icone sulle due piattaforme.

## Aggiungi l’icona iOS a Xcode

Lo ZIP contiene la cartella `ios/AppIcon.appiconset` con un PNG opaco da 1024 × 1024 e il file `Contents.json`. Copia la cartella in `Assets.xcassets` del tuo target e seleziona AppIcon come set di icone dell’app. Xcode genera le dimensioni per i dispositivi a partire da una sola immagine. Il pacchetto fornisce l’icona predefinita per un catalogo di risorse. Usa Icon Composer per creare a parte un’icona Liquid Glass con più livelli. [Guida Apple alle icone delle app in Xcode](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Aggiungi le icone del launcher ad Android Studio

Nelle cartelle corrispondenti, rimuovi le icone del launcher già presenti con lo stesso nome di base, anche se hanno un’estensione diversa, per esempio WebP. Copia il contenuto di `android/res` nella cartella `src/main/res` del modulo dell’app. Lo ZIP include cinque densità, icone quadrate e rotonde per i dispositivi meno recenti e risorse separate per il primo piano e lo sfondo delle icone adattive da Android 8 in poi. Lo strumento adatta la grafica all’area di sicurezza centrale affinché resti visibile con maschere diverse. Le aree trasparenti dell’immagine di partenza permettono di vedere lo sfondo scelto attraverso il primo piano adattivo. Nel manifest dell’app usa `@mipmap/ic_launcher` e, se il progetto prevede un’icona rotonda, `@mipmap/ic_launcher_round`. [Guida di Android alle icone adattive](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Carica l’icona per la scheda su Google Play

Usa `google-play/icon-512.png` nella scheda dello store in Play Console. È un PNG da 512 × 512 con lo sfondo scelto e gli angoli intatti. Google Play provvede ad arrotondarli. Lo strumento crea e scarica lo ZIP nel browser. [Specifiche delle icone di Google Play](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
