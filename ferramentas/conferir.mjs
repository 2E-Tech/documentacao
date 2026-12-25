// Confere a documentação antes de publicar: links, âncoras, arquivos soltos, menu do site, contato e CPF.
// Uso: node ferramentas/conferir.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const problemas = [];
const erro = (arquivo, texto) => problemas.push(`${arquivo}: ${texto}`);

// Lista com maiúsculas e minúsculas exatas: o Windows não diferencia, o GitHub sim.
const arquivos = new Set();
const pastas = new Set(['.']);
(function listar(pasta) {
  for (const item of fs.readdirSync(path.join(raiz, pasta), { withFileTypes: true })) {
    if (item.name === '.git') continue;
    const rel = path.posix.join(pasta, item.name);
    if (item.isDirectory()) { pastas.add(rel); listar(rel); } else arquivos.add(rel);
  }
})('.');

const paginas = [...arquivos].filter((a) => a.endsWith('.md'));
const ler = (a) => fs.readFileSync(path.join(raiz, a), 'utf8');
const semCodigo = (t) => t.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');

// Mesma regra que o GitHub usa para criar a âncora de um título.
function ancoras(texto) {
  const vistas = new Map();
  const lista = new Set();
  for (const [, titulo] of semCodigo(texto).matchAll(/^#{1,6}\s+(.+)$/gm)) {
    const base = titulo.replace(/<[^>]+>/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim().toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '').replace(/ /g, '-');
    const n = vistas.get(base) ?? 0;
    vistas.set(base, n + 1);
    lista.add(n ? `${base}-${n}` : base);
  }
  return lista;
}

// O Instagram que vale é o de _config.yml. Trocou lá, a lista abaixo mostra onde ficou o antigo.
const instagram = (ler('_config.yml').match(/^instagram:\s*(\S+)/m) ?? [])[1];

const usados = new Map(); // arquivo ou pasta -> páginas que apontam para ele
let links = 0;
for (const pagina of paginas) {
  const texto = ler(pagina);
  if (pagina !== 'README.md' && !texto.startsWith('[←')) erro(pagina, 'falta o link de voltar na primeira linha');
  if (/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/.test(texto)) erro(pagina, 'tem um CPF escrito; dado de cliente não entra aqui');
  if (/\{[{%]/.test(texto)) erro(pagina, 'tem {{ ou {%, que o site entende como comando');
  const antigo = (texto.match(/https:\/\/www\.instagram\.com\/[^)"\s]*/g) ?? []).find((link) => link !== instagram);
  if (antigo) erro(pagina, `o Instagram é ${antigo}, diferente do de _config.yml`);
  const limpo = semCodigo(texto);
  for (const [, alvo] of limpo.matchAll(/href="([^":]+\.md[^"]*)"/g)) erro(pagina, `use [texto](${alvo}) em vez de href; assim o link abre também no site`);
  const alvos = [...limpo.matchAll(/\]\(([^)\s]+)\)/g), ...limpo.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  for (const alvo of alvos) {
    links++;
    if (/^[a-z]+:/i.test(alvo)) continue;
    const [caminho, ancora] = decodeURIComponent(alvo).split('#');
    const destino = caminho ? path.posix.normalize(path.posix.join(path.posix.dirname(pagina), caminho)).replace(/\/$/, '') : pagina;
    if (!arquivos.has(destino) && !pastas.has(destino)) { erro(pagina, `link quebrado: ${alvo}`); continue; }
    if (pastas.has(destino) && !arquivos.has(path.posix.join(destino, 'README.md'))) erro(pagina, `a pasta ${alvo} não tem README.md, então o link não abre no site`);
    if (ancora && destino.endsWith('.md') && !ancoras(ler(destino)).has(ancora)) erro(pagina, `título não existe: ${alvo}`);
    if (destino !== pagina) usados.set(destino, [...(usados.get(destino) ?? []), pagina]);
  }
}

// O menu do site sai da lista que fica entre estes dois títulos do README.md.
const [, lista = ''] = ler('README.md').match(/^## Tudo o que tem aqui$([\s\S]*?)^## Outros repositórios$/m) ?? [];
if (!lista) erro('README.md', 'faltam os títulos "Tudo o que tem aqui" e "Outros repositórios", de onde sai o menu do site');
else for (const pagina of paginas) {
  if (/^\d\d-/.test(pagina) && !lista.includes(`](${pagina})`)) erro(pagina, 'não está na lista "Tudo o que tem aqui" do README.md, então não aparece no menu do site');
}

// Página ou arquivo que ninguém aponta está perdido, ou foi parar aqui por engano.
const deServico = (a) => /^(README\.md|LICENSE|404\.html|_config\.yml|\.git.*|(ferramentas|site|_layouts)\/.*)$/.test(a);
for (const a of arquivos) {
  if (deServico(a) || usados.has(a)) continue;
  let pasta = path.posix.dirname(a);
  while (pasta !== '.' && !usados.has(pasta)) pasta = path.posix.dirname(pasta);
  if (pasta === '.') erro(a, 'nenhuma página aponta para este arquivo');
}

if (problemas.length) {
  console.error(`${problemas.length} problema(s):\n- ${problemas.join('\n- ')}`);
  process.exit(1);
}
console.log(`Tudo certo: ${paginas.length} páginas, ${links} links e ${arquivos.size} arquivos conferidos.`);
