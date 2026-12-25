[← Documentação](../README.md)

# Método de bancada

Do mais barato e reversível para o mais invasivo. Uma mudança por vez, com o resultado anotado.

## Regras

1. **Arquivos primeiro.** Pergunte se há cópia. Disco falhando se copia antes de qualquer teste pesado.
2. **Energia fora.** Carregador e bateria desligados antes de tocar na placa. Veja [segurança](seguranca.md).
3. **Uma mudança por vez.** Duas juntas não dizem qual resolveu.
4. **Anote a medida.** O número é o que prova o defeito e entra no laudo.
5. **Feche o ciclo.** Reproduza o defeito, corrija e tente reproduzir de novo. Se só "parece" resolvido, ainda não está.
6. **Separe** o que foi medido, o que é provável e o que não foi testado.

## Triagem em 5 perguntas

1. O que acontece exatamente ao apertar o botão: luz, ventoinha, som, bipe?
2. Funcionava antes? O que mudou: queda, líquido, peça, atualização?
3. Acontece sempre ou às vezes? Frio, quente, em jogo, na tomada?
4. Alguém já abriu?
5. O que precisa ser salvo de dentro dele?

## Do sintoma ao primeiro teste

| Sintoma | Teste nesta ordem | Guia |
|---|---|---|
| Nada acontece | Tomada e fonte com multímetro, botão, curto na entrada | [Notebook](notebook.md#não-liga) ou [placa-mãe](placa-mae.md) |
| Liga e apaga | Só o essencial ligado, uma memória por vez, fonte | [Placa-mãe](placa-mae.md) |
| Liga sem imagem | Outro monitor, memória em cada slot, limpar a CMOS | [Notebook](notebook.md#liga-sem-imagem) ou [placa de vídeo](placa-de-video.md) |
| Riscos ou cores erradas | Outra tela e outro cabo, depois memória de vídeo | [Placa de vídeo](placa-de-video.md) |
| Desliga com carga | Temperatura, pasta térmica, poeira, fonte | [Manutenção preventiva](manutencao-preventiva.md) |
| Tela azul | Registro de erros, memória, disco, driver recente | [Testes de saída](testes-de-saida.md) |
| Lento | Saúde do disco, temperatura, memória cheia | [Manutenção preventiva](manutencao-preventiva.md) |
| Não carrega | Carregador, conector, saúde da bateria | [Notebook](notebook.md#não-carrega) |

## Ferramentas

**Para começar:** multímetro, chaves de precisão, espátulas plásticas, pinças, manta e pulseira antiestáticas, álcool isopropílico, lupa e fonte ajustável com limite de corrente.

**Para trabalhar em placa:** ar quente, ferro com controle de temperatura, fluxo, malha, microscópio, câmera térmica, testador de USB-C e gravador de BIOS com adaptador de 1,8 V.

Programas de teste, datasheets e onde achar esquema elétrico estão nas ferramentas [diagnostico-computador e esquemas-e-datasheets](https://github.com/Luiz-ESF/2e-tech-skills/tree/main/plugins/manutencao).
