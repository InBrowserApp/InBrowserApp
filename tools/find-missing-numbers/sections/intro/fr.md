## Comment repérer les trous dans une colonne ?

Collez jusqu’à 100 000 valeurs Excel sans en-tête, dans un ordre quelconque. Utilisez des entiers positifs ou nuls de 30 chiffres maximum, sans préfixe ni séparateur de milliers. La virgule sépare les valeurs, donc écrivez mille sous la forme `1000`. La vérification avance de un en un du minimum au maximum inclus. **Début** et **Fin** peuvent élargir cet intervalle, sans exclure de valeur. Une borne vide est déduite de la liste.

## Exemple avec un numéro de facture en double

Dans `0012, 0010, 0012, 0015`, il manque `0011`, `0013`, `0014`. Le second `0012` est ignoré. Si vous indiquez `0009` comme début, ce numéro s’ajoute au résultat. Les zéros initiaux sont conservés si les numéros ont tous la même longueur et si au moins un a été complété par des zéros.

Copiez un numéro par ligne ou regroupez les numéros consécutifs en plages comme `0013–0014`. Au-delà de 50 000 numéros manquants, le regroupement est automatique. Avant de coller, passez la colonne au format texte pour préserver les zéros initiaux et les identifiants longs.

## Manque-t-il forcément une facture ?

Vérifiez les originaux. Un numéro peut être réservé ou une facture annulée. En cas de lettres ou de sauts prévus, utilisez le [comparateur de listes](../list-comparer/) avec la liste de référence complète. Pour un pas constant différent de un, utilisez la [calculatrice de suites](../sequence-calculator/).
