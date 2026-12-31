## Comment récupérer votre historique d’activités Strava ?

Sur le site de Strava, ouvrez **Paramètres → Mon compte**. Dans la section de téléchargement du compte, sélectionnez **Commencer** et demandez votre archive. Suivez le lien reçu par e-mail, décompressez l’archive et choisissez `activities.csv` dans le dossier principal. Un fichier GPX isolé ou une feuille de calcul dont les colonnes ont été renommées ne convient pas.

Le traitement du fichier s’effectue dans ce navigateur. Vous n’avez pas besoin de vous identifier ni de connecter votre compte ici. Le récapitulatif exclut les noms, les descriptions et les itinéraires des activités. Vérifiez les chiffres et les libellés des activités avant de partager une copie.

## Comparer les années et les sports

Sélectionnez une année pour voir la répartition par sport ou un sport pour comparer les années. Combinez les deux filtres pour isoler une saison de course à pied ou de vélo. L’année est celle de la date exportée, sans ajustement du fuseau horaire. Chaque ligne compte une fois, même si deux lignes décrivent la même séance.

Par exemple, une course de 5 km et une sortie à vélo de 20 km totalisent 25 km, soit environ 15,53 miles. Si vous sélectionnez uniquement la course à pied, vous obtenez 5 km. Pour examiner un parcours précis, ouvrez le fichier correspondant dans la [visionneuse de fichiers FIT](../fit-viewer/).

## Quelles mesures sont prises en compte ?

L’export standard comporte deux colonnes de distance. L’outil utilise la seconde, en mètres, pour éviter la valeur arrondie destinée à l’affichage. La durée de déplacement additionne les secondes en mouvement, hors arrêts enregistrés par Strava. Elle s’affiche au format `hh:mm:ss`. Le dénivelé positif cumule les mètres de montée sans soustraire les descentes. Les totaux sont convertis avant d’être arrondis.

Les lignes sans identifiant numérique d’activité, sans année à quatre chiffres ou sans type d’activité sont ignorées. Une mesure absente ou invalide est exclue uniquement du total correspondant. Une séance sur place peut compter comme activité sans distance. Pour mettre en relation la durée et la distance d’une seule course, utilisez le [calculateur d’allure de course](../running-pace-calculator/).
