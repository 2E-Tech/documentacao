[← Método de bancada](README.md)

# Testes de saída

Nada sai da bancada sem passar por aqui. O resultado vai para o [laudo de entrega](../05-modelos/README.md).

**Primeiro de todos:** repita exatamente a situação que dava defeito. Era só quente? Teste quente. Era só na bateria? Teste na bateria.

## Todo aparelho

- [ ] Liga, desliga e reinicia, três vezes seguidas
- [ ] Data, hora e BIOS sem erro
- [ ] Nenhum dispositivo com erro no Gerenciador de Dispositivos
- [ ] Temperatura com carga estabiliza, sem desligar e sem perder desempenho
- [ ] Todos os parafusos no lugar e nada solto dentro

## Por peça

| Peça | Como testar | Passa quando |
|---|---|---|
| Memória | [Memtest86+](https://github.com/memtest86plus/memtest86plus) por pendrive, um ciclo completo | Zero erro |
| Disco | [CrystalDiskInfo](https://github.com/hiyohiyo/CrystalDiskInfo) ou [smartmontools](https://github.com/smartmontools/smartmontools) | Sem setor realocado crescendo e sem erro de leitura |
| Processador | 30 minutos de carga com leitura de temperatura | Estável, sem reduzir a frequência por calor |
| Placa de vídeo | [memtest_vulkan](https://github.com/GpuZelenograd/memtest_vulkan) e depois 30 minutos de carga 3D | Sem erro, risco ou tela preta |
| Fonte | Tensão com carga | 12 V, 5 V e 3,3 V dentro de 5% |

## Notebook

- [ ] Carrega e mostra a porcentagem subindo
- [ ] Funciona só na bateria e só no carregador
- [ ] Tela sem mancha, com ajuste de brilho
- [ ] Imagem em monitor externo
- [ ] Todas as teclas e o touchpad
- [ ] Wi-Fi, Bluetooth, câmera, microfone e som
- [ ] Todas as portas USB, uma por uma
- [ ] Abre e fecha a tampa sem falhar a imagem

## Placa de vídeo

- [ ] Imagem em todas as saídas
- [ ] Todas as ventoinhas giram e param
- [ ] Meia hora em jogo ou programa pesado

## O que anotar

Temperatura máxima, resultado de cada teste e o que **não** foi testado, com o motivo. Se algo pode voltar a falhar, escreva.
