## Comment supprimer les paramètres de suivi d’un lien

Collez une adresse HTTP ou HTTPS dans **Liens à nettoyer**. Pour traiter plusieurs URL, placez-en une par ligne. Le résultat se met à jour pendant la saisie et indique le nombre et les noms des paramètres supprimés. Sélectionnez **Copier le résultat** pour copier la liste. L’outil modifie le texte dans votre navigateur sans ouvrir les liens.

## Quels paramètres de suivi sont supprimés ?

L’outil supprime les balises de campagne courantes comme `utm_source` et `utm_campaign`, les identifiants de clic publicitaire comme `fbclid` et `gclid`, ainsi que certains identifiants de partage de sites comme YouTube, Instagram, Spotify et Bilibili. Par exemple, `https://example.com/search?q=coffee&utm_source=newsletter#results` devient `https://example.com/search?q=coffee#results`. Le terme de recherche et le fragment pointent toujours vers les mêmes résultats.

## Que reste-t-il dans une URL nettoyée ?

L’outil conserve le chemin, le fragment ainsi que l’écriture, l’encodage et l’ordre des paramètres de requête conservés. Cela comprend notamment les horodatages YouTube et les paramètres de site inconnus. Les URL comportant des champs de signature courants comme `X-Amz-Signature` ou `sig` restent intactes, car modifier la requête peut empêcher l’accès. Les adresses non prises en charge et les autres lignes non vides restent telles que saisies.
