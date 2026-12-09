# Fraseologia

**Ferramenta web para padronização e otimização de registros de atendimento de TI.**

![Status do Projeto](https://img.shields.io/badge/status-vers%C3%A3o%20est%C3%A1vel-brightgreen)
![Tecnologias](https://img.shields.io/badge/tecnologias-HTML%20%7C%20CSS%20%7C%20JavaScript-blue)
![Deploy](https://img.shields.io/badge/deploy-Vercel-black)

**Acesse a aplicação:** [fraseologiapublica.vercel.app](https://fraseologiapublica.vercel.app/)

---

## Sobre o projeto

O **Fraseologia** é uma aplicação web independente desenvolvida para facilitar a rotina de profissionais de suporte técnico e Field Service, centralizando textos padronizados utilizados na elaboração de registros de atendimento.

A ideia surgiu a partir da identificação de uma necessidade operacional: a utilização recorrente de textos semelhantes durante o registro de incidentes e solicitações, que muitas vezes exigia tempo adicional para elaboração, consulta e organização das informações.

A proposta foi desenvolver uma ferramenta simples, leve e intuitiva, capaz de centralizar esses conteúdos em um único ambiente, permitindo que o profissional selecione a situação desejada, preencha as informações necessárias e gere automaticamente um texto pronto para utilização.

A simplicidade da aplicação foi uma decisão de projeto. O objetivo não era criar um sistema complexo, mas entregar uma solução funcional, de fácil utilização e que realmente contribuísse para a produtividade da equipe.

**Proposta:** padronização, agilidade e redução de atividades repetitivas no registro de atendimentos.

---

## Funcionalidades

- Página inicial com menu organizado em blocos para acesso rápido aos templates.
- Templates para diferentes cenários de atendimento.
- Geração de textos padronizados a partir das informações preenchidas.
- Campos personalizados para inclusão de observações.
- Gerador de senha com fluxo de preenchimento e geração de registros.
- Modo claro e escuro, com persistência da preferência do usuário.
- Validação de campos obrigatórios antes da geração dos registros.
- Destaque visual da página atualmente selecionada.
- Atalhos de teclado:
  - `Ctrl + Enter` — gerar o registro.
  - `Ctrl + C` — copiar o resultado (quando nada estiver selecionado).
  - `Ctrl + L` — limpar o formulário.
- Cópia dos registros com um clique.
- Interface responsiva, adaptada para desktop e dispositivos móveis.
- Componentes compartilhados para padronização do cabeçalho e rodapé.

---

## Tecnologias utilizadas

| Camada | Tecnologia |
|---|---|
| Estrutura | HTML5 |
| Estilização | CSS3 |
| Comportamento | JavaScript (Vanilla JS) |
| Persistência local | localStorage |
| Hospedagem | Vercel |
| Controle de versão | Git e GitHub |

O projeto utiliza tecnologias nativas da web, sem frameworks ou ferramentas de build. Sua estrutura estática permite publicação em diferentes serviços de hospedagem.

---

## Publicação

A aplicação está hospedada na Vercel e pode ser acessada publicamente.

**[Acessar Fraseologia](https://fraseologiapublica.vercel.app/)**

---

## Estrutura do projeto

```text
fraseologia/
├── assets/
│   └── images/
├── components/
│   ├── header.html
│   └── footer.html
├── css/
│   └── style.css
├── js/
│   ├── theme.js
│   ├── main.js
│   └── components.js
├── pages/
│   └── páginas dos templates
├── index.html
├── Documentação.md
├── CHANGES.md
├── LICENSE
└── .gitignore
```

---

## Documentação complementar

- [Documentação.md](Documentação.md) — informações sobre o desenvolvimento, arquitetura e evolução do projeto.
- [CHANGES.md](CHANGES.md) — histórico de alterações e atualizações.

---

## Autor

**Gustavo Broio**

GitHub: [@gustavobroio](https://github.com/gustavobroio)
