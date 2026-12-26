## Cómo convertir un mapa de alturas en un mapa de normales

Elige una imagen fija PNG, JPEG o WebP o carga el ejemplo de baldosas en relieve. Lo ideal es un mapa de alturas en escala de grises con las zonas elevadas más claras. Si una ranura sobresale al renderizar, invierte las alturas. Ajusta la intensidad y revisa el resultado a tamaño real antes de descargar el PNG.

Un mapa de normales modifica la iluminación de la superficie sin añadir geometría. Las juntas de una pared de ladrillos pueden parecer hundidas, pero el contorno no cambia. En una foto en color, el brillo determina la altura. La pintura, las sombras y los reflejos pueden generar relieves no deseados.

## ¿OpenGL o DirectX?

Elige **OpenGL (+Y)** si el sentido positivo del canal verde apunta hacia arriba, como en Godot, y **DirectX (−Y)** si apunta hacia abajo. Si la iluminación parece invertida verticalmente, cambia de formato o invierte el verde al importar. Hacer ambas cosas anula el cambio. Importa el PNG como mapa de normales o como datos sin color para que el motor interprete los canales como direcciones.

## Colores y tratamiento de los bordes

Un filtro Sobel mide la pendiente en un entorno de 3 × 3 píxeles. La intensidad ajusta las pendientes antes de normalizar el vector normal. Rojo, verde y azul codifican X, Y y Z en el espacio tangencial. Las zonas planas son azul violáceo, con valores RGB `128, 128, 255`. El navegador lee 8 bits por canal y trata las transparencias como si estuvieran sobre negro. El PNG es opaco y conserva las dimensiones originales.

Si la textura ya encaja al repetirse, conecta los bordes para tomar muestras del lado opuesto. De lo contrario, el filtro repite el píxel del borde más cercano. Puedes ajustar antes el [brillo y contraste](../image-brightness-contrast/) o examinar texturas de GPU con el [visor de DDS y KTX2](../dds-ktx2-viewer/).
