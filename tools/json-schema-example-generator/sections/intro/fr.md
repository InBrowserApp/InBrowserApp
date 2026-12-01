## Générer un exemple JSON à partir d’un schéma

Collez un JSON Schema ou ouvrez un fichier JSON encodé en UTF-8, puis sélectionnez **Générer un exemple**. L’outil crée un exemple et vérifie qu’il est conforme à votre schéma avant de l’afficher. Copiez ou téléchargez le JSON pour documenter une API, préparer des données de test ou développer une application. La génération et la validation se font dans votre navigateur.

## Comment le générateur choisit les valeurs

Le générateur tient compte des propriétés et des contraintes, notamment des champs obligatoires, des énumérations, des éléments de tableau et des formats de texte courants. Si les mots-clés `examples` ou `default` fournissent des valeurs, il les essaie. Si elles échouent à la validation, il peut en générer d’autres. Par exemple, si `role` est limité à `"admin"` et `"member"`, le résultat contient l’une de ces valeurs. Relancez la génération pour essayer une autre combinaison.

## Versions et références

Utilisez JSON Schema dans sa version Draft 7 ou 2020-12. En l’absence de `$schema`, l’outil utilise la version 2020-12. Utilisez un pointeur JSON local pour référencer les définitions du même fichier, par exemple `"$ref": "#/$defs/user"`. Si l’outil ne trouve aucun exemple conforme, essayez avec un schéma plus simple. Un schéma peut être valide même si le générateur ne trouve aucune valeur conforme.
