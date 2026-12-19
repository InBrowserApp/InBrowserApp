## Comment résoudre un triangle

Saisissez trois mesures et laissez vides les champs inconnus. Associez chaque côté en minuscule à l’angle opposé en majuscule. Le côté `a` relie les sommets B et C : il est donc opposé à l’angle A. Utilisez une seule unité pour tous les côtés. Des longueurs en centimètres donnent un périmètre en centimètres et une aire en centimètres carrés.

- **SSS** donne trois côtés. Pour les côtés 3, 4 et 5, le plus grand angle vaut 90°, le périmètre 12 et l’aire 6.
- **SAS** donne deux côtés et leur angle compris. Les côtés `b` et `c` se rejoignent en A. La loi des cosinus donne `a² = b² + c² − 2bc cos A`.
- **ASA ou AAS** donne deux angles et un côté. Soustrayez les angles de 180° pour trouver le troisième, puis utilisez la loi des sinus, `a / sin A = b / sin B = c / sin C`.

## Pourquoi SSA peut-il donner deux réponses ?

Avec deux côtés et un angle opposé à l’un d’eux, le sommet restant peut parfois occuper deux positions. Essayez `a = 7`, `b = 10` et `A = 30°`. La hauteur de C à la droite passant par A et B vaut `10 × sin 30° = 5`. Le côté a est plus long que cette hauteur mais plus court que b. Les deux longueurs possibles de c sont environ 13,56 et 3,76.

Gardez b et A fixes. Si a vaut 5, on obtient un triangle rectangle. Une valeur inférieure à 5 laisse un espace et aucun triangle ne se ferme. Si l’angle connu est obtus, son côté opposé doit être le plus long.

## Vérifier l’aire et le périmètre

Le périmètre est `a + b + c`. Avec deux côtés et leur angle compris, l’aire est `bc sin A / 2`. Les résultats sont arrondis séparément : la somme des angles affichés peut donc être légèrement supérieure ou inférieure à 180°.

Si un angle est déjà connu comme égal à 90°, le [calculateur de triangle rectangle](/fr/tools/right-triangle-calculator/) ne demande que deux mesures supplémentaires. Si vous connaissez la base et la hauteur perpendiculaire, utilisez le [calculateur d’aire](/fr/tools/area-calculator/).
