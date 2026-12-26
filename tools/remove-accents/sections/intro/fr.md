## Comment supprimer les accents des lettres latines

Collez une liste ou un paragraphe, puis copiez le résultat. Par exemple, `Crème brûlée, São Paulo, Hà Nội` devient `Creme brulee, Sao Paulo, Ha Noi`. La casse, la ponctuation et les sauts de ligne sont conservés. La conversion s’effectue dans votre navigateur.

Cela peut vous aider à faire correspondre des noms dans des feuilles de calcul ou à préparer des termes pour un moteur de recherche qui ignore les accents. Conservez l’orthographe d’origine pour l’affichage. Des mots distincts comme les mots espagnols `año` et `ano` peuvent devenir identiques : vérifiez les correspondances avant de fusionner des enregistrements.

## Pourquoi certaines lettres restent-elles inchangées ?

Dans Unicode, les lettres comme `ø` et `ł` ne se décomposent pas en une lettre de base et un accent. Activez les remplacements supplémentaires pour convertir `Łódź` en `Lodz` et `Straße` en `Strasse`. Cette option utilise les approximations suivantes, ainsi que leurs formes majuscules le cas échéant.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Ces remplacements ne garantissent pas une sortie ASCII. Les autres systèmes d’écriture et les émojis restent intacts. Pour créer un composant d’URL en minuscules avec des séparateurs, utilisez le [générateur de slug](../slug-generator/).

## Pourquoi deux accents identiques peuvent être stockés différemment

La lettre `é` peut être un seul caractère ou un `e` suivi d’un accent aigu combinant. L’outil utilise la décomposition canonique Unicode pour séparer les accents des lettres latines et supprimer les signes dans les deux représentations. Pour comparer les points de code sans perdre les accents, essayez le [normaliseur Unicode](../unicode-normalizer/).
