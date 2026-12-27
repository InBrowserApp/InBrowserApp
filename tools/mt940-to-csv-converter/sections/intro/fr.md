## Ouvrir un relevé MT940 dans Excel

Choisissez un relevé bancaire SWIFT MT940 en texte brut, souvent enregistré avec l’extension `.sta`, `.mt940` ou `.txt`. Vérifiez l’aperçu puis téléchargez le CSV. La conversion se fait dans le navigateur. Privilégiez l’UTF-8. Si le fichier ne se lit pas en UTF-8, l’outil essaie Windows-1252. Vérifiez les noms et les accents dans le relevé d’origine.

Importez le fichier dans Excel en sélectionnant UTF-8 et la virgule comme séparateur. Choisissez le format **Texte** pour les comptes, dates et références afin de conserver les zéros initiaux. Les montants utilisent le point décimal. Filtrez par compte et par devise avant de faire une somme.

## Lire les opérations

Chaque champ `:61:` donne une ligne. Un débit de `D12,50` devient **-12.50** et un crédit de `C25,00` devient **25.00**. L’annulation d’un débit (`RD`) porte un signe positif et celle d’un crédit (`RC`) un signe négatif. Les soldes initial et final sont exclus des opérations.

- Le champ `:25:` identifie le compte. La devise provient du solde initial.
- La date de valeur garde le format **YYMMDD** et la date de comptabilisation facultative le format **MMDD**. Le siècle ne figure pas dans le fichier.
- Le CSV conserve le code de l’opération, les références et les informations du champ `:86:`. Les codes propres à la banque restent en texte brut. Une apostrophe peut précéder les textes susceptibles d’être interprétés comme des formules par un tableur.

## Quels fichiers peut-on convertir ?

Utilisez des relevés complets avec un solde initial (`:60F:` ou `:60M:`) et un solde final (`:62F:` ou `:62M:`). La limite est de 8 Mio et 50 000 opérations. L’outil ne rapproche pas les soldes et ne traite pas les relevés intrajournaliers MT942. Conservez le relevé original pour vos contrôles.

Pour les relevés XML ISO 20022, utilisez [CAMT.053 vers CSV](/fr/tools/camt-to-csv-converter/). Pour créer un classeur Excel, utilisez [CSV vers XLSX](/fr/tools/csv-to-xlsx-converter/).
