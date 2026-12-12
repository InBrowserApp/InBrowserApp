## Comment masquer des champs dans du JSON

Collez un objet ou un tableau JSON, ou ouvrez un fichier UTF-8. Choisissez **Rechercher les champs** pour voir leurs noms et leur fréquence. Les noms courants comme `email`, `password` et `access_token` sont présélectionnés. Parcourez la liste et cochez les autres champs à masquer. La recherche filtre uniquement la liste. Vos sélections s’appliquent toujours à tout le document.

Vérifiez le **JSON masqué** avant de le copier ou de le télécharger. **Modifier l’original** permet de revenir à la saisie. Le traitement s’effectue localement dans votre navigateur.

## Que deviennent les objets et tableaux imbriqués ?

La sélection de `email` remplace chaque valeur portant exactement ce nom, y compris dans les tableaux. Par exemple, `{"user":{"email":"ada@example.com","id":42}}` devient `{"user":{"email":"[REDACTED]","id":42}}`. Le nom `Email` est un choix distinct. Si un nom apparaît deux fois dans le même objet, les deux valeurs sont remplacées.

La sélection de `user` dans le même exemple donne `{"user":"[REDACTED]"}`. L’objet entier est remplacé par une seule chaîne ; les champs sélectionnés à l’intérieur ne s’ajoutent donc pas au nombre de remplacements. La même règle s’applique aux tableaux. Les valeurs non sélectionnées conservent leur écriture d’origine, y compris les grands identifiants numériques.

## Que vérifier avant de partager du JSON ?

Les suggestions reposent sur les noms de champs. Une donnée privée peut encore apparaître dans une clé, une URL, un message ou une chaîne contenant du JSON. Lisez le résultat et vérifiez les champs utilisés par votre application. Le texte de remplacement transforme un nombre, un objet ou un tableau en chaîne. Utilisez la copie masquée comme exemple et conservez l’original pour les applications qui exigent les types d’origine.
