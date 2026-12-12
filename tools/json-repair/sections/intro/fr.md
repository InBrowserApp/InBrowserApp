## Comment corriger du JSON invalide

Collez le texte ou ouvrez un fichier UTF-8, puis sélectionnez **Réparer le JSON**. Comparez le résultat à votre entrée. Activez **Afficher les modifications** pour voir les ajouts soulignés et les suppressions barrées. **Copier le JSON** et **Télécharger le JSON** utilisent toujours le résultat propre, même lorsque la comparaison est affichée. La réparation s’effectue localement dans votre navigateur.

## Quelles erreurs JSON peuvent être réparées ?

Par exemple, `{name: 'Ada', active: True,}` devient `{"name": "Ada", "active": true}`. L’outil met les clés entre guillemets, remplace les guillemets simples par des doubles, convertit le booléen et supprime la dernière virgule. Il peut aussi supprimer les commentaires et les délimiteurs de blocs de code Markdown, insérer les virgules manquantes et fermer certains tableaux ou objets incomplets.

Si une réponse d’API s’interrompt au milieu d’un tableau, un crochet fermant peut la rendre à nouveau valide. Cela ne permet pas de récupérer les enregistrements manquants. Vérifiez le dernier élément par rapport à la source avant d’importer le résultat. Si un numéro de ligne et de colonne apparaît, vérifiez cet endroit et la valeur précédente dans l’original, puis réessayez.

## La réparation modifiera-t-elle mes données ?

Un JSON valide reste inchangé. Un nombre comme `9007199254740993` conserve ses chiffres, car l’outil renvoie le texte au lieu de le reconstruire à partir de nombres JavaScript. D’autres applications peuvent arrondir les grands identifiants lors de la lecture du fichier.

Pour une entrée invalide, [jsonrepair](https://github.com/josdejong/jsonrepair) déduit une correction possible. L’outil vérifie que le résultat peut être analysé comme du JSON. Une chaîne est aussi un JSON valide et une clé répétée peut passer cette vérification. Examinez les valeurs et la structure avant de les utiliser. Si un système exige des champs ou des types précis, validez le résultat avec son JSON Schema.
