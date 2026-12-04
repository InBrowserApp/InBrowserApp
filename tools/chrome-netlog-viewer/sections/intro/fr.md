## Exporter un NetLog de Chrome

Dans Chrome, ouvrez `chrome://net-export`, choisissez **Start Logging to Disk**, puis reproduisez le problème réseau. Arrêtez l’enregistrement pour finaliser le fichier JSON. Ouvrez ce fichier ici, ou essayez l’exemple pour voir une erreur DNS, une connexion refusée et une erreur HTTP. La visionneuse lit l’export dans votre navigateur.

## Trouver les échecs DNS, de connexion et de requête

Chrome associe les événements liés à une même source. Filtrez les **Sources** par **Requêtes**, **DNS** ou **Connexions**, puis recherchez une URL, un hôte ou un nom d’erreur. Activez **Échecs uniquement** pour trouver les sources avec des erreurs réseau de Chrome ou des réponses HTTP de statut 4xx ou 5xx. Les noms des erreurs Chrome proviennent de l’export lorsqu’ils sont disponibles.

## Suivre les événements d’une source

Ouvrez une source pour lire ses événements dans l’ordre de capture. Les temps sont affichés en millisecondes depuis le début du journal. Développez les **Paramètres** pour examiner les champs enregistrés, ou suivez une source associée lorsque Chrome a enregistré un lien. La visionneuse accepte les exports JSON NetLog complets jusqu’à 100 Mio. Le mode d’enregistrement par défaut de Chrome suffit pour la plupart des vérifications DNS et de connexion.
