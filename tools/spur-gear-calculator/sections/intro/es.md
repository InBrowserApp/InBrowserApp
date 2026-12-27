## Cómo hallar el módulo de un engranaje recto

Cuenta los dientes del engranaje 1 y selecciona **Diámetro exterior** en mm o pulgadas. Mide con un calibre entre puntas opuestas. Con un número impar de dientes no hay una punta directamente opuesta y la medición puede resultar baja. El desgaste también reduce la lectura. Compara la estimación con las medidas de catálogo y confirma el ángulo de presión antes de pedir un repuesto.

Para un engranaje estándar con z dientes y diámetro exterior D en milímetros, el módulo es `m = D / (z + 2)`. Un engranaje de 20 dientes y 44 mm entre puntas tiene un módulo de **2 mm**. Si ya conoces el módulo o el paso diametral, introdúcelo directamente. El paso diametral cuenta los dientes por pulgada de diámetro primitivo, por lo que `DP = 25.4 / m`.

## Diámetro primitivo y distancia entre ejes

Los círculos primitivos de dos engranajes estándar se tocan a la distancia nominal entre ejes. El diámetro primitivo es `d = m × z`. Con módulo 2 y 20 y 40 dientes, los diámetros son 40 y 80 mm. Separa los centros **60 mm**, la mitad de la suma de los diámetros primitivos. Deja vacío el engranaje 2 para calcular uno solo. Usa la [calculadora de relación de engranajes](../gear-ratio-calculator/) para comprobar la velocidad y el sentido de giro de salida.

El paso circular es la distancia sobre el círculo primitivo entre puntos correspondientes de dientes contiguos, `π × m`. La evolvente comienza en un círculo de base de diámetro `d × cos(20°)`. Para un diente de altura completa con una altura de pie de 1,25 módulos, el diámetro de raíz es `d − 2.5 × m`.

## ¿Engranarán las ruedas?

Ambas ruedas necesitan el mismo módulo y ángulo de presión. Estas dimensiones nominales suponen engranajes rectos exteriores sin desplazamiento de perfil. La herramienta puede socavar dientes de engranajes pequeños y debilitar la raíz. Comprueba por separado la interferencia, la holgura y la resistencia. Los engranajes helicoidales y con desplazamiento de perfil requieren otros cálculos.
