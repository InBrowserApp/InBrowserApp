## Comparer l’activité réseau avant et après une mise en production

Comparez deux exports au format HTTP Archive (HAR) pour voir ce qui change lors du chargement de la même page ou de la répétition de la même action. Repérez les requêtes supplémentaires après un déploiement, les appels d’API plus lents ou les nouvelles ressources qui augmentent le volume de données transférées. Les deux captures sont lues dans votre navigateur.

## Enregistrer deux fichiers HAR

1. Ouvrez les outils de développement de votre navigateur et accédez au panneau **Réseau**. Effacez la liste des requêtes, puis rechargez la page ou répétez l’action à mesurer.
2. Exportez le journal réseau dans un fichier HAR. Dans Chrome, utilisez **Exporter au format HAR (nettoyé)**.
3. Recommencez après la modification avec les mêmes réglages de cache et de limitation du débit. Chargez la capture d’origine dans **Avant**, puis la seconde dans **Après**.

## Interpréter la comparaison

Les requêtes sont associées selon leur méthode HTTP et leur URL complète, paramètres de requête compris. Lorsqu’une même requête apparaît plusieurs fois, la première occurrence est associée à la première de l’autre capture, puis la deuxième à la deuxième, et ainsi de suite. Si le nom d’un fichier de ressource ou les paramètres de son URL changent, la nouvelle requête apparaît comme un ajout et l’ancienne comme une suppression.

Chaque ligne affiche la durée, la taille transférée de la réponse et le statut HTTP avant et après la modification. Une durée passant de 120 ms à 340 ms s’affiche sous la forme +220 ms. Le tri **Plus fort ralentissement** place en tête les plus fortes hausses de durée. Le tri **Plus forte hausse de la taille transférée** fait ressortir les réponses dont le volume transféré a le plus augmenté. Si la taille transférée est enregistrée, cette valeur est utilisée. Sinon, elle est calculée à partir de la taille des en-têtes et du corps de la réponse. Un tiret signifie que la valeur est indisponible ou que la requête est absente.

Plusieurs requêtes peuvent se chevaucher. Comparez des captures effectuées en suivant le même scénario et recommencez la mesure si le cache, les conditions réseau ou le trafic en arrière-plan peuvent expliquer un écart.
