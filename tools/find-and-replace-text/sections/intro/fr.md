## Comment remplacer toutes les occurrences

Collez votre texte d’origine et saisissez un mot, une phrase ou plusieurs lignes dans **Rechercher**. Saisissez le nouveau texte dans **Remplacer par**. Le nombre d’occurrences et le résultat se mettent à jour pendant la saisie. Vérifiez l’aperçu, puis copiez le résultat. Votre texte d’origine reste en place pendant vos essais.

- **Mettre à jour des liens.** Recherchez `old.example` et remplacez-le par `new.example` pour modifier le domaine d’une liste d’URL sans changer les chemins. Le point ne correspond qu’à un point.
- **Supprimer une étiquette répétée.** Recherchez `TODO: ` avec l’espace et laissez le remplacement vide. Incluez aussi le saut de ligne pour supprimer une ligne entière et son séparateur.
- **Insérer un prix.** Remplacez `[price]` par `$10`. Les crochets et signes dollar sont des caractères ordinaires. Pour insérer un saut de ligne, appuyez sur Entrée dans le champ.

## Quelles occurrences sont modifiées ?

**Respecter la casse** est activé par défaut. Désactivez-le pour remplacer `Blue` et `blue`. Les occurrences peuvent se trouver dans des mots plus longs : rechercher `blue` trouve aussi le début de `blueberry`. La recherche avance de gauche à droite sans chevauchement. Remplacer `aa` par `X` dans `aaa` donne `Xa`. L’outil ne recherche jamais à nouveau dans le texte inséré.

Pour les mots entiers, motifs ou groupes de capture, utilisez le [testeur et remplaceur d’expressions régulières](/fr/tools/regex-tester-replacer/). Pour examiner les modifications côte à côte, comparez l’original et le résultat dans [Comparaison de textes](/fr/tools/text-diff/).
