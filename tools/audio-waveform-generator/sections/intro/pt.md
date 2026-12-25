## Como transformar um áudio em uma imagem da forma de onda

Escolha uma gravação ou teste o som de exemplo. O estilo **Contínuo** mostra o contorno em detalhes. O estilo **Barras** simplifica o desenho para imagens pequenas. Ajuste as dimensões da imagem e a cor da onda. Deixe o fundo transparente para sobrepor a onda a uma foto ou desative a transparência e escolha uma cor de fundo.

Por exemplo, grave uma mensagem curta com o [gravador de áudio](/tools/audio-recorder/). Use o [cortador de áudio](/tools/audio-trimmer-merger/) para remover pausas longas no início e no fim e fazer a mensagem ocupar toda a largura da imagem. Exporte um PNG horizontal para um slide ou um SVG vetorial para imprimir um cartão.

## O que a forma de onda mostra?

O tempo avança da esquerda para a direita. Em cada intervalo, a ferramenta usa o maior valor absoluto entre as amostras de todos os canais. O pico mais alto define a escala da imagem inteira. A onda é espelhada em torno da linha central, por isso as duas metades mostram os mesmos picos. Uma gravação com volume baixo pode ter a mesma altura na imagem que outra com volume alto.

As três notas do exemplo geram três grupos de picos que diminuem aos poucos. Um clique curto também pode gerar um pico alto. Para conferir as frequências presentes, use o [espectrograma de áudio](/tools/audio-spectrogram/).

## PNG ou SVG?

O PNG tem dimensões fixas em pixels e funciona na maioria dos editores. O SVG mantém a nitidez quando ampliado. O fundo quadriculado só indica transparência na prévia. Nenhum dos arquivos contém áudio para reprodução.

O processamento ocorre no navegador. Use um arquivo mono ou estéreo de até 5 minutos e 64 MiB. Os formatos aceitos dependem do navegador. Se a gravação não abrir, tente convertê-la para WAV com o [conversor de áudio](/tools/audio-converter/).
