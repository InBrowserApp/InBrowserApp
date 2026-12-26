## Repérer les expressions répétées

Collez un brouillon ou des réponses à un sondage. Commencez par des groupes de deux mots pour repérer les paires récurrentes comme **livraison rapide**. Choisissez un mot pour obtenir la fréquence de chaque mot, ou trois à cinq pour les expressions plus longues. Le filtre recherche un mot ou une partie de mot. Téléchargez les résultats au format CSV encodé en UTF-8.

La limite est de 50 000 unités de code UTF-16. Certains caractères, dont de nombreux émojis, comptent pour deux unités.

## Comment calculer la fréquence et le pourcentage ?

Une suite de mots consécutifs est un **n-gramme**. Deux mots forment un bigramme, trois un trigramme. Le comptage avance d’un mot à la fois, ce qui permet aux groupes de se chevaucher.

Ainsi, **rouge bleu rouge bleu** contient trois paires. **rouge bleu** apparaît deux fois et **bleu rouge** une fois, soit **66,67 %** et **33,33 %**. Le dénominateur reste le nombre total d’occurrences pour la longueur choisie, même après filtrage. En cas d’égalité, les expressions suivent leur ordre de première apparition.

## Qu’est-ce qui compte comme mot ?

Le navigateur repère les mots selon la langue de la page. Les nombres comptent aussi. Un saut de ligne ou un signe de ponctuation isolé interrompt la suite. Deux réponses placées sur des lignes différentes ne forment donc jamais une expression commune. Une apostrophe à l’intérieur d’un mot peut être conservée.

Les majuscules et minuscules sont regroupées sauf si vous activez le respect de la casse. Les terminaisons différentes restent distinctes. Pour le temps de lecture et le nombre total de mots, consultez les [statistiques du texte](/fr/tools/text-statistics/). Pour visualiser les mots, utilisez le [générateur de nuages de mots](/fr/tools/word-cloud-generator/).
