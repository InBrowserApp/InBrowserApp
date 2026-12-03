## Preparar uma lista de clipes para a pós-produção

Escolha uma EDL CMX 3600 ou um arquivo FCPXML do Final Cut Pro. Para uma EDL, selecione a taxa de quadros do projeto que gerou o arquivo. Confira a prévia e as entradas ignoradas e selecione **Baixar CSV** para compartilhar a lista de clipes com as equipes de correção de cor, som ou produção. O arquivo é processado no seu navegador.

## Entender os pontos de entrada e saída

Os pontos de entrada e saída na origem indicam qual trecho da mídia é usado. Os da linha do tempo indicam onde esse trecho aparece na edição. O ponto de saída fica logo após o último quadro. A duração é medida na linha do tempo. O CSV preserva os códigos de tempo e os nomes dos rolos da EDL. No caso do FCPXML, ele exibe códigos de tempo por quadro quando o tempo coincide com um limite de quadro na taxa declarada. Os tempos exatos em segundos ficam em colunas separadas.

## Quais elementos da edição são incluídos?

As linhas de eventos do CMX 3600 preservam os códigos de edição. A ferramenta aceita projetos do Final Cut Pro com clipes que referenciam diretamente arquivos de mídia, incluindo clipes conectados a clipes compatíveis ou a espaços vazios. Clipes compostos, multicâmera, sincronizados ou com velocidade alterada aparecem entre as entradas ignoradas quando não é possível determinar suas mídias e seus tempos. Se você tem um pacote FCPXML, abra o arquivo XML que está dentro dele. Use a lista de clipes junto com o projeto original para conferir a entrega.

[Guia da Adobe para exportar uma EDL](https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-an-edl-file.html) · [Referência da Apple sobre atributos de tempo do FCPXML](https://developer.apple.com/documentation/professional-video-applications/timing-attributes)
