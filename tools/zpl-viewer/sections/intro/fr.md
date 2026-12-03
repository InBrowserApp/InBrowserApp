## Prévisualiser les étiquettes d’expédition ZPL avant impression

Le ZPL (Zebra Programming Language) décrit le texte, les codes-barres et les graphiques à imprimer sur une imprimante thermique. Ouvrez un fichier `.zpl` ou `.txt` exporté par un système d’expédition ou de gestion d’entrepôt, ou collez directement le code. Sélectionnez **Charger un exemple** pour essayer une étiquette de 4 × 6 pouces. Vos fichiers et étiquettes sont traités dans votre navigateur.

## Adapter la taille de l’étiquette et la résolution DPI

Saisissez la largeur et la hauteur du rouleau en pouces ou en millimètres, sélectionnez la résolution de l’imprimante, puis **Prévisualiser les étiquettes**. Par exemple, une étiquette de 4 × 6 pouces à 203 DPI mesure 812 × 1 218 points d’impression. Les positions ZPL sont exprimées en points : un même code peut donc occuper une place différente à 300 DPI.

Vérifiez que les codes-barres et le texte tiennent dans la zone blanche. Si le contenu atteint un bord, vérifiez le format du support et la résolution, puis les commandes comme `^FO` (origine du champ), `^PW` (largeur d’impression) et `^LL` (longueur de l’étiquette). Les étiquettes utilisant des polices, graphiques ou formats stockés uniquement sur l’imprimante peuvent différer de l’aperçu.

## Convertir le ZPL en PDF au format de l’étiquette

Après vérification de l’aperçu, sélectionnez **Télécharger le PDF**. Le PDF contient une étiquette par page, aux dimensions physiques saisies. Pour l’imprimer, choisissez **Taille réelle** ou **100 %** afin de conserver ces dimensions. Si le fichier contient plusieurs étiquettes, vérifiez chacune avec les commandes de l’aperçu avant le téléchargement.
