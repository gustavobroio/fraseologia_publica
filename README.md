# 📋 Fraseologia

**Gerador de logs padronizados para atendimento de Field Service** — construído com HTML, CSS e JavaScript puro, sem frameworks e sem build.

![Status do Projeto](https://img.shields.io/badge/status-vers%C3%A3o%20est%C3%A1vel-brightgreen)
![Versão](https://img.shields.io/badge/vers%C3%A3o-2.2-blue)
![License](https://img.shields.io/badge/license-MIT-red)

---

## 🚀 Sobre o projeto

O **Fraseologia** é uma ferramenta independente criada para otimizar o dia a dia de equipes de suporte e Field Service. Em vez de escrever manualmente cada registro de atendimento (log), o técnico escolhe o template da situação, preenche os campos e o sistema gera automaticamente o texto padronizado, pronto para ser copiado e colado no chamado.

O projeto nasceu de uma necessidade operacional concreta: eliminar variações de escrita entre analistas, evitar erros de digitação, garantir que procedimentos importantes não sejam esquecidos e reduzir o tempo gasto registrando cada atendimento.

**Proposta:** padronização, agilidade e menos retrabalho no registro de chamados.

---

## ✨ Funcionalidades

- ✅ **Página inicial** com menu em blocos (grid de acesso rápido aos templates)
- ✅ **15 templates** para diferentes cenários de atendimento:
  - Início de Atendimento, Tentativa de Contato, Agendamento
  - Pendente Usuário, Pendente Fornecedor, Pendente Estoque
  - Deploy Terceiro, Substituição de Computador/Periféricos
  - Solicitação de Computador, Solicitação de Periféricos
  - Devolução para Estoque, Encerramento, Cancelamento
  - Endereço e CNPJ
- ✅ **Gerador de senha** com fluxo de reset: usuário do colaborador + técnico
  responsável (lista editável) e resultado pronto no formato do chamado
  (`USUARIO - SENHA GERADA - TEC RESPONSAVEL`)
- ✅ **Modo Claro / Escuro** com persistência local e **sem piscada** entre páginas
- ✅ **Validação de campos obrigatórios** antes de gerar o log
- ✅ **Menu ativo** com destaque visual da página atual
- ✅ **Atalhos de teclado:**
  - `Ctrl + Enter` — gerar o log
  - `Ctrl + C` — copiar o resultado (quando nada estiver selecionado)
  - `Ctrl + L` — limpar o formulário
- ✅ **Copiar log com um clique** (com fallback para navegadores sem Clipboard API)
- ✅ **Responsivo** — funciona em desktop e mobile (testado até 375 px)
- ✅ **Header e footer compartilhados** — o menu é definido uma única vez
  (`components/header.html`) e refletido em todas as páginas

---

## 🛠️ Tecnologias

| Camada | Escolha |
|---|---|
| Estrutura | HTML5 estático |
| Estilo | CSS3 (variáveis CSS, tema claro/escuro, responsividade) |
| Comportamento | JavaScript puro (Vanilla) |
| Persistência | `localStorage` (tema, lista de técnicos) |
| Build | Nenhum — a aplicação é 100% estática |

Não há dependências externas, framesworks, banco de dados ou backend: qualquer hospedagem de arquivos estáticos serve para rodar o projeto.

---

## ⚙️ Como executar

### Localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/gustavobroio/fraseologia.git
   cd fraseologia
   ```

2. Sirva os arquivos com qualquer servidor estático, por exemplo:

   ```bash
   python3 -m http.server 8000
   ```

3. Acesse `http://localhost:8000` no navegador.

> 💡 Observação: abrir o `index.html` direto do disco (`file://`) também
> funciona — como o navegador bloqueia `fetch` nesse protocolo, o header e o
> rodapé são injetados a partir de uma cópia embutida em `components.js`
> (o menu aparece normalmente). Ainda assim, servir via HTTP mostra o site
> exatamente como publicado (GitHub Pages/Vercel lêem `components/header.html`).

### Publicação

Por ser um site estático, qualquer uma das opções abaixo funciona sem configuração adicional:

- **GitHub Pages** — Settings → Pages → Deploy from branch → branch `main`, pasta raiz
- **Vercel / Netlify** — importar o repositório e publicar (nenhum build step necessário)

---

## 🗂️ Estrutura do projeto

```text
fraseologia/
├── assets/images/        # favicon.ico do projeto
├── components/           # header e footer compartilhados (única fonte do menu)
├── css/style.css         # estilos (claro + escuro)
├── js/
│   ├── theme.js          # tema anti-flash (incluído no <head> de cada página)
│   ├── main.js           # funções globais (toggle, toasts, atalhos, validação)
│   └── components.js     # carrega header/footer em qualquer página
├── pages/                # 15 templates de fraseologia + gerador de senha
├── index.html            # página inicial
├── Documentação.md       # documento de evolução e roadmap do projeto
├── CHANGES.md            # changelog das versões
├── LICENSE               # licença MIT
└── .gitignore
```

---

## 📚 Documentação complementar

- [`Documentação.md`](Documentação.md) — objetivos, arquitetura, problemas conhecidos e roadmap de evolução
- [`CHANGES.md`](CHANGES.md) — histórico de alterações por versão

---

## 🧑‍💻 Autor

**Gustavo Broio** — [@gustavobroio](https://github.com/gustavobroio)

---

## 📄 Licença

Este projeto está licenciado sob a [Licença MIT](LICENSE).
