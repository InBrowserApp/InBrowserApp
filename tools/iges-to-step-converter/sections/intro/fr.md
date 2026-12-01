## Convertir un modèle IGES en STEP

Ouvrez un fichier `.igs` ou `.iges`, ou choisissez **Essayer un exemple IGES**. Le convertisseur charge le moteur de CAO Open CASCADE au début de la conversion et produit un fichier `.step`, également appelé STP. Cliquez sur **Télécharger le STEP** pour l’importer dans un logiciel de CAO ou l’envoyer à quelqu’un qui travaille avec STEP. Votre modèle reste sur votre appareil.

IGES et STEP sont des formats neutres d’échange CAO qui permettent de partager des modèles entre applications. STEP enregistre les courbes, surfaces, coques et solides transférables sous forme de géométrie CAO. L’export porte sur la géométrie et la topologie. L’historique de construction CAO et les annotations des dessins IGES restent dans le fichier source.

## Conserver les dimensions réelles

Le convertisseur lit l’unité de longueur déclarée dans le fichier IGES et écrit les coordonnées STEP en millimètres. Une pièce de 2 pouces de large conserve sa taille et mesure 50,8 mm de large dans le fichier exporté. Les surfaces ouvertes d’un fichier IGES peuvent être exportées sous forme de surfaces. Les corps solides transférés avec succès restent des solides.

## Examiner le STEP obtenu

Ouvrez le fichier téléchargé dans la [Visionneuse STEP](../step-viewer/) pour vérifier sa forme et ses dimensions hors tout. Utilisez la [Visionneuse IGES](../iges-viewer/) pour examiner la source avant la conversion. Si vous avez besoin d’un modèle léger pour l’affichage sur le web, le [Convertisseur STEP en GLB](../step-to-glb-converter/) peut convertir le STEP en maillage. [Documentation Open CASCADE sur l’échange de données](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)
