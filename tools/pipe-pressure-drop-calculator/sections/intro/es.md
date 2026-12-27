## ¿Cuánta presión pierde una tubería?

Introduce un caudal volumétrico conocido, el diámetro interior real y la longitud recta. Usa rugosidad absoluta en unidades de longitud. El tamaño nominal puede diferir del diámetro interior y la corrosión o los depósitos pueden aumentar la rugosidad de una tubería antigua. Para una pared hidráulicamente lisa, introduce rugosidad cero.

Por ejemplo, 60 L/min de agua a 20 °C por 10 m de tubería de 25 mm de diámetro interior y 0,0015 mm de rugosidad dan una velocidad media de unos 2,04 m/s. La caída de presión es **17,43 kPa**, equivalente a **1,78 m** de agua. Duplicar la longitud duplica la pérdida con el mismo caudal.

## Ecuación de Darcy–Weisbach

Divide el caudal entre el área de la sección para obtener la velocidad v. La caída de presión en pascales es `Δp = f × (L/D) × ρv²/2`, con longitud L y diámetro D en metros, densidad ρ en kg/m³ y velocidad en m/s. Divide entre ρ y 9,80665 m/s² para obtener la pérdida de carga en metros del líquido circulante.

El [número de Reynolds](/es/tools/reynolds-number-calculator/) es `Re = ρvD/μ`. Convierte la viscosidad dinámica μ de mPa·s a Pa·s dividiendo entre 1.000. El ejemplo usa 998,2 kg/m³ y 1,002 mPa·s. Para otros líquidos o temperaturas cambia ambas propiedades.

- Por debajo de 2.300 el factor de fricción de Darcy es `64/Re`.
- De 2.300 a 4.000 inclusive, las perturbaciones pueden cambiar el régimen, por lo que no se muestra la pérdida estimada.
- Por encima de 4.000 se resuelve la ecuación de Colebrook con Re y la relación entre rugosidad y diámetro. El factor de Darcy es cuatro veces el de Fanning.

## ¿Incluye codos o cambios de altura?

La estimación cubre flujo estacionario y plenamente desarrollado de un líquido newtoniano en una tubería circular llena de diámetro constante. La rugosidad relativa se limita al 5%. Añade por separado las pérdidas de válvulas y accesorios. Considera la elevación con la [calculadora de presión hidrostática](/es/tools/hydrostatic-pressure-calculator/). Si conoces la velocidad en vez del caudal, usa la [calculadora de caudal en tuberías](/es/tools/pipe-flow-rate-calculator/).
