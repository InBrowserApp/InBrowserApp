## Comment vérifier les signatures numériques d’un PDF

Choisissez un PDF que vous avez reçu, par exemple un contrat, une facture ou un rapport. La vérification démarre automatiquement et affiche un résultat pour chaque signature numérique ou horodatage du document. Le PDF reste dans votre navigateur. Choisissez **Essayer un PDF signé** pour voir comment une signature par certificat s’affiche dans les résultats.

## Comprendre le résultat du contrôle d’intégrité

**Intégrité du contenu signé confirmée** signifie que la signature cryptographique correspond au PDF actuel. Le résultat **Modifications après signature** indique que la signature correspond à une version signée antérieure et que le fichier contient des données ajoutées depuis. Une autre signature, la modification d’un formulaire ou l’ajout de données de validation peut créer une nouvelle version. Si le document a été signé plusieurs fois, vérifiez le résultat de chaque signature.

**La signature ne correspond pas** signifie que le contrôle d’intégrité a échoué pour les octets signés ou les données de signature. D’autres résultats signalent une signature non prise en charge ou des données de vérification manquantes. Si le message **Aucune signature numérique trouvée** s’affiche, le PDF peut tout de même contenir l’image visible d’une signature ou un champ de signature vide.

## Consulter le certificat de signature et son empreinte

Ouvrez **Détails de la signature** pour consulter le titulaire et l’émetteur du certificat, ses dates de validité et son empreinte SHA-256 lorsqu’ils sont disponibles. Ces données proviennent du certificat inclus dans le fichier signé. Vous pouvez comparer son empreinte à celle d’un certificat obtenu auprès d’une source de confiance. Pour confirmer l’identité du titulaire et vérifier le statut de révocation du certificat, suivez la procédure de vérification de votre organisation. L’heure de signature enregistrée dans le PDF peut provenir de l’horloge du signataire.

## Quels formats de signature PDF peut-on vérifier ?

L’outil vérifie les signatures détachées CMS ou PKCS#7, les signatures PAdES au format `ETSI.CAdES.detached` et les horodatages de document selon la RFC 3161. Un horodatage associe une version du PDF à l’heure enregistrée par un service d’horodatage. La confiance accordée au certificat et son statut de révocation nécessitent une vérification distincte.
