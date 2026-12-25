// Melhorias da página: menu no celular, copiar mensagem, fluxos desenhados e listas de marcar.
// Sem este arquivo, o texto continua inteiro.
const criar = (tag, dados) => Object.assign(document.createElement(tag), dados);
const conteudo = document.getElementById('conteudo');

// Menu no celular
const botaoMenu = document.querySelector('.abrir-menu');
botaoMenu.addEventListener('click', () => {
  const aberto = document.documentElement.classList.toggle('menu-aberto');
  botaoMenu.setAttribute('aria-expanded', aberto);
});

// No computador, o menu rola até a página aberta
const lado = document.querySelector('.lado');
const atual = lado.querySelector('[aria-current]');
if (atual && lado.scrollHeight > lado.clientHeight) {
  lado.scrollTop = atual.getBoundingClientRect().top - lado.getBoundingClientRect().top - lado.clientHeight / 2;
}

// Tabelas: esconde cabeçalho vazio e prepara as largas para o celular
for (const tabela of conteudo.querySelectorAll('.tabela')) {
  const colunas = [...tabela.querySelectorAll('thead th')].map((th) => th.textContent.trim());
  if (!colunas.some(Boolean)) tabela.querySelector('thead')?.remove();
  if (colunas.length < 3) continue;
  tabela.classList.add('fichas');
  for (const linha of tabela.querySelectorAll('tbody tr')) {
    [...linha.cells].forEach((celula, i) => { if (i && colunas[i]) celula.dataset.coluna = colunas[i]; });
  }
}

// Fluxos: o GitHub desenha sozinho; aqui quem desenha é a mesma biblioteca, com as cores da marca
async function desenharFluxos() {
  const blocos = [...conteudo.querySelectorAll('.language-mermaid')].map((b) => b.closest('pre') ?? b);
  if (!blocos.length) return;
  for (const bloco of blocos) bloco.style.visibility = 'hidden';
  try {
    const { default: mermaid } = await import('https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.esm.min.mjs');
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      themeVariables: {
        fontFamily: '"Segoe UI", system-ui, sans-serif', fontSize: '17px', background: '#0d141d',
        primaryColor: '#17212e', primaryBorderColor: '#bd6e33', primaryTextColor: '#eef2f6',
        lineColor: '#bd6e33', edgeLabelBackground: '#0d141d',
      },
    });
    for (const [i, bloco] of blocos.entries()) {
      const { svg } = await mermaid.render(`fluxo-${i}`, bloco.textContent.trim());
      bloco.replaceWith(criar('figure', { className: 'fluxo', innerHTML: svg }));
    }
  } catch {
    for (const bloco of blocos) bloco.style.visibility = '';
  }
}
desenharFluxos();

// Copiar mensagem pronta
for (const bloco of conteudo.querySelectorAll('pre')) {
  if (bloco.closest('.language-mermaid') || bloco.querySelector('.language-mermaid')) continue;
  const mensagem = bloco.textContent.trim();
  const botao = criar('button', { className: 'copiar', type: 'button', textContent: 'Copiar' });
  botao.addEventListener('click', async () => {
    await navigator.clipboard.writeText(mensagem);
    botao.textContent = 'Copiado';
    setTimeout(() => { botao.textContent = 'Copiar'; }, 2000);
  });
  bloco.append(botao);
}

// Listas de conferência: dá para marcar, e a marcação fica até fechar a aba
const caixas = [...conteudo.querySelectorAll('.task-list-item-checkbox')];
if (caixas.length) {
  const chave = `marcados:${location.pathname}`;
  const marcados = JSON.parse(sessionStorage.getItem(chave) ?? '[]');
  const contagem = criar('span', { ariaLive: 'polite' });
  const limpar = criar('button', { type: 'button', textContent: 'Desmarcar tudo' });
  const barra = criar('div', { className: 'andamento' });
  barra.append(contagem, limpar);
  conteudo.append(barra);
  const atualizar = () => {
    const agora = caixas.flatMap((caixa, i) => (caixa.checked ? [i] : []));
    sessionStorage.setItem(chave, JSON.stringify(agora));
    contagem.textContent = `${agora.length} de ${caixas.length}`;
    barra.hidden = !agora.length;
  };
  caixas.forEach((caixa, i) => {
    const item = caixa.closest('li');
    caixa.disabled = false;
    caixa.checked = marcados.includes(i);
    caixa.setAttribute('aria-label', item.textContent.trim());
    caixa.addEventListener('change', atualizar);
    item.addEventListener('click', (evento) => {
      if (evento.target === caixa || evento.target.closest('a')) return;
      caixa.checked = !caixa.checked;
      atualizar();
    });
  });
  limpar.addEventListener('click', () => {
    for (const caixa of caixas) caixa.checked = false;
    atualizar();
  });
  atualizar();
}
