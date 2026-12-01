## Générer une taille CSS fluide

Saisissez deux largeurs de fenêtre d’affichage et la taille souhaitée à chacune. Par exemple, définissez un titre à `16px` pour une largeur de `320px` et à `32px` pour `1280px`. Copiez l’expression `clamp()` générée dans une propriété qui accepte une longueur, comme `font-size`, `padding` ou `gap`.

## Comprendre le fonctionnement de clamp()

CSS utilise un minimum, une valeur préférée et un maximum. La valeur préférée associe une partie fixe à une partie en `vw` pour interpoler entre vos deux points de réglage. En dehors de cet intervalle, la taille garde la valeur de l’extrémité la plus proche. Pour que la taille diminue lorsque la fenêtre s’élargit, saisissez une taille de fin plus petite. Dans l’expression CSS, la plus petite des deux tailles figure toujours en premier.

## Choisir entre px et rem

Utilisez `px` pour exprimer les deux limites en pixels. Choisissez `rem` pour des limites relatives à la taille de police à la racine du site, puis saisissez la taille utilisée dans votre mise en page. Si cette taille est de `16px`, `24px` équivaut à `1.5rem`. Si la taille de police à la racine change, les valeurs effectives et les seuils de largeur d’affichage d’une expression en rem peuvent eux aussi changer.

## Vérifier le résultat à plusieurs largeurs

Déplacez le curseur de l’aperçu ou saisissez une largeur pour vérifier la taille calculée en pixels. Comparez les valeurs aux deux extrémités et à une largeur intermédiaire. L’aperçu utilise la taille de police à la racine que vous avez choisie. Pour du texte, testez l’expression sur votre page à différentes largeurs et différents niveaux de zoom.
