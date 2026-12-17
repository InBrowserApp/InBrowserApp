## Jouer à pile ou face en ligne

Décidez de ce que signifie chaque côté avant de lancer la pièce. Par exemple, si la pièce tombe sur face, votre équipe commence. Si elle tombe sur pile, c’est l’autre équipe qui commence. Touchez la pièce ou sélectionnez **Lancer la pièce**. Au clavier, placez le focus sur le bouton et appuyez sur la barre d’espace ou sur Entrée.

Le soleil représente le côté face et la lune le côté pile. La grande pièce affiche le dernier résultat. Choisissez **Lancer 10 fois** ou **Lancer 100 fois** pour ajouter une série aux totaux en cours. L’historique affiche jusqu’à dix lancers, du plus récent au plus ancien.

## La pièce est-elle équilibrée ?

Chaque lancer utilise un nouvel octet aléatoire fourni par l’API Web Crypto du navigateur. Sur les 256 valeurs possibles, la moitié donne face et l’autre moitié donne pile. L’animation n’a aucune influence sur le résultat.

À chaque lancer, la probabilité d’obtenir face est de 50 % et celle d’obtenir pile de 50 %, même après plusieurs résultats identiques. Avant le premier lancer, la probabilité d’obtenir cinq fois face de suite est de `1/32`. Si vous avez déjà obtenu cinq fois face, la probabilité d’obtenir face au lancer suivant reste de `1/2`.

## Comparer les pourcentages observés

Si la pièce tombe 6 fois sur face en 10 lancers, la fréquence observée de face est de 60 %. Plus le nombre de lancers augmente, plus les fréquences tendent vers 50 %, sans garantie d’une répartition exacte.

Sélectionnez **Réinitialiser** pour commencer une nouvelle expérience. Les résultats restent sur cette page et s’effacent lorsque vous la rechargez.
