## Como corrigir legendas que saem de sincronia

1. Escolha um arquivo SRT ou WebVTT independente. A ferramenta preenche dois tempos atuais das legendas com base no início e no fim do arquivo. Você pode editar os tempos para usar duas falas que reconhece.
2. Em cada ponto de sincronização, encontre a mesma fala no vídeo e informe quando ela deve começar em **Tempo correto no vídeo**. Escolha dois momentos bem distantes na mesma versão do vídeo.
3. Compare os tempos na prévia e baixe as legendas corrigidas no formato original. Seu arquivo permanece no seu dispositivo.

## Exemplo de correção de um desajuste gradual

Suponha que a legenda em 00:00:10.000 deva aparecer em 00:00:11.000 no vídeo e que a legenda em 00:01:50.000 deva aparecer em 00:01:53.000. Insira esses dois pares. Uma legenda em 00:01:00.000 passará para 00:01:02.000. A mesma regra de correção vale para os tempos de início e fim. Se todas as falas estiverem deslocadas pela mesma quantidade, use essa mesma diferença nos dois pontos de sincronização.

## O que o arquivo corrigido preserva

O arquivo de saída mantém o texto original. As configurações das legendas WebVTT, os estilos e as regiões são preservados. As marcações de tempo dentro do texto são ajustadas junto com a legenda correspondente. Os trechos que ficariam antes de 00:00 são cortados. Dois pontos de sincronização corrigem um desajuste que varia de maneira regular na mesma versão do vídeo. Para abrir primeiro as legendas em outro formato ou com outra codificação, use **Conversor de legendas**. A ferramenta lê arquivos UTF-8 e arquivos UTF-16 com marca de ordem de bytes (BOM) e grava em UTF-8.
