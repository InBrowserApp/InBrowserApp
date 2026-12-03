## Comparer les virements Stripe aux crédits bancaires

Dans Stripe, ouvrez **Rapprochement des virements** et téléchargez le CSV **Itemized** des virements automatiques. Incluez l'ID et la date du virement, l'ID de transaction de solde, la catégorie de rapport, la devise, le montant brut, les frais et le montant net. Ajoutez le jeton de référence ou l'ID de suivi du virement s'il est disponible. Exportez le relevé du même compte bancaire sur une période couvrant ces virements.

Ouvrez les deux CSV, puis associez si nécessaire les colonnes bancaires de date, de montant et de devise. Si le fichier ne comporte pas de colonne de devise, choisissez la devise du relevé. Les montants utilisent l'unité principale, par exemple `1234.56` USD ; le montant bancaire doit être positif pour une somme reçue. Vous pouvez associer une colonne de référence ou de description bancaire pour faciliter le rapprochement. Les deux fichiers restent dans votre navigateur.

Ajoutez les noms des colonnes sur la première ligne du CSV bancaire. Utilisez le point comme séparateur décimal des montants dans l’export Stripe.

## Vérifier les correspondances, frais et remboursements par virement

L'outil regroupe les lignes Stripe par ID de virement, additionne les montants nets et affiche les frais et remboursements dans cette devise. Il recherche d'abord un ID de virement, un jeton de référence ou un ID de suivi unique. Une correspondance de référence dont le montant ou la devise diffère reste dans le rapport pour vérification. Sans référence, un crédit unique de même montant et devise, situé à trois jours maximum de la date du virement Stripe, est proposé comme correspondance.

Si plusieurs crédits ou virements peuvent correspondre, consultez le relevé bancaire avant de choisir. La date du virement Stripe est une date de rapport : la banque peut enregistrer le crédit un autre jour. Si le fichier bancaire contient d'autres dépôts, ils peuvent apparaître comme crédits bancaires non rapprochés.

## Exporter les différences pour suivi

Choisissez **Exporter les différences** pour enregistrer dans un CSV les correspondances suggérées, les différences de montant ou de devise et les lignes non rapprochées. Utilisez l'ID du virement et le numéro de ligne bancaire pour retrouver chaque élément dans les fichiers d'origine. Pour les champs exportés et le calendrier des virements automatiques, consultez le [rapport de rapprochement des virements Stripe](https://docs.stripe.com/reports/payout-reconciliation).

L’écart correspond au crédit bancaire moins le montant net Stripe. Il est calculé lorsque les deux montants sont dans la même devise.
