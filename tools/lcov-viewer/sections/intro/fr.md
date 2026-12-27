## Comment lire un rapport lcov.info ?

Ouvrez le fichier texte LCOV produit par vos tests locaux ou récupéré parmi les artefacts de votre pipeline d’intégration continue (CI). Un projet JavaScript utilisant Istanbul peut par exemple le générer dans `coverage/lcov.info`. Le navigateur analyse le rapport sans aller chercher les fichiers sources. Recherchez un chemin ou affichez uniquement les fichiers dont certaines lignes restent à couvrir. Copiez les numéros dans un commentaire de revue de code et ouvrez la révision correspondante dans votre éditeur.

## Quand une ligne est-elle couverte ?

Une entrée `SF:` introduit un fichier source. Dans `DA:5,0`, le premier nombre indique la ligne et le second son nombre d’exécutions. La ligne 5 n’a donc jamais été exécutée. Une ligne exécutée une fois ou mille fois compte pour une seule ligne couverte. La plage `5-6, 9` indique que les lignes 5, 6 et 9 restent à couvrir.

Dans l’exemple, les tests couvrent 3 lignes sur 6, 3 sur 4 et 2 sur 2 dans trois fichiers. La couverture globale vaut 8 ÷ 12 ≈ 66,67 %. Chaque ligne déclarée a le même poids. La moyenne des trois pourcentages donnerait 75 % et surestimerait la couverture.

## Pourquoi le résultat peut-il différer de celui de la CI ?

Seules les lignes des entrées `DA:` sont comptées. Les fichiers sans ces entrées sont omis. Pour un même chemin et un même numéro de ligne, une exécution dans un seul test suffit. Deux graphies d’un chemin restent distinctes. Utilisez une seule révision du code. Le calcul s’arrête en cas de conflit de versions ou de sommes de contrôle.

Cette vue exclut la couverture des fonctions et des branches. L’exécution d’une ligne ne garantit ni que toutes les conditions ont été testées ni que les tests ont réussi. Pour examiner les échecs et les tests ignorés, ouvrez les résultats dans la [visionneuse JUnit XML](/fr/tools/junit-xml-viewer/).
