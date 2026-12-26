export type Lang = "en" | "pt";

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
  sections: "Sections",
  nav: { career: "Career", projects: "Projects", research: "Thesis", life: "Life", contact: "Contact" },
  other: { label: "PT", name: "Ver em português", href: "/pt" },
  drive: {
    intro: "Software engineer in Porto. I make complicated things easy to drive.",
    email: "Email me",
    curious: ["I like knowing", "how things work"],
    careerTitle: "My career so far",
    stops: "Career stops",
    car: "Illustration of a BMW E36 Cabrio driving, with João at the wheel",
    boxes: ["driver", "front wheel", "back wheel", "mirror", "tail lamp"],
    toWinter: "Winter", toSummer: "Summer", respray: "Respray", painting: "Painting", stop: "Pull over", go: "Drive",
    career: [
      {
        tab: "Degree", role: "Software Engineering degree", place: "ESTG, Polytechnic of Porto", dates: "September 2019 to August 2022",
        text: "Three years learning how software is built. Before the last one was over, I already had my first developer job.",
        with: "",
      },
      {
        tab: "NOS", role: "Full Stack Developer", place: "NOS", dates: "March to September 2022",
        text: "I replaced processes that lived in Access and VBA with a proper web application, and pushed the team towards automated testing and deployment. Releases went from up to an hour to about ten minutes.",
        with: "Angular, Node.js, SQL, Jenkins",
      },
      {
        tab: "DEUS", role: "Frontend Developer", place: "DEUS: human(ity)-centered AI", dates: "September 2022 to July 2025",
        text: "I led the front end of a platform that monitors influencer content: dashboards, search, and boxes drawn over what the AI detected. I also prototyped new AI features, built shared components and ran releases.",
        with: "React, TypeScript, React Query, MUI, Azure",
      },
      {
        tab: "Master’s", role: "Software Engineering master’s", place: "ESTG, Polytechnic of Porto", dates: "September 2022 to December 2024",
        text: "I studied for it while working at DEUS. My thesis taught software to understand YouTube videos, and led to a paper published by Springer.",
        with: "Python, YOLOv8, Whisper, microservices",
      },
      {
        tab: "BMW", role: "Full Stack Developer", place: "Critical TechWorks, for BMW Group", dates: "July 2025 to today",
        text: "I work on the software behind BMW Group car sales, including pricing and discounts. I build the screens, the APIs and services under them and the cloud they run on, and I help fix things when production needs it.",
        with: "Angular, GraphQL, AWS, Terraform",
      },
    ],
  },
  tools: "Tools I use",
  projects: {
    title: "Things I’ve built in the garage",
    code: "See the code",
    items: [
      { name: "Explico-te Línguas", text: "A website for a private language tutor, with schedules, prices and a booking form.", with: "React, MUI, PocketBase" },
      { name: "Smart lockers", text: "An app that lets people store and exchange orders through smart lockers. Built during my master’s.", with: "Angular, Docker, Kubernetes" },
      { name: "Bins that call for pickup", text: "Sensors report how full each waste container is, so collection routes can be planned around it.", with: "Angular, Arduino, C#" },
    ],
  },
  research: {
    title: "I taught software to watch YouTube",
    text: "My master’s thesis pulls meaning out of video: what is on screen, what is said, what is written. It scored 18 out of 20 and led to a paper published by Springer.",
    paper: "Read the paper", code: "See the code",
    alt: "João Bragança at a table, holding a pen and looking to the side",
    boxes: ["person", "glasses", "pen"],
  },
  life: {
    title: "Good coffee, long runs, heavy weights, quiet forests, and an old BMW that always needs something.",
    coffee: "An espresso machine pouring a coffee next to a grinder",
  },
  contact: { title: "Need something built?", car: "The same BMW at night, headlights on" },
};

export type Content = typeof en;

