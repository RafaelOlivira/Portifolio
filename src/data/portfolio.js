export const profile = {
  fullName: 'Rafael Oliveira Souza Silva',
  displayName: 'Rafael Oliveira',
  area: 'Desenvolvimento Back-end',
  objective: 'Estágio em Desenvolvimento Back-end.',
  email: 'rafaeloliveirahttp@gmail.com',
  location: {
    state: 'São Paulo',
    country: "Brasil"
  },
};

export const education = {
  course: 'Análise e Desenvolvimento de Sistemas',
  institution: 'FATEC Antônio Russo',
  expectedGraduation: {
    month: 12,
    year: 2027,
  },
};

export const technologies = [
  'Java',
  'Spring Boot',
  'Spring Data JPA',
  'PostgreSQL',
  'MySQL',
  'SQL',
  'JavaScript',
  'Python',
  'Django',
  'HTML',
  'CSS',
  'Thymeleaf',
  'Git',
  'GitHub',
];

export const technologyCategories = [
  { id: 'backend', name: 'Back-end', technologies: ['Java', 'Spring Boot', 'Spring Data JPA'] },
  { id: 'databases', name: 'Banco de dados', technologies: ['PostgreSQL', 'MySQL', 'SQL'] },
  { id: 'frontend', name: 'Front-end', technologies: ['HTML', 'CSS', 'JavaScript', 'Thymeleaf'] },
  { id: 'other', name: 'Outras', technologies: ['Python', 'Django', 'Git', 'GitHub'] },
];

export const projects = [
  {
    id: 'gasto-certo',
    name: 'Gasto Certo',
    featured: true,
    identification: 'O ponto de partida',
    problem: 'Controlar as finanças pessoais nem sempre é simples. Muitas pessoas têm dificuldade para organizar receitas e despesas, principalmente quando precisam utilizar planilhas ou ferramentas que exigem conhecimentos técnicos.',
    description: 'Sistema desktop de controle financeiro doméstico, desenvolvido em equipe.',
    solution: [
      'Pensando nesse cenário, desenvolvi em equipe o Gasto Certo, uma aplicação desktop voltada para o controle financeiro doméstico.',
      'A proposta foi criar uma ferramenta simples e acessível, especialmente para pessoas que não têm familiaridade com Excel ou outros sistemas de gestão financeira.',
      'O foco foi facilitar o registro e o acompanhamento de receitas e despesas por meio de uma interface intuitiva.',
    
    ],
    technologies: ['VB.NET', '.NET', 'MySQL'],
    links: [
      { label: 'GitHub', url: 'https://github.com/DonaMaxii/gasto-certo-app' },
      {label: 'Video Apresentação',url: 'https://www.linkedin.com/feed/update/urn:li:activity:7403918909592137728/'}
    ],
  },
  {
    id: 'controle-financeiro',
    name: 'Controle Financeiro',
    featured: true,
    identification: 'Evolução para a web',
    previousProject: { id: 'gasto-certo', name: 'Gasto Certo' },
    problem: 'Depois de desenvolver o Gasto Certo, surgiu a ideia de levar a mesma proposta para uma aplicação web, permitindo acesso por diferentes dispositivos.',
    description: 'API REST com CRUD, validações, consultas e cálculo de saldo.',
    solution: [
      'A partir dessa ideia, comecei a desenvolver o Controle Financeiro, uma aplicação web com o mesmo objetivo do Gasto Certo: facilitar a organização das finanças pessoais.',
      'O desafio foi construir uma solução utilizando Java, Spring Boot e PostgreSQL, com uma interface web que consome os dados de uma API REST.',
      'Esse projeto foi importante para meu aprendizado, pois me permitiu entender melhor a comunicação entre Front-end e Back-end e enfrentar os desafios do desenvolvimento web.',
    ],
    technologies: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'Backend', url: 'https://github.com/RafaelOlivira/Controle-Financeiro-Back-End' },
      { label: 'Frontend', url: 'https://github.com/RafaelOlivira/Controle-Financeiro-Front-End' },
    ],
  },
  {
    id: 'gerenciamento-de-clientes',
    name: 'Gerenciamento de Clientes',
    identification: 'Prática de desenvolvimento Back-end',
    problem: 'Organizar, localizar e consultar cadastros de clientes.',
    description: 'CRUD, paginação, buscas e filtros.',
    technologies: ['Java 21', 'Spring Boot', 'Thymeleaf', 'Bootstrap', 'PostgreSQL'],
    links: [
      { label: 'GitHub', url: 'https://github.com/RafaelOlivira/Controle-de-Clientes' },
    ],
  },
];

export const socialLinks = {
  linkedin: 'https://www.linkedin.com/in/rafael-oliveiradev/',
  github: 'https://github.com/RafaelOlivira',
};

export const portfolio = {
  profile,
  education,
  technologies,
  technologyCategories,
  projects,
  socialLinks,
};