## Convertir des longueurs entre px, rem et em

Modifiez l’un des trois champs pour convertir les deux autres. Réglez les tailles de police selon la feuille de style sur laquelle vous travaillez. La dernière valeur modifiée reste fixe si vous changez une taille de référence. Utilisez le bouton de copie à côté du résultat pour obtenir une longueur CSS comme `1.5rem`.

## Utiliser la taille de police à la racine pour rem

Dans la plupart des déclarations CSS, `rem` est relatif à la taille de police de l’élément racine, généralement `html`. Avec une taille de police à la racine de `16px`, `1rem` équivaut à `16px` et `24px` à `1.5rem`. Saisissez dans le champ correspondant la taille de police calculée à la racine de votre page.

## Choisir la bonne taille de police pour em

Lorsque vous définissez `font-size` en `em`, prenez la taille de police héritée comme référence. Pour des propriétés telles que `padding` ou `margin`, utilisez la taille de police calculée de l’élément lui-même. Avec une référence de `20px`, `1.2em` équivaut à `24px`. Les tailles de référence de em et rem peuvent différer dans une même mise en page.

## Vérifier la formule de conversion

Pour convertir des pixels, divisez par la taille de référence correspondante. Pour revenir aux pixels, multipliez par cette taille. Par exemple, une longueur de `24px` donne `1.5rem` avec une taille de `16px` à la racine et `1.2em` avec une référence de `20px`. Ici, `px` désigne un pixel CSS. Vous pouvez utiliser des valeurs fractionnaires, positives ou négatives, lorsque la propriété CSS les accepte.
