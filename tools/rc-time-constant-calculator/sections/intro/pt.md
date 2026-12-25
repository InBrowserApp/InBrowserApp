## Quanto tempo um capacitor leva para carregar?

Insira resistência e capacitância e selecione carga ou descarga. Ajuste o tempo decorrido para conferir a tensão do capacitor naquele instante. Insira uma tensão desejada para encontrar o tempo até cruzar esse limite. As duas leituras são independentes.

A constante de tempo RC é `τ = R × C`. Use ohms e farads para obter segundos. Com **10 kΩ e 100 µF**, a constante é **1 s**. Dobrar qualquer componente dobra o tempo para atingir a mesma fração da variação de tensão.

- **Carga** a partir de zero rumo a uma alimentação constante: `V(t) = Vs × (1 − exp(−t/τ))`. Com 5 V, o capacitor atinge cerca de 3,161 V após 1 s e cruza 3,3 V após cerca de 1,079 s.
- **Descarga** pelo resistor: `V(t) = V₀ × exp(−t/τ)`. Partindo de 5 V, restam cerca de 1,839 V após 1 s. Em ambos os sentidos, atingir a metade leva cerca de 0,693 s neste exemplo.

## Por que usar cinco constantes de tempo?

Após uma constante, cerca de 63,2% da variação de tensão está completa. Após cinco, cerca de 99,33%. A curva ideal se aproxima assintoticamente da tensão final, então escolha uma meta estritamente entre zero e a tensão total.

Para um atraso RC, use o limiar de comutação de entrada da ficha técnica. O modelo supõe resistência e capacitância constantes sem fuga ou carga extra. Tolerâncias e carga podem alterar o atraso. Para corte e fase de filtros, veja o [diagrama de Bode RC e RLC](../rc-rlc-bode-plot/).
