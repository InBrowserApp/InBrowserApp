## Tester des expressions XPath sur du XML

Collez du XML ou ouvrez un fichier UTF-8, saisissez une expression XPath, puis sélectionnez **Évaluer l’expression XPath**. Le moteur XPath 1.0 du navigateur permet d’essayer un sélecteur avant de l’utiliser dans une intégration, un test ou un script. Les données saisies et les résultats restent dans votre navigateur.

## Lire et utiliser le résultat

XPath peut sélectionner des nœuds ou renvoyer une chaîne de caractères, un nombre ou un booléen. Les éléments correspondants s’affichent en XML. Pour les attributs et les nœuds de texte, seule la valeur s’affiche. Chargez l’exemple et utilisez `//ns:book/@id` pour obtenir les identifiants des livres ou `count(//ns:book)` pour les compter. Vous pouvez ensuite copier le résultat pour le réutiliser.

## Interroger du XML avec des espaces de noms

Utilisez les préfixes déclarés sur l’élément racine du document XML ou ajoutez les vôtres dans **Préfixes d’espaces de noms**. Par exemple, `b=urn:books` vous permet d’utiliser la requête `//b:book`. Si la racine déclare un espace de noms par défaut, l’outil lui attribue un préfixe disponible tel que `ns` et l’affiche avec le résultat. Utilisez ce préfixe devant les noms d’éléments dans votre expression, même si le XML d’origine n’en utilise aucun.
