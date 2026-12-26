## Effacer toutes les sorties d’un notebook Jupyter

Choisissez un fichier `.ipynb` UTF-8 au format de notebook 4. Téléchargez la copie nettoyée et ouvrez-la dans JupyterLab ou VS Code. Le fichier d’origine reste inchangé. Vous pouvez aussi vérifier la copie dans le [lecteur de notebooks](../notebook-viewer/).

Par exemple, si une cellule imprime un journal et affiche un graphique, les deux sorties disparaissent. Le code qui les a produites reste en place. Exécutez à nouveau la cellule dans un environnement adapté pour régénérer les résultats. Effacer de grands graphiques intégrés peut réduire la taille du notebook et faciliter la revue des modifications de code dans Git.

## Que change le fichier ?

Chaque cellule de code reçoit une liste `outputs` vide et un `execution_count` nul. Cela efface les résultats enregistrés, y compris les traces d’erreur, même dans les cellules repliées. L’outil supprime aussi `metadata.widgets` du notebook pour que les données de widgets interactifs enregistrées ne voyagent pas avec la copie.

L’ordre des cellules, les identifiants, le texte source, les pièces jointes et les autres métadonnées restent intacts. Vérifiez qu’ils ne contiennent pas de secrets ou de données personnelles avant le partage. Effacer les sorties n’efface pas l’historique Git. Pour un rapport conservant les graphiques visibles, [exportez le notebook d’origine en PDF](../ipynb-to-pdf-converter/).
