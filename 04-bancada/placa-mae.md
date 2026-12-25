[← Método de bancada](README.md)

# Placa-mãe

Roteiro geral. Nome de sinal e tensão exata vêm do esquema do modelo. Sem esquema, compare com uma placa boa igual.

## 1. Olhe

Luz forte e lupa: oxidação, trinca, componente faltando, solda antiga, marca de calor.

## 2. Meça sem energia

Resistência para o terra, com carregador e bateria fora:

- entrada do carregador;
- linha principal, depois dos transistores de entrada;
- bobinas de 5 V, 3,3 V, memória e processador.

A bobina do processador e a do vídeo têm resistência baixa por natureza, às vezes de poucos ohms ou menos. Sozinha, essa leitura não é curto. Perto de zero na linha principal, é suspeita.

## 3. Se houver curto

1. Aplique tensão igual ou menor que a da linha, com limite de corrente. Comece com 1 V e 1 A.
2. Ache o ponto quente com câmera térmica ou vendo o álcool isopropílico secar.
3. Retire o suspeito e meça de novo **antes** de pôr peça nova. Capacitor cerâmico em curto é comum.
4. Nunca passe da tensão nominal na linha do processador ou da memória.

## 4. Meça com energia

O defeito está entre a última tensão boa e a primeira que falta. Esta é a ordem comum em notebook:

| | O que deve existir | Se faltar, olhe |
|---|---|---|
| 1 | Tensão do carregador no conector, em geral de 19 a 20 V | Carregador, conector, fusível |
| 2 | A mesma tensão depois dos transistores de entrada | Transistores e chip do carregador |
| 3 | 3,3 V e 5 V permanentes | Controlador, habilitação, curto na saída |
| 4 | Alimentação do controlador embarcado e da BIOS | Linha de 3,3 V permanente |
| 5 | Sinal do botão mudando ao apertar | Botão, flat, sensor da tampa |
| 6 | 5 V e 3,3 V do sistema | Habilitação, controlador, transistores |
| 7 | Tensão da memória | Controlador da memória |
| 8 | Tensões do chipset e do processador | Sinais de energia boa anteriores |
| 9 | Reset liberado e atividade na BIOS | BIOS, chipset, processador |

Notebook que só usa USB-C começa em 5 V e sobe depois da negociação. Parado em 5 V, suspeite do controlador de USB-C, das proteções ou do carregador.

Em computador de mesa, troque a etapa 1 pelo conector da fonte: 5 V permanente com o cabo ligado e, ao apertar o botão, 12 V, 5 V e 3,3 V.

## 5. BIOS

1. Leia o chip duas vezes. Os dois arquivos têm que ser idênticos.
2. Guarde o original. Ele tem dados únicos daquela máquina, como número de série e licença.
3. Confira a tensão do chip antes de gravar: existe versão de 1,8 V e de 3,3 V.
4. Grave o arquivo do fabricante para o modelo exato e verifique.

Senha de BIOS ou bloqueio de empresa: peça a nota fiscal e encaminhe ao fabricante.

## 6. Solde e confira

- Preaqueça placa grande e proteja plástico e conector por perto.
- Teste temperatura e vazão em sucata antes.
- Limpe o fluxo, inspecione e só então ligue, com corrente limitada.
- Feche com os [testes de saída](testes-de-saida.md).
