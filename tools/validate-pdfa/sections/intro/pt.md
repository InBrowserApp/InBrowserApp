## Como validar um arquivo PDF/A

Escolha ou arraste um PDF para iniciar a verificação de conformidade. O modo **Automático** usa o perfil PDF/A declarado no arquivo e aplica **PDF/A-2b** se não detectar nenhum. Se o serviço de arquivamento, o sistema de gestão documental ou o portal de envio exigir um perfil, selecione-o em **Perfil de validação**. A ferramenta verifica seu documento original localmente com veraPDF.

## O que a verificação de conformidade PDF/A avalia?

PDF/A é a família de normas ISO 19005 para a preservação de documentos PDF a longo prazo. As regras variam conforme o perfil e abrangem fontes incorporadas, gerenciamento de cores, metadados, criptografia e anexos permitidos. O resultado mostra a declaração detectada no PDF e o perfil usado na validação. A verificação avalia se o documento atende às regras do perfil que declara.

## Como interpretar os resultados e baixar um relatório

Um resultado conforme indica que o arquivo passou nas verificações que o veraPDF conseguiu executar para o perfil selecionado. Se houver falhas, comece pelas cláusulas ISO listadas. Expanda uma regra para ver exemplos de verificações com falha e onde o veraPDF encontrou cada problema. O arquivo pode deixar de atender à mesma regra em vários pontos, por exemplo em páginas ou fontes diferentes. Abra as mensagens de leitura para ver os problemas encontrados ao ler o arquivo. Baixe o relatório JSON para guardar o perfil, as contagens e os dados de diagnóstico disponíveis.

## Quais perfis PDF/A posso validar?

Você pode verificar **PDF/A-1a e 1b**, **PDF/A-2a, 2b e 2u**, **PDF/A-3a, 3b e 3u** e **PDF/A-4, 4e e 4f**. Use o perfil exato que o destinatário aceita. Se gerar uma nova cópia de arquivamento com o conversor para PDF/A relacionado, valide essa cópia antes do envio.
