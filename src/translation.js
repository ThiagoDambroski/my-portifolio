const projectsPT = {
  1: ["Entregas de refeições | Spring Boot", "Desenvolvi uma aplicação em Spring Boot para gerir utilizadores, restaurantes, pratos, encomendas e entregas."],
  2: ["Kasco | React", "Criei um site para um gabinete de arquitetura apresentar o seu portefólio e dar a conhecer os seus serviços."],
  3: ["Loja online | Spring Boot", "Desenvolvi o back-end de uma loja online com Spring Boot. A documentação apresenta as classes, as suas propriedades e as operações da API."],
  4: ["Reeyogar | React", "Desenhei e desenvolvi em React um site para uma professora de ioga apresentar as suas aulas."],
  5: ["Papafigo | React", "Desenvolvi a interface de uma loja de roupa em React. O projeto ficou em pausa a pedido do cliente."],
  6: ["Gestão de clientes | React e Spring Boot", "Criei uma aplicação para Windows com React, Spring Boot e Electron. Permite a psicólogos registar sessões, pesquisar por etiquetas e organizar a agenda semanal."],
  7: ["Loja Lips Lab | React", "Criei uma loja em React e TypeScript que permite ver as cores de batons e glosses em tempo real. Integrei o Shopify através de GraphQL para consultar o stock, criar carrinhos e encaminhar os clientes para o pagamento."],
  8: ["Lips Lab Local | React", "Desenvolvi uma aplicação para tablets que permite misturar e comparar cores antes de enviar a fórmula para o laboratório. A equipa pode adaptar os produtos e as etapas a cada evento."],
  9: ["Lips Lab Base | React", "Desenvolvi uma aplicação para tablets que recomenda fórmulas de base de maquilhagem. O sistema atribui um peso ao tipo de pele, às necessidades de cada cliente e ao acabamento pretendido."]
};

export function projectText(project, pt) {
  const translation = projectsPT[project.id];
  if (!pt || !translation) return project;
  return { ...project, title: translation[0], description: translation[1], videoTitle: "Demonstração do projeto" };
}

const rolesPT = {
  "OTL Cinema Teatral Lisboa": ["Programador full-stack freelance", "nov. 2025 – presente", "Estou a desenvolver uma plataforma de aluguer de espetáculos de teatro gravados. Crio a interface em React e os serviços de aluguer em Java e Spring Boot."],
  "Lips Lab": ["Programador freelance", "out. 2025 – presente", "Desenvolvo e mantenho uma loja online com Shopify e duas aplicações para tablets. As clientes podem visualizar cores em tempo real e a equipa pode adaptar os produtos disponíveis a cada evento."],
  "Reative": ["Estagiário de desenvolvimento back-end", "set. – out. 2025", "Apliquei princípios de Domain-Driven Design para separar as regras de negócio dos serviços da aplicação em Java e Spring Boot."],
  "Miguel Silva - Saúde e Bem Estar": ["Programador front-end", "jan. – mar. 2025", "Criei o site de uma clínica de osteopatia com React e Vite, com foco na rapidez e na facilidade de navegação."],
  "Own Product": ["Estagiário de desenvolvimento full-stack", "set. – dez. 2024", "Participei no desenvolvimento de uma aplicação full-stack, com foco no back-end em Spring Boot e em Domain-Driven Design."],
  "Universidade Lusófona": ["Licenciatura em Engenharia Informática", "2025 – 2028", "Formação em programação, algoritmos, bases de dados e fundamentos de engenharia."],
  "ETIC": ["Full-Stack Web Development", "2025 – 2026", "Formação prática em desenvolvimento de aplicações web, desde a interface aos serviços de back-end."]
};

export function roleText(item, pt) {
  const translation = rolesPT[item.place];
  if (!pt || !translation) return item;
  const [title, date, description] = translation;
  return { ...item, title, date, description };
}
