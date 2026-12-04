# Entregável 5 · React Router e SPA

App multi-página feito com **React**, **React Router** e **Tailwind CSS** (Desenvolvimento de Interfaces Dinâmicas e Reativas, Semana 12).

## Como rodar

```bash
npm install
npm run dev
```

## O que foi feito

- **Parte 1:** instalação do `react-router-dom` e configuração do `BrowserRouter`, `Routes` e `Route` (`src/main.jsx` e `src/App.jsx`).
- **Parte 2:** páginas Home, Listagem e Detalhes; NavBar fixa no topo e responsiva com Tailwind; `NavLink` com classe de ativo; `Outlet` no Layout padrão (`src/pages/` e `src/components/`).
- **Parte 3:** rota dinâmica `/item/:id`, usando o `useParams` para mostrar o ID da URL na tela (`src/pages/Detalhes.jsx`).
- **Parte 4:** reflexão abaixo.

### Rotas

- `/`: Home
- `/listagem`: lista de cursos
- `/item/:id`: detalhes do curso (ex.: `/item/2`)

## Parte 4: Reflexão

**Qual a diferença entre o roteamento tradicional do HTML (vários arquivos .html) e o roteamento de uma SPA com React Router?**

No roteamento tradicional, cada página é um arquivo `.html` separado. Quando o usuário clica em um link, o navegador faz uma nova requisição ao servidor, recebe outro documento inteiro e recarrega a página do zero. Isso faz a tela piscar, baixa de novo as partes repetidas (como cabeçalho e rodapé) e perde o estado da página.

Em uma SPA (Single Page Application) com React Router, existe só um `index.html`. O React Router observa a URL e, quando ela muda, troca apenas o componente que aparece na tela, sem recarregar o navegador. Assim, a navegação é mais rápida e fluida, o layout comum (NavBar) fica fixo graças ao `Outlet`, o estado da aplicação é mantido e dá pra ler parâmetros da URL, como o `:id`, com o `useParams`. Em compensação, a SPA depende de JavaScript e exige mais cuidado com SEO e com a configuração do servidor.