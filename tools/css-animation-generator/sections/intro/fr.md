## Créer une animation CSS avec deux images clés

Choisissez un préréglage et modifiez séparément le début et la fin. Pour faire apparaître une carte en fondu tout en la faisant monter, partez d’un décalage vertical de 40 px et d’une opacité de 0 %. Terminez à 0 px et à 100 % d’opacité. Un décalage positif déplace l’élément vers la droite ou vers le bas. Une échelle de 100 % conserve sa taille d’origine.

Réglez la durée et la fonction de progression, puis lancez l’aperçu. Mettez la lecture en pause pour examiner le mouvement ou recommencez depuis le début. La modification d’une valeur arrête la lecture pour afficher l’image clé sélectionnée. Le bouton « Rétablir le préréglage » restaure les valeurs du modèle choisi.

## Appliquer l’animation à un élément

Copiez le CSS dans votre feuille de style et ajoutez la classe `animated` à un élément, par exemple `<div class="animated">Hello</div>`. La règle `@keyframes` définit les deux états. La propriété raccourcie `animation` les applique à la classe. Pour utiliser plusieurs animations générées sur la même page, donnez un nom distinct à chaque classe et à chaque règle d’images clés, puis mettez à jour la référence dans la propriété raccourcie.

Tant qu’elle s’applique, l’animation remplace la transformation et l’opacité existantes. Si la mise en page repose déjà sur une transformation de l’élément, placez-le dans un conteneur et animez ce dernier. L’exemple suppose une écriture de gauche à droite. Dans un contexte d’écriture de droite à gauche, le sens de rotation en CSS peut s’inverser.

## Rythme, répétition et réduction des animations

Utilisez `ease-out` pour une entrée ou `linear` pour une rotation à vitesse constante. Une lecture unique conserve la dernière image clé. En boucle, l’animation revient instantanément au début après chaque passage. En mode aller-retour, le sens s’inverse à chaque passage. Un aller-retour complet prend donc deux fois la durée choisie.

L’aperçu ne démarre qu’à votre demande. La classe copiée ne lance automatiquement l’animation que si la condition `prefers-reduced-motion: no-preference` est remplie. Veillez à ce que l’élément reste utilisable sans animation et prévoyez une commande pour mettre en pause les mouvements continus sur votre page.

Essayez le [générateur de transformations CSS](/fr/tools/css-transform-generator/) pour tester différentes origines de transformation ou le [générateur de courbes de Bézier cubiques CSS](/fr/tools/css-cubic-bezier-generator/) pour créer une fonction de progression personnalisée dans votre feuille de style.