const pt: Content = {
  title: "João Bragança — Engenheiro de software no Porto",
  description: "Engenheiro de software que cria aplicações web com muitos dados em React, Angular e TypeScript. Atualmente na Critical TechWorks (BMW Group).",
  sections: "Secções",
  nav: { career: "Percurso", projects: "Projetos", research: "Tese", life: "Vida", contact: "Contacto" },
  other: { label: "EN", name: "View in English", href: "/" },
  drive: {
    intro: "Engenheiro de software no Porto. Torno coisas complicadas fáceis de conduzir.",
    email: "Enviar email",
    curious: ["Gosto de perceber", "como tudo funciona"],
    careerTitle: "O meu percurso até agora",
    stops: "Paragens do percurso",
    car: "Ilustração de um BMW E36 Cabrio em andamento, com o João ao volante",
    boxes: ["condutor", "roda da frente", "roda de trás", "espelho", "farolim"],
    toWinter: "Inverno", toSummer: "Verão", respray: "Pintar", painting: "A pintar", stop: "Encostar", go: "Arrancar",
    career: [
      {
        tab: "Curso", role: "Licenciatura em Engenharia Informática", place: "ESTG, Politécnico do Porto", dates: "Setembro de 2019 a agosto de 2022",
        text: "Três anos a aprender como se constrói software. Antes de acabar o último, já tinha o meu primeiro emprego como programador.",
        with: "",
      },
      {
        tab: "NOS", role: "Full Stack Developer", place: "NOS", dates: "Março a setembro de 2022",
        text: "Substituí processos que viviam em Access e VBA por uma aplicação web a sério, e puxei a equipa para testes e deploys automáticos. Lançar uma versão passou de até uma hora para cerca de dez minutos.",
        with: "Angular, Node.js, SQL, Jenkins",
      },
      {
        tab: "DEUS", role: "Frontend Developer", place: "DEUS: human(ity)-centered AI", dates: "Setembro de 2022 a julho de 2025",
        text: "Liderei o front end de uma plataforma que monitoriza conteúdo de influenciadores: dashboards, pesquisa e caixas desenhadas sobre o que a IA detetava. Também fiz protótipos de novas funcionalidades de IA, criei componentes partilhados e geri os lançamentos.",
        with: "React, TypeScript, React Query, MUI, Azure",
      },
      {
        tab: "Mestrado", role: "Mestrado em Engenharia Informática", place: "ESTG, Politécnico do Porto", dates: "Setembro de 2022 a dezembro de 2024",
        text: "Fi-lo enquanto trabalhava na DEUS. A minha tese ensinou software a perceber vídeos do YouTube e deu origem a um artigo publicado pela Springer.",
        with: "Python, YOLOv8, Whisper, microsserviços",
      },
      {
        tab: "BMW", role: "Full Stack Developer", place: "Critical TechWorks, para o BMW Group", dates: "Julho de 2025 até hoje",
        text: "Trabalho no software por trás da venda de carros do BMW Group, incluindo preços e descontos. Construo os ecrãs, as APIs e os serviços que os suportam e a cloud onde correm, e ajudo a resolver problemas em produção.",
        with: "Angular, GraphQL, AWS, Terraform",
      },
    ],
  },
  tools: "Ferramentas que uso",
  projects: {
    title: "Coisas que construí na garagem",
    code: "Ver o código",
    items: [
      { name: "Explico-te Línguas", text: "Um site para explicações de línguas, com horários, preços e formulário de marcação.", with: "React, MUI, PocketBase" },
      { name: "Cacifos inteligentes", text: "Uma aplicação para guardar e trocar encomendas através de cacifos inteligentes. Feita durante o mestrado.", with: "Angular, Docker, Kubernetes" },
      { name: "Contentores que pedem recolha", text: "Sensores indicam o nível de cada contentor de lixo, para planear as rotas de recolha em função disso.", with: "Angular, Arduino, C#" },
    ],
  },
  research: {
    title: "Ensinei software a ver YouTube",
    text: "A minha tese de mestrado extrai significado de vídeos: o que aparece, o que é dito e o que está escrito. Teve 18 valores e deu origem a um artigo publicado pela Springer.",
    paper: "Ler o artigo", code: "Ver o código",
    alt: "João Bragança sentado a uma mesa, com uma caneta na mão, a olhar para o lado",
    boxes: ["pessoa", "óculos", "caneta"],
  },
  life: {
    title: "Bom café, corridas longas, pesos pesados, florestas sossegadas e um BMW antigo que precisa sempre de qualquer coisa.",
    coffee: "Uma máquina de café expresso a tirar um café, ao lado de um moinho",
  },
  contact: { title: "Vamos construir alguma coisa?", car: "O mesmo BMW à noite, com os faróis ligados" },
};

export const content: Record<Lang, Content> = { en, pt };
