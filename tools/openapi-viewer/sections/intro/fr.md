## Consulter une documentation OpenAPI depuis un fichier local

Ouvrez votre fichier OpenAPI en YAML ou JSON, ou collez son contenu et choisissez **Afficher la documentation**. La visionneuse transforme les documents OpenAPI 3.0 et 3.1 en une documentation que vous pouvez parcourir et dans laquelle vous pouvez effectuer des recherches. Elle vous permet de vérifier un contrat d’API en cours de développement, de relire une spécification que vous avez reçue ou de retrouver les champs acceptés par un point de terminaison. Le document reste dans votre navigateur.

## Vérifier ce qu’un point de terminaison accepte et renvoie

Choisissez **Ouvrir l’exemple**, puis sélectionnez `GET /books/{id}`. La section **Paramètres** indique que `id` est obligatoire dans le chemin. Dans **Réponses**, dépliez la réponse `200` et sélectionnez `Book` pour consulter le schéma réutilisable. Pour voir une opération d’écriture, sélectionnez `POST /books`. La section **Corps de la requête** affiche le type de contenu, le schéma et les exemples fournis dans la spécification.

## Ouvrir une spécification répartie sur plusieurs fichiers

La visionneuse suit les références internes au document, par exemple `#/components/schemas/Book`. Si une référence pointe vers un autre fichier ou une URL, regroupez les fichiers dans un seul document OpenAPI, puis ouvrez cette version. Les parties de la spécification déjà présentes dans le document restent consultables.
