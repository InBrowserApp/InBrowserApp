## Que sont les formats JSONL et NDJSON ?

JSON Lines (JSONL) et NDJSON (JSON délimité par des sauts de ligne) stockent une
valeur JSON complète par ligne. Les applications écrivent généralement un objet
pour chaque entrée de journal, événement ou ligne exportée. Les tableaux,
chaînes, nombres, booléens et la valeur `null` sont aussi valides. Chaque ligne
est indépendante, ce qui permet aux programmes de lire ou d’ajouter des
enregistrements au fil de leur arrivée. Ces formats sont donc courants dans les
journaux structurés, les flux d’événements, les exports de bases de données et
les jeux de données d’apprentissage automatique.

## Comment ouvrir un fichier JSONL et y faire une recherche ?

Ouvrez un fichier local `.jsonl`, `.ndjson`, `.log` ou texte, ou déposez-le dans
la visionneuse. Vous pouvez aussi coller son contenu dans le champ Source. La
visionneuse vérifie chaque ligne dès que le contenu est disponible.
Sélectionnez un enregistrement pour voir son JSON mis en forme ou copier le
texte d’origine. La recherche parcourt les noms de champs et les valeurs tels
qu’ils figurent dans le texte source, sans tenir compte de la casse. Les
numéros de ligne restent ceux du fichier d’origine pendant la recherche et les
changements de page.

Les fichiers et le texte collé sont traités localement dans votre navigateur.

## Comment repérer et corriger les lignes NDJSON non valides ?

Sélectionnez **Erreurs uniquement** pour regrouper les lignes en erreur.
Dépliez une ligne pour consulter le message d’erreur de syntaxe et le texte
d’origine. Le numéro vous permet de retrouver la ligne dans votre éditeur.
Les enregistrements valides restent consultables pendant la correction.

Les causes fréquentes incluent un enregistrement incomplet, une clé sans
guillemets, une virgule finale ou un enregistrement réparti sur plusieurs
lignes. Utilisez du texte UTF-8 avec une seule valeur par ligne. Les fins de
ligne LF et CRLF (Windows) sont acceptées. Les lignes vides sont signalées comme
des erreurs. Un saut de ligne final est autorisé. La validation vérifie la
syntaxe JSON ligne par ligne et accepte des enregistrements aux champs
différents. La conformité à un schéma JSON relève d’une validation distincte.

## Quand utiliser le Formateur JSON ?

Utilisez le [Formateur JSON](../json-formatter/) pour un document JSON unique,
par exemple une réponse d’API mise en forme ou un tableau contenant plusieurs
objets. Utilisez cette visionneuse quand chaque ligne contient un enregistrement
distinct, sans virgules entre les lignes et sans tableau englobant.
