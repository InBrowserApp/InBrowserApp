## Créer un organigramme à partir d’Excel ou de Google Sheets

Préparez les colonnes **nom**, **responsable** et **intitulé du poste**, dans cet ordre. La dernière est facultative. Copiez les cellules sans les en-têtes de colonnes et collez-les à la place de l’exemple. L’organigramme se met à jour dans votre navigateur. Vous pouvez aussi saisir les lignes en séparant les champs par des virgules. L’outil traite les noms localement.

Commencez par exemple par `Alex,,Directeur`. Le champ vide entre les deux virgules place Alex au sommet de l’organigramme. Sur les lignes suivantes, ajoutez `Sam,Alex,Responsable des ventes`, puis `Kim,Sam,Chargé de clientèle`. Kim dépend de Sam, qui dépend à son tour d’Alex. Si un champ CSV contient une virgule, placez-le entre guillemets doubles comme dans `"Lee, Sam",Alex,Ventes`.

## Rattacher chaque personne à son responsable

Chaque responsable doit avoir sa propre ligne. Son nom doit être écrit exactement de la même façon partout, majuscules et minuscules comprises. Vous pouvez placer les responsables après les membres de leur équipe. Les personnes qui dépendent du même responsable apparaissent dans l’ordre de saisie.

Si deux personnes portent le même nom, ajoutez un nom de famille ou un matricule pour les distinguer. Reprenez cette désignation partout où la personne figure comme responsable. Laissez une seule case vide dans la colonne des responsables. Une seule personne se trouve au sommet de l’organigramme. Les liens hiérarchiques ne peuvent pas former de boucle et une même personne ne peut pas avoir deux responsables.

## Choisir entre PNG et SVG

Utilisez le format PNG pour une diapositive ou un message. Le format SVG reste net à l’agrandissement et convient à l’impression d’un organigramme très large. Sélectionnez **Taille réelle** pour lire les petits caractères. Les deux formats incluent l’organigramme entier, même les branches qui dépassent du cadre de l’aperçu.

Utilisez l’[Éditeur CSV](/fr/tools/csv-editor/) pour préparer la liste des membres de l’équipe. Pour représenter plusieurs liens hiérarchiques par personne, utilisez l’outil [Aperçu Mermaid](/fr/tools/mermaid-previewer/).
