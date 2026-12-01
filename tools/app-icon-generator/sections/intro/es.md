## Prepara iconos de aplicación a partir de una imagen

Abre una imagen estática en PNG, JPG o WebP. Una imagen cuadrada de unos 1024 × 1024 píxeles da más detalle al icono de iOS. Un PNG con espacio transparente alrededor del diseño te permite controlar mejor el fondo. Elige un color de fondo y ajusta el tamaño del diseño mientras comparas las vistas previas de iOS y Android. La herramienta centra la imagen completa y mantiene sus proporciones. Las formas redondeadas de las vistas previas simulan el recorte que aplica cada plataforma.

## Añade el icono de iOS a Xcode

El ZIP contiene la carpeta `ios/AppIcon.appiconset` con un PNG opaco de 1024 × 1024 y el archivo `Contents.json`. Cópiala en el catálogo `Assets.xcassets` del objetivo de compilación y selecciona AppIcon como conjunto de iconos de la aplicación. Xcode genera los tamaños para cada dispositivo a partir de esa imagen. La descarga incluye el icono predeterminado para un catálogo de recursos. Usa Icon Composer si necesitas crear por separado un icono Liquid Glass con capas. [Guía de Apple para iconos en Xcode](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Añade los iconos del lanzador a Android Studio

En las carpetas correspondientes, elimina los archivos de iconos del lanzador que ya tengan el mismo nombre base, aunque tengan otra extensión, como WebP. Copia el contenido de `android/res` en la carpeta `src/main/res` del módulo de tu aplicación. El ZIP incluye cinco densidades, iconos cuadrados y redondos para dispositivos antiguos, y recursos independientes de primer plano y fondo para los iconos adaptativos de Android 8 y versiones posteriores. La herramienta ajusta el diseño a la zona segura central para que se vea con distintas máscaras del lanzador. Las zonas transparentes de la imagen de origen dejan ver el fondo elegido a través del primer plano del icono adaptativo. En el manifiesto de la aplicación usa `@mipmap/ic_launcher` y, si tu proyecto especifica un icono redondo, `@mipmap/ic_launcher_round`. [Guía de iconos adaptativos de Android](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Sube el icono a la ficha de Google Play

Usa `google-play/icon-512.png` en la ficha de la tienda en Play Console. Es un PNG de 512 × 512 con el fondo seleccionado y las esquinas intactas. Google Play aplica su propio redondeo. La herramienta crea y descarga el ZIP en tu navegador. [Especificaciones de iconos de Google Play](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
