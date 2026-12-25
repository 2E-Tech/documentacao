[← Método de bancada](README.md)

# Placa de vídeo

## 1. Tire o computador da conta

1. Outro cabo, outra saída da placa e outro monitor.
2. A placa em outro computador, com fonte boa.
3. Conectores de energia encaixados até o fim, sem marca de derretido.
4. Driver reinstalado do zero, se há imagem.

## 2. Leia o sintoma

| Sintoma | Suspeitos, do mais comum ao mais raro |
|---|---|
| Nem gira nem dá imagem | Fusível, curto na linha de 12 V, conector |
| Gira e não dá imagem | Fases do chip ou da memória, BIOS da placa, chip |
| Riscos, quadrados, cores erradas | Memória de vídeo, solda da memória, chip |
| Tela preta só em jogo | Temperatura, fonte do computador, fases com defeito |
| Ventoinha parada ou barulhenta | Ventoinha, conector, controle de rotação |

## 3. Olhe

Placa grande entorta com o próprio peso. Procure trinca perto do encaixe e do parafuso, componente arrancado e marca de calor.

## 4. Meça com a placa fora do computador

1. Resistência para o terra: 12 V do conector, 12 V do encaixe, 3,3 V, 5 V, memória e chip.
2. Compare as fases entre si. A que está diferente é a suspeita.
3. Achou curto: tensão baixa com limite de corrente e câmera térmica, como na [placa-mãe](placa-mae.md#3-se-houver-curto).

## 5. Com imagem

Rode um teste de memória de vídeo, como o [memtest_vulkan](https://github.com/GpuZelenograd/memtest_vulkan), e anote o erro **antes** de aquecer qualquer coisa.

## 6. Monte de volta

- Pasta térmica nova no chip.
- Manta térmica da mesma espessura que saiu. Mais grossa, o chip não encosta. Mais fina, a memória esquenta.
- Aperte os parafusos em cruz, aos poucos.
- Teste com carga, olhando temperatura e imagem. Veja [testes de saída](testes-de-saida.md).

> [!WARNING]
> Aquecer o chip até a placa "voltar" não é reparo. O defeito costuma retornar em pouco tempo, e o cliente perde o dinheiro e a placa.
