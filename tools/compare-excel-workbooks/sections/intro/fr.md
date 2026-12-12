## Comment comparer deux classeurs Excel

Choisissez l’ancien fichier sous **Classeur d’origine** et la version récente sous **Classeur mis à jour**. La comparaison démarre automatiquement. Elle examine les feuilles de même nom, y compris les feuilles masquées, et compare les cellules de même adresse. Vous pouvez utiliser des fichiers XLSX et XLSM sans les envoyer sur un serveur.

Filtrez le rapport par feuille ou par type de modification. Sélectionnez **Télécharger le rapport CSV complet** pour exporter toutes les différences, y compris celles qui ne correspondent pas aux filtres actuels. Le CSV sépare les formules des valeurs enregistrées et fait précéder le texte des formules d’une apostrophe pour que les tableurs le lisent comme du texte.

## Repérer une modification de formule même si le total est identique

Essayez l’exemple de budget. Dans `Budget!B4`, la formule d’origine est `=SUM(B2:B3)` et la formule mise à jour est `=B2+B3`. Les deux renvoient `1500`, mais la formule a changé. Si une formule reste identique alors que son résultat enregistré change, le rapport indique une modification de valeur. Une cellule présentant les deux changements n’est comptée qu’une fois, comme modification de formule.

Les fichiers Excel peuvent contenir un résultat enregistré lors du dernier calcul. Cet outil lit ce résultat sans recalculer les formules. Si un résultat manque ou n’est plus à jour, recalculez et enregistrez les classeurs dans Excel avant de les comparer à nouveau. Lorsqu’Excel stocke une formule une seule fois pour une plage de cellules, du texte comme `"Q1"` dans la formule peut être pris pour une référence de cellule. Vérifiez dans Excel les changements inattendus de ces formules partagées.

## Que se passe-t-il lorsque des lignes ou des feuilles sont déplacées ?

L’ordre des feuilles n’a pas d’importance. Une feuille renommée apparaît comme une feuille supprimée et une feuille ajoutée. Chacune est indiquée une fois. L’outil compare les cellules uniquement dans les feuilles présentes dans les deux fichiers. L’insertion d’une ligne peut modifier de nombreuses adresses. Pour un tableau trié différemment dans chaque fichier, utilisez [Comparer des fichiers Excel et CSV](../compare-excel-csv/) pour associer les enregistrements par identifiant.

## Que couvre la comparaison ?

Le rapport compare les valeurs stockées et leurs types, notamment les nombres et le texte, ainsi que les expressions des formules. Dans l’aperçu, les guillemets distinguent le texte des nombres. Les dates apparaissent sous forme de numéros de série Excel sous-jacents. La mise en forme, les graphiques, les commentaires, les macros, la visibilité des feuilles et les modifications de disposition ne sont pas comparés. Les fichiers protégés par mot de passe doivent d’abord être déverrouillés. Ouvrez l’une des versions dans la [Visionneuse XLSX](../xlsx-viewer/) pour examiner sa disposition.
