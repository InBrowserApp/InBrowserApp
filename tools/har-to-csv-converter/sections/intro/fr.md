## Ouvrir un fichier HAR dans Excel ou Google Sheets

Ouvrez le panneau Réseau dans les outils de développement du navigateur. Rechargez la page ou répétez l’action à mesurer, puis exportez l’enregistrement au format HAR. Utilisez l’export sans données sensibles lorsqu’il est disponible. Déposez le fichier ici, vérifiez l’aperçu et téléchargez le CSV en UTF-8. Choisissez la virgule comme séparateur lors de l’import dans un tableur.

Un fichier HAR (HTTP Archive) stocke les requêtes réseau sous forme de JSON imbriqué. Chaque élément de `log.entries` devient une ligne CSV dans son ordre d’origine. Les requêtes répétées et les redirections restent distinctes. Les limites sont de 20 MiB et 20000 requêtes.

## Trouver les requêtes lentes ou volumineuses

Triez `duration_ms` par ordre décroissant pour repérer les requêtes les plus lentes. Pour comparer le trafic, additionnez les valeurs disponibles de `transfer_bytes` pour chaque `host`. Par exemple, si une requête a duré 850 ms et que `wait_ms` valait 700, l’essentiel du temps correspond à l’attente du début de la réponse.

- **Durées**. Les colonnes de phase utilisent des millisecondes. La durée TLS dans `ssl_ms` est comprise dans `connect_ms`. Additionner les deux la compte deux fois. Les requêtes peuvent se chevaucher, donc leur somme peut surestimer le temps de chargement.
- **Taille**. `body_bytes` mesure le corps de réponse enregistré et `content_bytes` sa taille décodée. `transfer_bytes` est disponible si le navigateur a enregistré `_transferSize`. Les mesures absentes et les valeurs négatives de remplacement restent vides. Zéro reste zéro.
- **État**. Un état 0 signifie qu’aucun code de réponse HTTP n’a été enregistré. Utilisez l’[Analyseur réseau HAR](../har-analyzer/) pour examiner une requête dans le graphique en cascade.

## Ce que le CSV exclut

L’export omet les en-têtes, cookies, corps de requête et de réponse, identifiants d’URL, chaînes de requête et fragments. L’hôte et le chemin ne sont renseignés que pour les URL HTTP et HTTPS valides. Les chemins peuvent encore contenir des noms ou des identifiants de compte. Vérifiez le CSV avant de le partager. Une apostrophe initiale protège le texte qu’un tableur pourrait interpréter comme une formule.

Pour partager un enregistrement au format HAR, utilisez [Nettoyage de fichiers HAR](../har-sanitizer/). Pour comparer deux chargements de page, utilisez [Comparer des fichiers HAR](../har-compare/).
