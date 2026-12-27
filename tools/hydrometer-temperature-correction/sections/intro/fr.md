## Corriger la lecture du densimètre

Relevez la densité relative (SG) sur votre densimètre de brassage et mesurez la température du même échantillon. Vérifiez la **température de calibration** sur la tige ou dans la notice. Les indications courantes sont 20 °C (68 °F) et 60 °F (environ 15,56 °C). Utilisez la valeur de votre instrument, quelle que soit la température ambiante.

Saisissez la densité mesurée sous la forme `1,050` ou `1050`. Pour un échantillon à **30 °C** et un densimètre calibré à **20 °C**, la densité corrigée est d’environ **1,0526**. La variation est de +0,0026. Si les deux températures sont identiques, la lecture ne change pas.

## Pourquoi la température change-t-elle la lecture ?

Le moût chaud se dilate généralement et devient moins dense, ce qui fait descendre davantage le densimètre. Le calculateur estime la lecture à la température de calibration à l’aide d’une correction courante en brassage. Il convertit les températures en Fahrenheit et multiplie la densité mesurée par le rapport de deux facteurs de température.

`SG × f(échantillon) / f(calibration)`

`f(T) = 1,00130346 − 0,000134722124 T + 0,00000204052596 T² − 0,00000000232820948 T³`

Ce facteur est une approximation cubique fondée sur la densité de l’eau. Le calculateur couvre 0–40 °C (32–104 °F). Quatre décimales facilitent les calculs ultérieurs. Elles n’améliorent pas la précision de l’instrument.

## Avant de calculer le taux d’alcool

Laissez refroidir un échantillon chaud avant la mesure. Mesurez si possible près de la température de calibration et utilisez le tableau du fabricant s’il est disponible. Retirez les bulles collées au densimètre. La correction de température ne compense ni un flotteur coincé ni un instrument mal calibré.

Corrigez séparément les densités initiale et finale, puis copiez-les dans le [calculateur de taux d’alcool](/fr/tools/abv-calculator/). Ne corrigez pas à nouveau des lectures déjà corrigées. Ce calcul concerne un densimètre flottant de brassage à échelle SG. Un réfractomètre estime la teneur en sucre à partir de l’indice de réfraction. Un alcoomètre est calibré pour les mélanges d’éthanol et d’eau. Ces lectures ne sont pas des valeurs SG et exigent donc une autre méthode.
