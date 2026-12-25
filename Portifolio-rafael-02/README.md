# Portfólio — Rafael Oliveira

Portfólio profissional de Rafael Oliveira Souza Silva, estudante de Análise e Desenvolvimento de Sistemas na FATEC Antônio Russo, com foco em uma oportunidade de estágio em desenvolvimento Back-end.

A interface segue a direção **Developer Editorial**: composição assimétrica, tipografia expressiva, espaçamento consistente e uma paleta escura com destaque em verde. O projeto utiliza React, Vite, JavaScript e CSS puro, sem frameworks CSS ou bibliotecas de interface.

## Executar localmente

Pré-requisito: uma versão do Node.js compatível com o Vite instalado e npm. O projeto foi validado com Node.js 24.

Como este projeto está em uma subpasta do repositório:

```bash
git clone https://github.com/RafaelOlivira/Portifolio.git
cd Portifolio/Portifolio-rafael-02
npm ci
npm run dev
```

No PowerShell com execução de scripts restrita, use `npm.cmd` no lugar de `npm`.

| Comando | Finalidade |
| --- | --- |
| `npm ci` | Instalar as versões registradas no lockfile |
| `npm run dev` | Iniciar o servidor de desenvolvimento |
| `npm run build` | Gerar a versão de produção em `dist/` |
| `npm run preview` | Visualizar o build localmente |

## Estrutura

```text
Portifolio-rafael-02/
├── public/images/       # Fotografias e recursos estáticos
├── src/
│   ├── components/     # Seções e componentes reutilizáveis
│   ├── data/portfolio.js # Dados profissionais e projetos
│   ├── styles/global.css # Estilos e regras responsivas
│   ├── App.jsx         # Composição da página
│   └── main.jsx        # Entrada do React
├── AGENTS.md           # Diretrizes do projeto
├── index.html          # Documento e metadados
├── package.json
├── package-lock.json
└── vite.config.js
```

## Seções e funcionalidades

- **Hero:** apresentação, fotografia circular e acesso aos projetos e ao GitHub.
- **Sobre:** formação, interesse em Back-end e experiência acadêmica.
- **Projetos:** trajetória do desktop à web, com problema, solução, tecnologias e repositórios.
- **Tecnologias:** organização em Back-end, bancos de dados, Front-end e outras tecnologias, incluindo Django.
- **Contato:** LinkedIn, GitHub, composição de e-mail no Gmail e cópia do endereço com confirmação e tratamento de falha.
- **Rodapé:** identificação, localização e retorno ao início.

A cópia do e-mail usa a Clipboard API e depende de um contexto seguro, como HTTPS ou localhost, e das permissões do navegador. Quando a cópia falha, a interface orienta a copiar o endereço manualmente.

## Projetos apresentados

1. **Gasto Certo — O ponto de partida:** aplicação desktop de controle financeiro doméstico, desenvolvida em equipe com VB.NET, .NET e MySQL. [Repositório](https://github.com/DonaMaxii/gasto-certo-app).
2. **Controle Financeiro — Evolução para a web:** aplicação com Java 21, Spring Boot, Spring Data JPA, PostgreSQL, HTML, CSS e JavaScript. [Back-end](https://github.com/RafaelOlivira/Controle-Financeiro-Back-End) · [Front-end](https://github.com/RafaelOlivira/Controle-Financeiro-Front-End).
3. **Gerenciamento de Clientes — Prática de desenvolvimento Back-end:** CRUD, paginação, buscas e filtros com Java 21, Spring Boot, Thymeleaf, Bootstrap e PostgreSQL. [Repositório](https://github.com/RafaelOlivira/Controle-de-Clientes).

## Etapas realizadas

Este registro documenta a construção do projeto; não representa commits retroativos de cada etapa.

1. Configuração inicial de React, Vite, JavaScript e CSS puro, com instalação das dependências e validação do build.
2. Definição das diretrizes de design e desenvolvimento em `AGENTS.md`.
3. Centralização dos dados profissionais, formação, tecnologias, projetos e contatos.
4. Implementação da base visual, cabeçalho, navegação e estrutura reutilizável das seções.
5. Construção da Hero e integração da fotografia original, posteriormente apresentada em formato circular.
6. Desenvolvimento das seções Sobre, Tecnologias, Projetos, Contato e rodapé.
7. Revisão de responsividade para celulares, tablets e desktop, incluindo áreas de toque e proporção da imagem.
8. Refinamento editorial de tipografia, legibilidade, hierarquia e espaçamentos.
9. Revisão técnica de React, acessibilidade, SEO, links, console, dependências e build.
10. Implementação do envio pelo Gmail e da cópia de e-mail, com retorno acessível de sucesso ou falha.
11. Organização dos projetos como trajetória de desenvolvimento, preservando os relatos pessoais e os links originais.
12. Revisão ortográfica e inclusão de Django na categoria Outras.
13. Preparação da documentação e publicação desta versão na subpasta `Portifolio-rafael-02` do repositório existente.

## Validação

Durante o desenvolvimento foram realizadas verificações no Edge em larguras de 320 a 1920 px, auditorias automáticas de acessibilidade com axe, testes de navegação, links e da Clipboard API, além de builds de produção. Essas ferramentas de verificação não foram adicionadas às dependências do projeto.

Para validar alterações futuras, execute `npm run build` e revise a aplicação com `npm run preview`. O projeto não possui uma suíte de testes automatizados versionada.

## Publicação do site

O workflow `.github/workflows/deploy-pages.yml`, na raiz do repositório, instala as dependências, executa o build desta subpasta e publica `dist/` no GitHub Pages a cada atualização da branch `main`.

1. No repositório, acesse **Settings → Pages**.
2. Em **Build and deployment → Source**, selecione **GitHub Actions**.
3. Na aba **Actions**, abra **Publicar portfolio no GitHub Pages** e execute **Run workflow** se necessário.
4. Após a conclusão, acesse https://rafaelolivira.github.io/Portifolio/.

O Vite utiliza `base: '/Portifolio/'`. A fotografia respeita esse caminho para carregar corretamente no Pages. Se o repositório mudar de nome ou passar a usar um domínio próprio, revise a configuração `base`.

## Contato

- [LinkedIn](https://www.linkedin.com/in/rafael-oliveiradev/)
- [GitHub](https://github.com/RafaelOlivira)
- E-mail: rafaeloliveirahttp@gmail.com