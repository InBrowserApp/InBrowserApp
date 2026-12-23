## Générer du texte à partir de lignes CSV

Collez une plage de tableur ou ouvrez un fichier CSV ou TSV UTF-8. Placez les noms de colonnes sur la première ligne. Rédigez votre message et sélectionnez une colonne pour insérer son champ au curseur. Chaque ligne remplit une fois le même modèle, dans l’ordre d’origine.

Par exemple, commencez par ce tableau.

```csv
Name,Order
Mina,0042
Alex,0075
```

Avec `Bonjour {{Name}}, votre commande {{Order}} est prête.`, le premier message est **Bonjour Mina, votre commande 0042 est prête.** Le suivant utilise Alex et 0075. Choisissez une ligne vide entre les avis ou un simple saut de ligne pour une liste de produits. Copiez les résultats ou téléchargez un fichier TXT.

## Fonctionnement des champs

Les noms de colonnes respectent la casse. Les espaces autour d’un nom sont supprimés. Les espaces internes sont autorisés, comme dans `{{First name}}`. Gardez des en-têtes uniques sans accolades ni sauts de ligne. Les cellules vides n’insèrent rien. Les valeurs restent du texte : les zéros initiaux sont conservés et une valeur contenant un autre champ n’est jamais développée à nouveau.

Entourez de guillemets les cellules CSV contenant des virgules ou des sauts de ligne. Les lignes vides entre enregistrements sont ignorées. Si les colonnes semblent incorrectes, vérifiez le séparateur ou corrigez les données dans l’[éditeur CSV](/fr/tools/csv-editor/).

## Publipostage en texte brut

Utilisez cet outil pour des rappels, descriptions de catalogue ou listes de référence. Le traitement reste dans le navigateur. L’outil n’envoie pas de messages et n’exécute pas de code de modèle. Vérifiez le résultat avant de le partager. Pour créer un document mis en forme distinct par ligne, utilisez l’[outil de remplissage de modèles Word](/fr/tools/word-template-filler/).
