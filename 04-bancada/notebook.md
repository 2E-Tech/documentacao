[← Método de bancada](README.md)

# Notebook

## Não liga

1. **Carregador.** Meça a tensão na ponta e compare com a etiqueta. Em USB-C, use um testador: tem que passar de 5 V.
2. **Sem bateria**, só no carregador. Depois só na bateria.
3. **Descarga.** Sem carregador e sem bateria, segure o botão por 30 segundos e tente de novo.
4. **Memória.** Um pente por vez, em cada slot.
5. **Só o essencial.** Desligue SSD, Wi-Fi, teclado e leitor.
6. **Consumo** na fonte de bancada, comparado com um igual:

| Comportamento | Pista |
|---|---|
| Zero sempre | A entrada está aberta ou falta a tensão permanente |
| Alto sem apertar nada | Curto na linha principal |
| Sobe e volta para quase zero | Proteção em alguma fonte da placa |
| Sobe, varia e estabiliza sem imagem | Já executa: olhe memória, BIOS e tela |

7. Continua sem ligar: siga para [placa-mãe](placa-mae.md).

## Não carrega

1. Outro carregador, de mesma tensão e potência igual ou maior. Em USB-C, troque também o cabo.
2. Conector: folga, trinca na solda, pino torto.
3. Limite de carga ligado no programa do fabricante. Parar em 80% pode ser configuração, não defeito.
4. Saúde da bateria no Windows: `powercfg /batteryreport`. Compare a capacidade atual com a de fábrica.
5. Carregador não reconhecido na BIOS: pino de identificação, conector ou circuito de leitura.
6. Tudo certo por fora: circuito de carga, na [placa-mãe](placa-mae.md).

## Liga sem imagem

1. **Monitor externo.** Apareceu imagem? O problema está na tela, no cabo flat ou na luz de fundo.
2. **Lanterna na tela.** Dá para ver a imagem bem fraca? É a luz de fundo ou o fusível dela.
3. **Memória** e limpeza da CMOS.
4. **Luz piscando ou bipe:** consulte o código no manual do fabricante.
5. Nada disso: BIOS e tensões, na [placa-mãe](placa-mae.md).

## Desliga sozinho

1. Temperatura com carga. Limpe, troque a pasta e confira se a ventoinha gira.
2. Só na bateria? Meça a saúde dela.
3. Ao mexer na tampa? Sensor de fechamento ou cabo flat na dobradiça.
4. Sem padrão: tensão das linhas principais com carga.

## Molhou

1. Sem energia: bateria desconectada antes de qualquer coisa.
2. Desmonte tudo. O líquido corre para baixo de blindagens e conectores.
3. Limpe com álcool isopropílico e escova macia. Seque bem.
4. Procure corrosão no microscópio e meça curto **antes** de ligar.
5. Ligue com corrente limitada.
6. Avise o cliente: a corrosão pode aparecer dias depois.

## Tela, teclado e dobradiça

- **Tela:** confira código da peça, quantidade de pinos, resolução e frequência. Teste antes de colar.
- **Teclado:** confira o padrão ABNT2, o cabo e a posição do botão de ligar.
- **Dobradiça:** olhe as buchas da carcaça. Só apertar o parafuso em bucha quebrada solta de novo.
