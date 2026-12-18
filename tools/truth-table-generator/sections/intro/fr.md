## Générer une table de vérité à partir d’une formule

Saisissez une expression avec des lettres isolées de A à Z. Majuscules et minuscules désignent la même variable. Le générateur énumère les combinaisons avec des colonnes alphabétiques, `0` pour faux et `1` pour vrai. Avec n variables distinctes, il y a 2ⁿ lignes : trois variables donnent huit lignes.

Par exemple, `P → Q` n’est faux que lorsque P est vrai et Q faux. Chargez l’exemple `(P → Q) ↔ (¬P ∨ Q)`. Les deux côtés correspondent à chaque ligne : le résultat est toujours vrai. Affichez les colonnes intermédiaires pour les comparer. Copiez les colonnes visibles sous forme de texte séparé par des tabulations pour les coller dans un tableur.

## Opérateurs logiques et ordre d’évaluation

Utilisez les boutons ou les raccourcis suivants, classés par priorité décroissante.

- **Négation** — `¬`, `!`, `~` ou `NOT` inverse la valeur de vérité.
- **Conjonction** — `∧`, `&`, `&&` ou `AND` exige deux entrées vraies.
- **OU exclusif** — `⊕`, `^` ou `XOR` est vrai lorsque les entrées diffèrent.
- **Disjonction** — `∨`, `|`, `||` ou `OR` exige au moins une entrée vraie.
- **Implication** — `→`, `->` ou `=>` n’est fausse que si la prémisse est vraie et la conclusion fausse.
- **Équivalence** — `↔`, `<->`, `<=>` ou `IFF` est vraie lorsque les deux valeurs correspondent.

Les parenthèses modifient l’ordre. L’implication s’associe à droite : `P → Q → R` signifie `P → (Q → R)`. Séparez les opérateurs écrits des lettres par des espaces. Écrivez `A AND B` plutôt que `AB`.

## Lire le résultat

Une **tautologie** comme `P ∨ ¬P` est toujours vraie. Une **contradiction** comme `P ∧ ¬P` est toujours fausse. Une **contingence** comme `P ⊕ Q` contient des lignes vraies et fausses.

Si vous avez déjà les valeurs de sortie et souhaitez simplifier l’expression, utilisez le [solveur de tableaux de Karnaugh](/fr/tools/karnaugh-map-solver/). Pour tester un circuit avec portes et interrupteurs, essayez le [simulateur de circuits logiques](/fr/tools/logic-circuit-simulator/).
