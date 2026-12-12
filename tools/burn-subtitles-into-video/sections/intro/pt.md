## Como incorporar um ficheiro SRT ou WebVTT num vídeo

Escolha um vídeo MP4 ou WebM e o respetivo ficheiro `.srt` ou `.vtt`. Selecione **Ir para a primeira legenda** para verificar o texto e depois reproduza ou percorra a pré-visualização para verificar a sincronização. Ajuste o **Tamanho do texto** e a **Posição**. Selecione **Incorporar legendas no vídeo**, aguarde a exportação e descarregue o novo ficheiro. Os ficheiros originais permanecem inalterados.

Por exemplo, uma legenda que começa em `00:00:02,000` e termina em `00:00:05,000` aparece aos dois segundos e desaparece aos cinco. Se o nome de quem fala já aparecer na parte inferior da imagem, escolha **Em cima** para o manter visível.

## Legendas incorporadas ou faixa de legendas separada?

As legendas incorporadas passam a fazer parte da imagem. Permanecem visíveis se uma plataforma social remover as faixas de legendas ou se alguém vir o vídeo sem som. Quem vê não pode desativá-las, mudar de idioma ou alterar o seu tamanho. Guarde o vídeo e o ficheiro de legendas originais caso precise de outra versão mais tarde.

Se ainda precisar de transcrever a fala ou quiser legendas que possam ser ativadas e desativadas, use o [Gerador de legendas para vídeo](../video-subtitle-generator/). Para outros formatos, use o [Conversor de legendas](../subtitle-converter/). Se as legendas perderem gradualmente a sincronização, corrija-as com [Sincronizar legendas](../subtitle-drift-fixer/) antes de exportar.

## Apresentação do texto, som e qualidade do vídeo

A pré-visualização e a exportação usam o mesmo texto branco sobre fundo escuro. As linhas longas passam para a linha seguinte e as legendas sobrepostas aparecem juntas. A ferramenta usa o texto e os tempos do ficheiro de legendas. Tipos de letra, cores, animações e instruções de posicionamento personalizados são ignorados. Os caracteres disponíveis dependem dos tipos de letra do dispositivo.

A exportação volta a codificar a imagem e mantém o áudio no mesmo formato de contentor, MP4 ou WebM. O tamanho do ficheiro e a qualidade da imagem podem mudar. O processamento é local e depende dos codecs suportados pelo navegador e da memória disponível. Mantenha este separador aberto até a transferência estar pronta.
