## Lire un rapport de tests JUnit XML

Téléchargez le fichier XML produit par votre tâche d’intégration continue ou choisissez un rapport local. Maven Surefire écrit souvent les fichiers `TEST-*.xml` dans `target/surefire-reports`. Avec pytest, exécutez `pytest --junitxml=report.xml` et ouvrez le fichier obtenu. Choisissez un seul rapport UTF-8 à la fois.

Cliquez sur le compteur d’un état pour filtrer les résultats ou recherchez un test, une classe ou une suite par son nom. Dépliez les détails d’un cas de test pour lire le message, la trace de pile ou la sortie enregistrée. Copiez uniquement les informations utiles et vérifiez que les journaux ne contiennent aucun secret avant de les partager.

## Que signifient les états des tests ?

La visionneuse lit les éléments `testcase` d’une suite `testsuite` ou d’un ensemble `testsuites`, y compris les suites imbriquées. Par exemple, un cas `test_total` contenant `<failure message="Expected 42"/>` compte pour un échec. Une valeur de `0.25` pour `time` représente un quart de seconde.

- `failure` indique généralement qu’une assertion a échoué.
- `error` signale souvent une exception inattendue ou un problème de préparation du test.
- `skipped` indique que le test a été ignoré.
- Sans aucun de ces trois éléments enfants, le test est considéré comme réussi. Si plusieurs sont présents, error prime sur failure, qui prime sur skipped.

## Pourquoi les totaux diffèrent-ils du tableau de bord CI ?

Le décompte se fonde sur les cas du fichier et ignore les totaux inscrits dans les attributs des suites. Les tests de même nom sont comptés séparément. Un tableau de bord CI peut regrouper plusieurs fichiers ou tentatives. Les attributs d’état propres à un outil et les extensions de relance ne sont pas interprétés. Seules les sorties rattachées directement au cas sont affichées. Un résumé par suite ne fournit aucun résultat individuel.

Pour rechercher une entrée dans un journal de console séparé, utilisez la [visionneuse de journaux](/fr/tools/text-log-viewer/). Pour examiner la structure XML, utilisez le [convertisseur XML en JSON](/fr/tools/xml-to-json-converter/).
