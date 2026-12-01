## Valider un document XML avec un schéma XSD

Collez le document XML et son fichier de schéma principal (XML Schema Definition ou XSD), ou ouvrez les fichiers UTF-8 depuis votre appareil. Sélectionnez **Valider le XML** pour vérifier que les éléments, les attributs, les types de données et les espaces de noms sont conformes au schéma. La validation s’effectue dans votre navigateur.

## Lire les erreurs de validation

Les résultats distinguent un document XML mal formé, un schéma impossible à charger et un document qui enfreint une règle du schéma. Lorsqu’ils sont disponibles, le numéro de ligne et le chemin XML vous aident à retrouver l’élément concerné. Chargez l’exemple et remplacez `49.50` par `unknown` pour voir le résultat quand le schéma attend un nombre décimal.

## Inclure et importer des schémas

Le validateur prend en charge XSD 1.0. Si le schéma principal référence un autre fichier via `xs:include` ou `xs:import`, développez **Schémas inclus ou importés** et ajoutez les fichiers référencés. Dans le schéma, utilisez un nom relatif comme `types.xsd` pour désigner un fichier dans le même dossier. Le validateur résout les références à partir des fichiers que vous ajoutez.
