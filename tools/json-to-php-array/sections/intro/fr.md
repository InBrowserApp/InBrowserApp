## Convertir JSON en tableau associatif PHP

Collez un objet ou tableau JSON, ou ouvrez un fichier JSON UTF-8. La conversion se fait dans votre navigateur. **Copier le tableau** fournit une expression à placer après une affectation comme `$data =`. Ajoutez un point-virgule pour terminer l’instruction. Le code généré contient les valeurs réelles : vérifiez les données privées avant de le partager.

Par exemple, `{"id":"007","roles":["editor"],"active":true}` donne ce tableau PHP.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Charger un fichier de configuration ou des données de test

Choisissez **Télécharger .php** pour enregistrer `data.php`. Le fichier commence par `<?php` et renvoie le tableau. Vérifiez-le, placez-le à côté de votre script et chargez-le avec `$data = require __DIR__ . '/data.php';`. Pour une réponse API en direct, décodez plutôt le JSON à l’exécution avec `json_decode($json, true)`.

## Gestion des clés et des nombres par PHP

Les objets JSON deviennent des tableaux associatifs et les listes utilisent des indices à partir de zéro. `{}` et `[]` deviennent tous deux `[]`. PHP convertit une clé comme `"8"` en entier `8`, mais conserve `"08"` comme chaîne. Un encodage en JSON peut transformer un objet aux clés entières consécutives en liste.

La sortie cible PHP 7 ou ultérieur en 64 bits. Les identifiants entre guillemets conservent les zéros initiaux. Les valeurs décimales et exponentielles utilisent des nombres à virgule flottante et peuvent être arrondies. Les signes dollar, guillemets et barres obliques inverses sont échappés dans les chaînes. Inspectez l’entrée avec le [formateur JSON](../json-formatter/) ou [convertissez JSON en instructions SQL INSERT](../json-to-sql-insert-converter/) pour vos données de test.
