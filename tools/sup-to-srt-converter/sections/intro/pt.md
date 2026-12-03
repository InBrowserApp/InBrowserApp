## Como converter legendas Blu-ray SUP ou PGS para SRT com OCR

1. Abra um arquivo `.sup` ou `.pgs` extraído de uma faixa de legendas Blu-ray. A ferramenta lê as imagens e os tempos de exibição no seu dispositivo.
2. Escolha o idioma do texto nas imagens e selecione **Reconhecer texto**. O navegador carrega o mecanismo de OCR e os dados do idioma e processa as imagens localmente.
3. Use **Anterior**, **Próxima** ou **Ir para a legenda** para conferir as imagens e corrigir o texto. Selecione **Baixar SRT** para salvar as legendas revisadas com os tempos originais.

## Por que as legendas PGS precisam de reconhecimento de texto?

O PGS armazena cada legenda como uma imagem de mapa de bits. As palavras aparecem na imagem, mas ela não contém os caracteres necessários para um arquivo SRT. O OCR reconhece as letras em cada imagem. Confira a ortografia, a pontuação e as quebras de linha, sobretudo em textos estilizados, placas e créditos. Se o OCR deixar alguma legenda em branco, você pode digitá-la. Ao executar o OCR novamente, a ferramenta preenche as legendas vazias e preserva o texto existente.

## O que acontece com os tempos das legendas?

O conversor usa os tempos originais de início e fim de exibição e os grava no SRT com precisão de milissegundos. Por exemplo, uma imagem exibida de `00:00:01,023` a `00:00:03,017` mantém esse intervalo no SRT exportado. O arquivo inclui apenas legendas com texto e tempo de término. O SRT armazena texto e marcações de tempo. A posição, as cores e a tipografia das imagens são descartadas na exportação.
