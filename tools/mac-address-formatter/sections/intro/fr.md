## Convertir les adresses MAC entre formats

Collez une adresse MAC de 48 bits par ligne. Vous pouvez mélanger les formats d’une ligne à l’autre. Choisissez un format de sortie et passez en minuscules si nécessaire. Copiez la colonne formatée dans un tableur ou téléchargez un fichier texte. La liste reste dans votre navigateur.

Par exemple, un export d’inventaire Windows peut afficher `00-00-5E-00-53-AB`, tandis qu’un commutateur Cisco indique la même adresse sous la forme `0000.5e00.53ab`. Pour comparer les deux listes, appliquez-leur le même format et utilisez le [comparateur de listes](../list-comparer/).

## Quatre façons d’écrire la même adresse

- Les **deux-points** séparent six octets, comme dans `00:00:5E:00:53:AB`.
- Les **tirets** séparent aussi les octets, comme dans `00-00-5E-00-53-AB`.
- Les **points Cisco** séparent trois groupes de quatre caractères, comme dans `0000.5E00.53AB`.
- Le format **hexadécimal sans séparateur** utilise les 12 caractères, comme dans `00005E0053AB`.

Modifier les séparateurs ou la casse conserve les 48 bits. Les zéros initiaux, les doublons et l’ordre des lignes non vides sont préservés. Formatez les cellules du tableur en texte avant de coller les données pour éviter leur conversion automatique en nombres.

## Pourquoi une ligne est-elle invalide ?

Utilisez les chiffres `0–9` et les lettres `A–F` ou `a–f`. Vérifiez les zéros manquants, les séparateurs mélangés et les colonnes supplémentaires. Un préfixe de fabricant ou un identifiant de 64 bits n’est pas une adresse complète de 48 bits. Sélectionnez la première ligne invalide pour la corriger avant l’export. Chaque lot peut contenir jusqu’à 5 000 adresses et 100 000 caractères.

L’outil vérifie uniquement la syntaxe. Il ne vérifie pas à qui appartient l’appareil et ne modifie pas les paramètres réseau. Pour vérifier un préfixe enregistré, utilisez la [recherche d’adresses MAC](../mac-address-lookup/).
