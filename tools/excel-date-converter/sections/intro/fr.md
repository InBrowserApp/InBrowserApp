## Pourquoi ma date Excel est-elle devenue un nombre ?

Excel stocke les dates sous forme de nombres de jours. Une exportation CSV ou une cellule au format numérique peut révéler cette valeur. Collez une colonne ici pour convertir chaque nombre en date et chaque date en numéro de série, puis copiez les résultats dans votre feuille. Les lignes vides sont conservées pour maintenir l’alignement et les données restent dans votre navigateur.

Dans le système **1900**, `40729` correspond à `2011-07-05`. La partie décimale indique l’heure : `40729,5` correspond à `2011-07-05 12:00:00`. Dans l’autre sens, `2011-07-05 06:00` donne `40729,25`. Les heures sont arrondies à la seconde la plus proche, sans conversion de fuseau horaire.

## Quel jeu de dates choisir ?

La plupart des classeurs utilisent **1900**, où `1` correspond à `1900-01-01`. Certains anciens classeurs Mac utilisent **1904**, où `0` correspond à `1904-01-01`. Pour une même date, les numéros de série diffèrent de **1 462 jours**. Par exemple, `2011-07-05` vaut `39267` dans le système 1904. Si les dates présentent un décalage d’environ quatre ans, vérifiez le réglage du classeur avant de modifier les données.

Pour rester compatible avec les premiers tableurs, Excel compte un jour bissextile fictif en 1900. Le numéro `59` correspond au 28 février et `61` au 1er mars. Ce convertisseur signale le jour `60` au lieu de renvoyer une date erronée.

## Comment recoller les dates dans Excel ?

Utilisez l’ordre année-mois-jour pour éviter toute ambiguïté. Saisissez les nombres sans séparateur de milliers ; le point et la virgule sont acceptés comme séparateurs décimaux. Formatez les cellules de destination en **Date** ou **Heure** pour afficher les numéros de série comme dates ou heures. Pour conserver les dates converties exactement telles qu’affichées, choisissez le format **Texte** avant le collage.

Pour les secondes écoulées depuis 1970, utilisez le [convertisseur d’horodatage Unix](/tools/unix-timestamp-converter/). Pour examiner le format d’origine des cellules, ouvrez le classeur dans la [visionneuse Excel](/tools/xlsx-viewer/).
