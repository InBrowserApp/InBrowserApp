## Comment ouvrir un relevé CAMT.053 dans Excel ?

Sélectionnez le fichier **XML CAMT.053** fourni par votre banque ou essayez le relevé de démonstration. Vérifiez le compte, les dates et les montants dans l’aperçu, puis téléchargez le CSV. Dans Excel, choisissez l’encodage UTF-8 et la virgule comme séparateur. Importez les numéros de compte et les références au format **Texte** pour conserver les zéros initiaux. Pour les montants, choisissez des paramètres régionaux qui reconnaissent le point décimal, par exemple l’anglais américain.

## Quelles opérations figurent dans le CSV ?

Chaque écriture bancaire (`Ntry`) occupe une ligne. Un crédit de 1 250,00 EUR apparaît sous la forme **1250.00** et un débit de 48,75 EUR sous la forme **-48.75**. La devise figure dans une colonne distincte. Filtrez par compte, devise et statut avant de faire la somme. Les soldes d’ouverture et de clôture sont exclus.

Un paiement groupé peut réunir plusieurs opérations dans une seule écriture. Le total bancaire apparaît une seule fois. Les noms et motifs disponibles sont regroupés sur la même ligne. La date de comptabilisation indique quand la banque a enregistré l’écriture. La date de valeur sert au calcul des intérêts.

## Quels fichiers sont acceptés ?

Utilisez un relevé ISO 20022 non compressé, encodé en UTF-8 et contenant le message `BkToCstmrStmt`. Les rapports CAMT.052, les notifications CAMT.054 et les ordres de paiement sont des messages différents. Le CSV fournit un résumé. Conservez le XML pour le rapprochement bancaire et les détails propres à votre banque.

Pour les autres formats bancaires, essayez [OFX vers Excel](../ofx-to-excel/) ou [QIF vers CSV](../qif-to-csv-converter/).
