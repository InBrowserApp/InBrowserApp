## Comment ouvrir un fichier GGUF en ligne

Sélectionnez ou déposez un fichier local `.gguf`, ou essayez l’exemple. La visionneuse lit les en-têtes GGUF v2 et v3 et affiche l’architecture déclarée, le type de fichier et le nombre d’éléments des tenseurs. Elle lit de petites portions du fichier dans votre navigateur pour vous permettre d’examiner le modèle sans charger ses poids en mémoire.

## Vérifier la quantification et les dimensions des tenseurs

Dans l’onglet **Tenseurs**, recherchez un tenseur par son nom. Chaque ligne affiche les dimensions dans l’ordre GGUF et le type GGML du tenseur, par exemple `F16`, `Q4_K` ou `Q8_0`. Le type de fichier indique la combinaison de quantifications déclarée pour le modèle. Les tenseurs peuvent avoir des types différents. Si le modèle est réparti entre plusieurs fichiers, chaque fichier affiche les tenseurs et le nombre d’éléments de la partie correspondante.

## Consulter les métadonnées GGUF

Utilisez l’onglet **Métadonnées** pour trouver la clé `general.architecture`, la longueur du contexte ou les paramètres du tokenizer. Pour les grands tableaux de métadonnées, comme les vocabulaires, la visionneuse affiche le nombre d’éléments et un court aperçu. Consultez les tableaux de tenseurs et de métadonnées pour vérifier un modèle avant de l’ouvrir dans un environnement d’exécution tel que llama.cpp ou Ollama.

[Spécification du format GGUF](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Guide GGUF de Hugging Face](https://huggingface.co/docs/hub/gguf)
