## Vérifier un Dockerfile

Collez le Dockerfile ou sélectionnez **Ouvrir un fichier**, puis choisissez **Vérifier le Dockerfile**. Sélectionnez un problème pour accéder à sa ligne et à sa colonne. **Charger l’exemple** ouvre un Dockerfile contenant une erreur et un avertissement pour essayer la vérification. L’analyse s’effectue dans votre navigateur.

## Lire les erreurs et les avertissements

Les erreurs signalent des problèmes tels qu’une instruction `FROM` manquante, une instruction inconnue ou des arguments invalides. Par exemple, `COPY` exige une source et une destination. Les avertissements signalent notamment les instructions obsolètes comme `MAINTAINER` et les instructions répétées comme `CMD`. Gardez la bonne instruction `CMD` pour chaque étape et utilisez `LABEL` pour les métadonnées de l’image. En cas d’avertissement sur une option, vérifiez quelle version de la syntaxe Dockerfile la prend en charge. Les résultats affichent le diagnostic d’origine de l’analyseur à côté de l’explication traduite.

## Vérifier un Dockerfile à plusieurs étapes

Chaque instruction `FROM` démarre une étape de build. Si vous utilisez `AS`, donnez un nom unique à chaque étape pour qu’une référence comme `COPY --from=build` désigne l’étape voulue. Le vérificateur examine les instructions et leurs arguments dans le texte fourni. Docker peut aussi résoudre les références aux contextes de build nommés, aux images de base et aux fichiers utilisés par les instructions. [Référence Dockerfile](https://docs.docker.com/reference/dockerfile/)

## Vérifier le projet avec Docker

Exécutez `docker build --check .` depuis le répertoire du projet pour lancer les vérifications de BuildKit avec le contexte de build et la version de la syntaxe Dockerfile du projet. Pour un Dockerfile portant un autre nom, utilisez `docker build --check -f Dockerfile.dev .`. Vous pouvez ainsi repérer des problèmes liés au contexte, par exemple un fichier source exclu par `.dockerignore`. [Vérifications de build Docker](https://docs.docker.com/build/checks/)
