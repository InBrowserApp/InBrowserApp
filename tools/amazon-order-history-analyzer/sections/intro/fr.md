## Combien ai-je dépensé sur Amazon ?

Consultez le montant brut annuel de vos commandes passées sur la boutique Amazon. Sélectionnez une année pour comparer les mois où vous avez passé commande. Changez de devise pour les consulter séparément. Le résumé indique le nombre de commandes distinctes et la commande la plus élevée de la période. Vous pouvez le copier sans les numéros de commande, les noms de produits ni les adresses.

Dans la rubrique de votre compte Amazon consacrée à la confidentialité, demandez une copie de vos données en incluant l’historique des commandes. Une fois l’archive disponible, décompressez-la et choisissez `Retail.OrderHistory.1.csv` ou `Order History.csv`. Ouvrez un seul fichier de commandes de la boutique à la fois. Le navigateur le lit sur votre appareil sans vous demander votre mot de passe Amazon.

## Pourquoi le nombre de commandes diffère-t-il du nombre de lignes ?

Une commande peut comprendre plusieurs articles. Par exemple, deux lignes avec le même `Order ID` et des montants de 12,50 et 7,50 USD comptent pour une seule commande de 20,00 USD. Une autre commande de 5,00 USD porte le total à **25,00 USD pour deux commandes**. La plus grosse commande est de 20,00 USD.

L’outil additionne une seule fois le montant de chaque ligne indiqué dans `Total Owed` ou `Total Amount`, sans le multiplier par `Quantity`. Les lignes en double sont également additionnées. Utilisez donc le fichier d’origine sans y ajouter de copies qui se recoupent. La date retenue est le jour indiqué dans `Order Date`, sans conversion de fuseau horaire.

## Quelles lignes sont prises en compte ?

Utilisez un fichier UTF-8 séparé par des virgules avec des en-têtes en anglais, un identifiant de commande, une date commençant par `YYYY-MM-DD`, un code à trois lettres dans `Currency` et un montant positif ou nul par ligne. Dans le CSV, utilisez un point décimal, quatre décimales au maximum et aucun séparateur de milliers. Le rapport compte les lignes ignorées dans l’ensemble du fichier.

Les lignes portant la mention `Canceled` ou `Cancelled` dans `Order Status` ou `Shipment Status` sont exclues. Les autres statuts, y compris les commandes en cours, sont comptabilisés si la ligne est exploitable. Si les colonnes de statut manquent ou sont traduites, des commandes annulées peuvent rester dans le calcul. Aucun rapprochement n’est effectué avec les remboursements séparés, les fichiers d’achats numériques ou les opérations bancaires. Le résultat peut différer du montant net débité sur votre carte.

Examinez les lignes dans l’[éditeur CSV](../csv-editor/) ou regroupez-les selon d’autres colonnes avec le [générateur de tableau croisé dynamique](../pivot-table-generator/).
