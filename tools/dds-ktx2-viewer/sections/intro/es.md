## Abrir una textura DDS o KTX2

Elige **Abrir textura** o arrastra un archivo `.dds` o `.ktx2` al visor. La barra de herramientas muestra las dimensiones originales en píxeles y la codificación de la textura. Elige **Probar un ejemplo** para ver una textura con zonas transparentes y semitransparentes. El archivo se procesa localmente en tu navegador.

## Comprobar el color y la transparencia

**Color** muestra la imagen base con las zonas transparentes sobre un tablero de cuadros, lo que facilita detectar un fondo o bordes inesperados en un sprite de juego o recurso 3D. Elige **Alfa** para ver solo los valores de opacidad. El negro indica píxeles completamente transparentes, el blanco indica píxeles completamente opacos y el gris indica opacidad parcial. Una textura sin transparencia aparece blanca en esta vista.

## ¿Qué formatos DDS y KTX2 puedo previsualizar?

El visor admite texturas DDS 2D estándar codificadas como DXT1 (BC1), DXT3 (BC2), DXT5 (BC3) o BGRA8 sin comprimir. Para KTX2 admite Basis Universal ETC1S, Basis Universal UASTC y RGBA8. DDS (DirectDraw Surface) se usa habitualmente en juegos. KTX2 (Khronos Texture 2) se utiliza para recursos gráficos, incluidas las texturas distribuidas con modelos glTF.

La vista previa muestra el nivel de imagen a resolución completa. Los mapas cúbicos, las matrices de texturas, las texturas volumétricas y otras codificaciones como BC7 DDS y HDR KTX2 no son compatibles. La visualización requiere WebGL 2. Las texturas DDS comprimidas también requieren que el navegador admita la compresión de texturas S3TC.
