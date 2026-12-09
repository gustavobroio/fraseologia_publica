/* ============================================
   FRASEOLOGIA - LOADER DE COMPONENTES
   ============================================
   Carrega header e footer compartilhados em
   TODAS as páginas (templates E home na raiz).

   Melhorias em relação à versão anterior:
   - Sem setTimeout: a inicialização do menu
     acontece assim que o HTML é injetado
     (innerHTML é síncrono, não precisa esperar).
   - Detecta automaticamente se a página está na
     raiz (index.html) ou em /pages/ e ajusta os
     caminhos e links do header.
   - Funciona também ao abrir o arquivo DIRETO DO
     DISCO (file://): navegadores bloqueiam fetch
     nesse protocolo, então, se a leitura de
     components/header.html falhar, os componentes
     são injetados a partir das cópias EMBUTIDAS
     abaixo. Via HTTP, header.html continua sendo
     a fonte única (edite-o e mantenha as cópias
     em sincronia).
   ============================================ */

// Detecta se a página atual está na raiz do site (index.html)
// ou dentro de /pages/ para montar o prefixo de caminhos correto.
const FRASEOLOGIA_NA_RAIZ = !window.location.pathname.includes('/pages/');
const FRASEOLOGIA_BASE = FRASEOLOGIA_NA_RAIZ ? '' : '../';

// ---- CÓPIAS EMBUTIDAS (fallback p/ file://) -----------------------------
// Espelham exatamente components/header.html e components/footer.html
// (caminhos relativos a /pages/). Ao alterar esses arquivos, atualize
// as cópias aqui para manter tudo em sincronia.
const HEADER_EMBUTIDO = `<div class="header">
  <div class="header-top">
    <div class="sistema-titulo">FRASEOLOGIA</div>
  </div>

  <ul class="nav-menu">
    <li><a href="../index.html">🏠 Início</a></li>
    <li><a href="inicio_atendimento.html">Início de Atendimento</a></li>
    <li><a href="tentativa_contato.html">Tentativa de contato</a></li>
    <li><a href="agendamento.html">Agendamento</a></li>
    <li><a href="pendente_usuario.html">Pendente usuário</a></li>
    <li><a href="pendente_fornecedor.html">Pendente fornecedor</a></li>
    <li><a href="pendente_estoque.html">Pendente estoque</a></li>
    <li><a href="deploy_terceiro.html">Deploy Terceiro</a></li>
    <li><a href="substituicao.html">Substituição de Computador/Periféricos</a></li>
    <li><a href="solicitacao_periferico.html">Solicitação periféricos</a></li>
    <li><a href="solicitacao_computador.html">Solicitação computador</a></li>
    <li><a href="devolucao_estoque.html">Devolução para estoque</a></li>
    <li><a href="encerramento.html">Encerramento</a></li>
    <li><a href="cancelamento.html">Cancelamento</a></li>
    <li><a href="endereco.html">Endereço</a></li>
    <li><a href="gerador_de_senha.html">Gerador de Senha</a></li>
  </ul>
</div>`;

const FOOTER_EMBUTIDO = `<div class="version-badge">
  Fraseologia v2.0 • Desenvolvido por Gustavo Broio
</div>`;
// ---------------------------------------------------------------------------

// Injeta o HTML de um componente no placeholder e roda a inicialização
// (comum tanto para o HTML baixado via fetch quanto para o embutido).
function injetarComponente(id, html) {
  const elemento = document.getElementById(id);
  if (!elemento) return;

  elemento.innerHTML = html;

  // Ajusta caminhos do header quando a página está na RAIZ,
  // porque o header.html é escrito com caminhos relativos a /pages/.
  if (id === 'header-placeholder' && FRASEOLOGIA_NA_RAIZ) {
    ajustarCaminhosParaRaiz(elemento);
  }

  // Inicialização imediata (sem setTimeout):
  // o innerHTML acima já é síncrono, os elementos já existem.
  if (id === 'header-placeholder') {

    // HOME: move a seção de boas-vindas para DENTRO do header,
    // fundindo o título (FRASEOLOGIA) e a explicação numa coisa só.
    // Nas páginas internas nada muda (elas não têm .home-intro).
    const header = elemento.querySelector('.header');
    const intro = document.querySelector('.home-intro');
    if (header && intro && !header.contains(intro)) {
      header.appendChild(intro);
    }

    if (typeof destacarMenuAtivo === 'function') destacarMenuAtivo();
    if (typeof loadDarkModePreference === 'function') loadDarkModePreference();
  }
}

function loadComponent(id, file, embutido) {
  const elemento = document.getElementById(id);
  if (!elemento) return Promise.resolve();

  // file:// (abrir direto do disco): o navegador bloqueia fetch nesse
  // protocolo — injeta direto a cópia embutida, sem nem tentar o fetch
  // (evita a requisição falha e o erro no console).
  if (window.location.protocol === 'file:') {
    injetarComponente(id, embutido);
    return Promise.resolve();
  }

  return fetch(file)
    .then(response => {
      if (!response.ok) throw new Error('Erro ao carregar ' + file);
      return response.text();
    })
    .then(html => injetarComponente(id, html))
    .catch(error => {
      // Outros contextos sem fetch (ex.: bloqueio de extensão/CORS):
      // injeta a cópia embutida em vez de exibir mensagem de erro.
      console.warn('fetch indisponível para ' + file + ' — usando o componente embutido. (' + error + ')');
      injetarComponente(id, embutido);
    });
}

// Reescreve links e imagens do header para funcionarem a partir da raiz:
//   href="pagina.html"          -> href="pages/pagina.html"
//   href="../index.html"        -> href="index.html"
//   src="../assets/..."         -> src="assets/..."
function ajustarCaminhosParaRaiz(header) {
  header.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('#')) return;
    if (href.startsWith('../')) {
      a.setAttribute('href', href.replace('../', ''));
    } else if (href.endsWith('.html')) {
      a.setAttribute('href', 'pages/' + href);
    }
  });

  header.querySelectorAll('img[src^="../assets/"]').forEach(img => {
    img.setAttribute('src', img.getAttribute('src').replace('../', ''));
  });
}

async function carregarComponentes() {
  // O header é carregado primeiro para que o menu esteja pronto o quanto antes.
  await loadComponent('header-placeholder', FRASEOLOGIA_BASE + 'components/header.html', HEADER_EMBUTIDO);
  await loadComponent('footer-placeholder', FRASEOLOGIA_BASE + 'components/footer.html', FOOTER_EMBUTIDO);
}

document.addEventListener('DOMContentLoaded', carregarComponentes);
