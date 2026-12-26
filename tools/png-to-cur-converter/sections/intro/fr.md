## Comment créer un curseur Windows à partir d’un PNG

Choisissez un PNG au fond transparent. Pour un pointeur standard, commencez par 32 × 32 pixels ; pour un modèle plus grand, essayez 48 ou 64 pixels. Le convertisseur centre toute l’image dans un carré et ajoute une marge transparente sur le côté le plus court. Si le pointeur paraît minuscule, [supprimez d’abord les marges vides](../transparent-image-trimmer/).

Dans l’aperçu agrandi, sélectionnez la pointe de la flèche ou le centre d’un réticule. Déplacez la souris sur la zone de test pour vérifier l’alignement, puis téléchargez le fichier `.cur` statique. L’image reste dans votre navigateur.

## Où placer le point de clic ?

Le point de clic est le pixel que Windows utilise pour les clics. Les coordonnées commencent à (0, 0) en haut à gauche. X augmente vers la droite et Y vers le bas. Par exemple, si la pointe d’une flèche se trouve à quatre pixels du bord gauche et à deux pixels du haut, définissez X sur 4 et Y sur 2. Pour un curseur de 32 × 32 pixels, chaque coordonnée va de 0 à 31.

## Comment utiliser un fichier CUR dans Windows

Enregistrez le fichier dans un emplacement permanent. Appuyez sur **Win + R**, saisissez `main.cpl` et ouvrez l’onglet **Pointeurs**. Sélectionnez un rôle tel que **Sélection normale**, choisissez **Parcourir**, ouvrez votre fichier CUR et cliquez sur **Appliquer**. Windows peut ajuster la taille du pointeur selon les paramètres d’affichage et d’accessibilité.

Renommer un fichier PNG ou ICO n’ajoute pas de point de clic. Utilisez le [convertisseur ICO](../image-to-ico/) pour les icônes d’application. Les pointeurs animés utilisent un autre format : ANI.
