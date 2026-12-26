## Como converter dBu e dBV em volts

Compare o nível de saída de uma interface de áudio com a especificação de entrada de uma mesa de som ou amplificador. Informe o nível na unidade original. Para partir de uma medição, edite a tensão RMS.

As duas escalas descrevem relações de tensão. Este conversor usa as referências arredondadas comuns de **0,775 V RMS para 0 dBu** e **1 V RMS para 0 dBV**. Algumas especificações usam a referência histórica de aproximadamente 0,7746 V para dBu, portanto os últimos dígitos podem variar.

- De dBu: `V RMS = 0,775 × 10^(dBu / 20)`.
- De dBV: `V RMS = 10^(dBV / 20)`.
- Da tensão: `nível = 20 × log₁₀(V RMS / referência)`. Zero volt não tem nível finito em decibéis.

## Qual a diferença entre +4 dBu e −10 dBV?

Um nível de linha nominal profissional de **+4 dBu** corresponde a cerca de **1,228 V RMS**. Um nível comum de equipamentos domésticos de **−10 dBV** corresponde a cerca de **0,316 V RMS**. A diferença é de cerca de **11,79 dB** porque as tensões de referência são diferentes. Verifique separadamente o nível máximo de entrada ao avaliar clipping.

## Lendo uma senoide no osciloscópio

Para uma senoide centrada em zero, a tensão de pico é a tensão RMS multiplicada por `√2`. A tensão pico a pico é o dobro do pico. Uma senoide de **2 Vpp** tem pico de **1 V** e tensão RMS de cerca de **0,707 V**. Música e outras formas de onda podem ter relações diferentes.

Leituras digitais em dBFS precisam de um valor de calibração da interface para fornecer uma tensão analógica. A pressão sonora em dB SPL também depende do transdutor. Para estimar potência em uma carga resistiva, use a [calculadora da lei de Ohm](/pt/tools/ohms-law-calculator/) com tensão RMS e resistência. Para sensibilidade e níveis de fones, consulte a [calculadora de potência para fones](/pt/tools/headphone-power-calculator/).
