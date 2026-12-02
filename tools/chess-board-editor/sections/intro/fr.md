## Composer une position d’échecs et copier sa notation FEN

Ouvrez **Modifier la position** pour placer des pièces, modifier la position actuelle ou partir d’un échiquier vide. Choisissez le camp au trait et définissez les droits de roque lorsque le roi et la tour occupent leurs cases de départ. Copiez la FEN pour préparer un exercice, une leçon ou une analyse. Pour reprendre une position issue d’un autre outil, collez sa notation FEN et sélectionnez **Charger la FEN**.

La FEN (notation Forsyth–Edwards) décrit une seule position. Ses six champs indiquent la disposition des pièces, le camp au trait, les droits de roque, la case cible de la prise en passant, le compteur de demi-coups et le numéro du coup complet. L’exemple suivant correspond à la position après `1. e4` des Blancs depuis la position initiale.

```text
rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1
```

## Rejouer, noter et modifier une partie au format PGN

Dans **Partie**, collez un PGN ou ouvrez un fichier `.pgn`. Sélectionnez un coup dans la liste ou utilisez les boutons de navigation pour rejouer la ligne principale. Vous pouvez modifier les balises, les commentaires et les coups dans le texte PGN, puis le recharger pour vérifier vos changements. L’exportation conserve le texte source, y compris les commentaires et les variantes.

Pour noter une partie, sélectionnez une pièce puis une case de destination en surbrillance. Vous pouvez ajouter des coups à la fin de la ligne principale. Pour noter une partie depuis une FEN personnalisée, chargez-la dans **Modifier la position**, puis sélectionnez **Jouer depuis cette position**. Copiez la partie ou sélectionnez **Télécharger le PGN** pour l’enregistrer dans un fichier `.pgn`.

## Quand utiliser la FEN ou le PGN ?

La FEN sert à partager une seule position sur l’échiquier. Le PGN (Portable Game Notation) permet de transmettre la suite des coups, avec des renseignements facultatifs comme les noms des joueurs et les commentaires. L’éditeur traite une partie d’échecs standard à la fois. Les positions et les fichiers sont traités dans votre navigateur.
