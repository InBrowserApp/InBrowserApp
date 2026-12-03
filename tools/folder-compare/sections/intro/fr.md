## Comment comparer deux dossiers en ligne

Choisissez l’ancienne sauvegarde ou livraison comme **Dossier de référence** et la version la plus récente comme **Dossier actuel**. Cliquez sur **Comparer les dossiers** pour examiner les fichiers des deux dossiers et de leurs sous-dossiers. La comparaison s’effectue dans votre navigateur et vos fichiers restent sur votre appareil.

## Lire et exporter les différences

Les fichiers **Ajoutés** figurent uniquement dans le dossier actuel. Les fichiers **Supprimés** figurent uniquement dans le dossier de référence. Les fichiers **Modifiés** ont le même chemin relatif et un contenu différent. Par exemple, si `reports/budget.xlsx` a été mis à jour, il apparaîtra comme modifié même si sa taille est restée la même.

Filtrez par type de changement pour afficher une liste plus courte. Le bouton **Télécharger toutes les différences en CSV** exporte chaque différence avec le chemin relatif et le statut correspondant, même lorsqu’un filtre est actif. Ouvrez le rapport dans un tableur ou joignez-le à la liste de vérification d’une livraison.

## Ce que la comparaison vérifie

Les chemins distinguent les majuscules des minuscules et sont relatifs aux dossiers sélectionnés. Les noms des dossiers principaux peuvent donc différer. Les fichiers de même chemin sont comparés octet par octet. Les dates et heures associées aux fichiers ainsi que les sous-dossiers vides sont sans effet sur le résultat. Un fichier renommé ou déplacé apparaît comme supprimé à son ancien emplacement et ajouté au nouveau. Choisissez des dossiers qui contiennent des fichiers. La comparaison porte sur les fichiers auxquels donne accès le sélecteur de dossiers du navigateur. Certains navigateurs ignorent les liens symboliques.
