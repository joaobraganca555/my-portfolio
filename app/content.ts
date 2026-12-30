export type Lang = "en" | "pt";

// To hide Portuguese, set this to false: the menu button, the search engine links
// and the /pt address all follow it.
export const showPortuguese = true;

// Odometer years per career stop. `to: 0` means this year.
export const years = [
  { id: "degree", from: 2019, to: 2022 },
  { id: "nos", from: 2022, to: 2022 },
  { id: "deus", from: 2022, to: 2024 },
  { id: "masters", from: 2024, to: 2025 },
  { id: "bmw", from: 2025, to: 0 },
];

const en = {
  title: "João Bragança — Software engineer in Porto",
  description: "Software engineer building data-heavy web applications in React, Angular and TypeScript. Currently at Critical TechWorks (BMW Group).",
  share: "João Bragança, software engineer in Porto, driving a black BMW cabrio through the snow",
  sections: "Sections",
  nav: { career: "Career", projects: "Projects", research: "Thesis", life: "Life", contact: "Contact" },
  other: { label: "PT", name: "Ver em português", href: "/pt" },
  drive: {
    intro: "Software engineer in Porto. I make complicated things easy to drive.",
    email: "Email me",
    curious: ["I like knowing", "how things work"],
    scroll: "Scroll to drive", careerTitle: "My career, year by year",
    stops: "Career stops",
    car: "Illustration of a BMW E36 Cabrio driving, with João at the wheel",
    boxes: ["driver", "front wheel", "back wheel", "mirror", "rear light"],
    seasons: { spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter" }, respray: "Respray", painting: "Painting", sound: "Sound", stop: "Pull over", go: "Drive",
    career: [
      {
        tab: "Degree", role: "Degree in Software Engineering", place: "ESTG, Polytechnic of Porto", dates: "September 2019 to August 2022",
        text: "Three years learning how software is built. Before the last one was over, I already had my first job.",
        with: "",
      },
      {
        tab: "NOS", role: "Full Stack Developer", place: "NOS", dates: "March to September 2022",
        text: "I was part of the move from Access and VBA processes to a web application on the SEAN stack. I pioneered the automation and optimisation of processes, deployments and development practices.",
        with: "Angular, Node.js, SQL, Jenkins",
      },
      {
        tab: "DEUS", role: "Frontend Developer", place: "DEUS: human(ity)-centered AI", dates: "September 2022 to July 2025",
        text: "I led the front end of Influencer Monitor, a platform that helped self-regulatory organisations (SROs) identify violations in content produced by influencers. It had dashboards, search and AI-assisted actions. I also prototyped new AI features, which were tested during my master’s.",
        with: "React, TypeScript, React Query, MUI, Azure",
      },
      {
        tab: "Master’s", role: "Master’s in Software Engineering", place: "ESTG, Polytechnic of Porto", dates: "September 2022 to December 2024",
        text: "I did it while working at DEUS. For my thesis, I built a tool that analyses influencer videos, detecting the objects, logos, speech and text in them. The work also led to a research paper published by Springer.",
        with: "Python, YOLOv8, Whisper, microservices",
      },
      {
        tab: "BMW", role: "Full Stack Developer", place: "Critical TechWorks, for BMW Group", dates: "Since July 2025",
        text: "I work on the software behind BMW Group car sales, including pricing and discounts. I build the front end, the APIs, the services behind them and the cloud they run on, and I also do 24/7 operations.",
        with: "Angular, GraphQL, AWS, Terraform",
      },
    ],
  },
  tools: "Tools I use",
  projects: {
    title: "Things I’ve built in the garage",
    code: "View the code", demo: "Try the demo",
    groups: [
      {
        title: "Personal projects",
        items: [
          { name: "BMW i3 dashboard", text: "It tracks what my electric BMW costs to run: charging, consumption, battery health, and what petrol or diesel would have cost instead.", with: "Next.js, TypeScript, Supabase, BMW CarData API" },
          { name: "Tasca cá, tasca lá", text: "A map of tascas, Portugal’s small, no-frills restaurants. People can suggest the ones that are missing.", with: "Next.js, TypeScript, Supabase, MapLibre" },
          { name: "Explico-te Línguas", text: "A website for a private language tutor, with timetables, prices and a booking form.", with: "React, MUI, PocketBase" },
        ],
      },
      {
        title: "While studying",
        items: [
          { name: "Smart lockers", text: "An app that lets people store and swap parcels using smart lockers. A group project from my master’s.", with: "Angular, Docker, Kubernetes" },
          { name: "Bins that say when they’re full", text: "Sensors measure how full each bin is, so collection rounds can be planned around it.", with: "Angular, Arduino, C#" },
        ],
      },
    ],
  },
  research: {
    title: "I taught software to watch YouTube",
    text: "My master’s thesis analyses videos: what’s on screen, what’s said and what’s written. It scored 18 out of 20 and led to a paper published by Springer.",
    paper: "Read the paper", thesis: "Read the thesis", code: "View the code",
    alt: "João Bragança at a table, holding a pen and looking to the side",
    boxes: ["person", "glasses", "pen"],
  },
  life: {
    title: "Good coffee, a bit of running, a bit of gym, quiet views, and an old BMW that always needs something.",
    coffee: "An espresso machine pouring a coffee next to a grinder",
  },
  contact: { title: "Need something built?", car: "The same BMW at night, headlights on" },
};

export type Content = typeof en;

const pt: Content = {
  title: "João Bragança — Engenheiro Informático no Porto",
  description: "Engenheiro Informático. Faço aplicações web que lidam com muitos dados, em React, Angular e TypeScript. Atualmente na Critical TechWorks (BMW Group).",
  share: "João Bragança, Engenheiro Informático no Porto, a conduzir um BMW cabrio preto na neve",
  sections: "Secções",
  nav: { career: "Percurso", projects: "Projetos", research: "Tese", life: "Tempo livre", contact: "Contacto" },
  other: { label: "EN", name: "View in English", href: "/" },
  drive: {
    intro: "Engenheiro Informático no Porto.",
    email: "Envia-me email",
    curious: ["Gosto de perceber", "como as coisas funcionam"],
    scroll: "Faz scroll para conduzir", careerTitle: "O meu percurso ao longo dos anos",
    stops: "Paragens do percurso",
    car: "Ilustração de um BMW E36 Cabrio a andar, com o João ao volante",
    boxes: ["condutor", "roda da frente", "roda de trás", "retrovisor", "farolim"],
    seasons: { spring: "Primavera", summer: "Verão", autumn: "Outono", winter: "Inverno" }, respray: "Pintar", painting: "A pintar", sound: "Som", stop: "Encostar", go: "Arrancar",
    career: [
      {
        tab: "Curso", role: "Licenciatura em Engenharia Informática", place: "ESTG, Politécnico do Porto", dates: "De setembro de 2019 a agosto de 2022",
        text: "Três anos a aprender a fazer software. Antes de acabar o último ano, já tinha o meu primeiro emprego.",
        with: "",
      },
      {
        tab: "NOS", role: "Full Stack Developer", place: "NOS", dates: "De março a setembro de 2022",
        text: "Fiz parte da migração de processos em Access e VBA para uma aplicação web em SEAN stack. Fui pioneiro no que tocou à automatização e otimização de processos, deploys e metodologias de desenvolvimento.",
        with: "Angular, Node.js, SQL, Jenkins",
      },
      {
        tab: "DEUS", role: "Frontend Developer", place: "DEUS: human(ity)-centered AI", dates: "De setembro de 2022 a julho de 2025",
        text: "Liderei o frontend do Influencer Monitor, uma plataforma que ajudou organismos de autorregulação (SRO) a identificar infrações em conteúdos de influencers. Dashboards, pesquisa e ações com ajuda de IA. Também fiz protótipos de funcionalidades novas com IA, que foram testados durante o meu mestrado.",
        with: "React, TypeScript, React Query, MUI, Azure",
      },
      {
        tab: "Mestrado", role: "Mestrado em Engenharia Informática", place: "ESTG, Politécnico do Porto", dates: "De setembro de 2022 a dezembro de 2024",
        text: "Fiz o mestrado enquanto trabalhava na DEUS. Para a minha tese, desenvolvi uma ferramenta de análise de vídeos de influencers que permitia detetar objetos, logótipos, transcrição e texto. Com este trabalho também consegui publicar um artigo de investigação na Springer.",
        with: "Python, YOLOv8, Whisper, microsserviços",
      },
      {
        tab: "BMW", role: "Full Stack Developer", place: "Critical TechWorks, para a BMW Group", dates: "Desde julho de 2025",
        text: "Trabalho no software que está por trás da venda de carros da BMW Group, incluindo preços e descontos. Desenvolvo o frontend, as API, os serviços que os suportam e a cloud, para além de fazer operações 24/7.",
        with: "Angular, GraphQL, AWS, Terraform",
      },
    ],
  },
  tools: "Ferramentas que uso",
  projects: {
    title: "Alguns projetos que fiz",
    code: "Ver o código", demo: "Ver a demo",
    groups: [
      {
        title: "Projetos pessoais",
        items: [
          { name: "Dashboard do BMW i3", text: "Mostra quanto me custa andar com o meu BMW elétrico: carregamentos, consumo, estado da bateria e quanto teria gasto se fosse a gasolina ou a gasóleo. Isto tudo automatizado e atualizado diariamente.", with: "Next.js, TypeScript, Supabase, API BMW CarData" },
          { name: "Tasca cá, tasca lá", text: "Um mapa das tascas portuguesas. Falta alguma? Qualquer pessoa a pode sugerir.", with: "Next.js, TypeScript, Supabase, MapLibre" },
          { name: "Explico-te Línguas", text: "Um site para quem dá explicações de línguas, com horários, preços e um formulário para marcar aulas.", with: "React, MUI, PocketBase" },
        ],
      },
      {
        title: "Enquanto estudava",
        items: [
          { name: "Cacifos inteligentes", text: "Uma aplicação para guardar e trocar encomendas através de cacifos inteligentes. Trabalho de grupo do mestrado.", with: "Angular, Docker, Kubernetes" },
          { name: "Caixotes do lixo que avisam quando estão cheios", text: "Sensores que medem a ocupação de lixo dentro de contentores. Desta forma, conseguimos planear as voltas da recolha eficazmente.", with: "Angular, Arduino, C#" },
        ],
      },
    ],
  },
  research: {
    title: "Multimedia data extraction and analysis tool: focus on video and image processing",
    text: "A minha tese de mestrado analisa vídeos: o que aparece, o que se diz e o que está escrito. Tive 18 valores e a tese deu origem a um artigo publicado pela Springer.",
    paper: "Ler o artigo", thesis: "Ler a tese", code: "Ver o código",
    alt: "João Bragança sentado a uma mesa, com uma caneta na mão, a olhar para o lado",
    boxes: ["pessoa", "óculos", "caneta"],
  },
  life: {
    title: "Bom café, umas corridas, algum ginásio, boas paisagens e um BMW antigo que precisa sempre de alguma coisa.",
    coffee: "Uma máquina de café a tirar um expresso, ao lado de um moinho",
  },
  contact: { title: "Tens alguma coisa que gostarias de criar?", car: "O mesmo BMW à noite, com os faróis ligados" },
};

export const content: Record<Lang, Content> = { en, pt };
