## Comparer deux fichiers .env

Choisissez des fichiers locaux ou collez leur contenu dans chaque panneau. Utilisez `.env.example` comme A et le fichier à vérifier comme B. **Uniquement dans A** répertorie les variables absentes de B. **Uniquement dans B** indique les clés supplémentaires à documenter éventuellement. Permutez les fichiers pour inverser la comparaison.

Par exemple, si A contient `PORT=3000` et `LOG_LEVEL=info`, et B contient `PORT=8080` et `DEBUG=false`, le rapport place `LOG_LEVEL` uniquement dans A, `DEBUG` uniquement dans B et `PORT` parmi les valeurs différentes. Une affectation vide comme `TOKEN=` compte comme variable définie.

## Qu’est-ce qui compte comme différence ?

Les noms respectent la casse. L’ordre, les commentaires et les guillemets équivalents ne changent pas le résultat. L’analyseur accepte le préfixe facultatif `export` et les valeurs entre guillemets sur plusieurs lignes. Utilisez lettres (A–Z, a–z), chiffres (0–9) et traits de soulignement pour les noms qui commencent par une lettre ou un trait de soulignement. Mettez entre guillemets une valeur contenant un `#` littéral. Si un nom apparaît deux fois, la dernière affectation est retenue. Corrigez les lignes invalides dans votre éditeur puis rechargez le fichier.

La comparaison utilise des chaînes, donc `001` diffère de `1`. Les références comme `${HOST}` restent littérales. Aucune commande shell n’est exécutée. Vérifiez les règles d’expansion et d’échappement de votre chargeur. Le [convertisseur .env](/fr/tools/env-converter/) utilise le même analyseur pour JSON et YAML.

## Partager un rapport de configuration

L’outil lit les deux entrées dans le navigateur. Les valeurs sont masquées et exclues du rapport copié. Les noms de variables peuvent révéler des services internes, vérifiez donc le rapport avant de le partager. Effacez les entrées après utilisation. Utilisez la [comparaison de texte](/fr/tools/text-diff/) pour examiner ligne par ligne les fichiers non sensibles lorsque commentaires et mise en forme comptent.
