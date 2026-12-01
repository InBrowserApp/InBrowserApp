## Verificar reprodução e gravação neste navegador

Abra **Vídeo** ou **Áudio** para comparar formatos de mídia comuns. Cada linha mostra o tipo MIME exato usado nas verificações. **Reprodução** consulta o reprodutor de mídia HTML do navegador para saber se ele consegue reproduzir a combinação. **Gravação** consulta o MediaRecorder para saber se ele aceita a mesma combinação como formato de saída. O teste consulta o navegador neste dispositivo sem carregar um vídeo, abrir um arquivo ou solicitar acesso à câmera ou ao microfone.

Por exemplo, um navegador pode reproduzir áudio MP3 e gravar em WebM com Opus. Se estiver escolhendo um formato para um recurso de gravação na web, compare a coluna **Gravação** nos navegadores que precisa atender. Se um arquivo não abrir, comece por **Reprodução**.

## Verificar um contêiner e um codec específicos

Um contêiner como MP4 ou WebM pode conter diferentes faixas de vídeo e áudio. O parâmetro opcional `codecs` descreve essas faixas com mais precisão do que a extensão do arquivo. Para verificar um WebM com vídeo VP9 e áudio Opus, digite `video/webm; codecs="vp9,opus"` em **Verificar um tipo MIME** e selecione **Verificar**. Para identificar as faixas de um arquivo existente, use o [Visualizador de informações de mídia](../media-info-viewer/).

## Interpretar os resultados

- **Provável** significa que o navegador espera conseguir reproduzir o tipo especificado. **Incerto** significa que ele precisa de mais informações, normalmente sobre as faixas ou o perfil do codec.
- **Compatível** na coluna **Gravação** significa que o MediaRecorder informa que consegue produzir o formato especificado. **Indisponível** significa que o navegador não oferece a verificação de gravação.
- **Incompatível** significa que o navegador informa que não aceita o tipo MIME solicitado naquela coluna. Confira a grafia e a lista de codecs ao inserir um tipo personalizado.

A resposta do navegador vale para o tipo mostrado. A verificação de gravação pode reconhecer um codec sem conferir todos os detalhes do perfil ou do nível. O perfil exato do codec, a resolução, a profundidade de bits, o sistema operacional e o hardware disponível podem afetar, na prática, a reprodução de um arquivo ou a gravação. Se um arquivo de tipo compatível apresentar problemas, confira as faixas e tente reproduzi-lo no navegador e no dispositivo de destino.
