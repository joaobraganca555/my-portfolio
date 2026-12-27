export type Lang = "en" | "pt";

// Portuguese is hidden for now. To bring it back, set this to true: the menu button,
// the search engine links and the /pt address all follow it.
export const showPortuguese = false;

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
    scroll: "Scroll to drive", careerTitle: "My career, year by year",
    stops: "Career stops",
    car: "Illustration of a BMW E36 Cabrio driving, with João at the wheel",
    boxes: ["driver", "front wheel", "back wheel", "mirror", "rear light"],
    seasons: { spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter" }, respray: "Respray", painting: "Painting", sound: "Sound", stop: "Pull over", go: "Drive",
    career: [
      {
        tab: "Degree", role: "Degree in Software Engineering", place: "ESTG, Polytechnic of Porto", dates: "September 2019 to August 2022",
        text: "Three years learning how software is built. Before the last one was over, I already had my first developer job.",
        with: "",
      },
      {
        tab: "NOS", role: "Full Stack Developer", place: "NOS", dates: "March to September 2022",
        text: "I replaced processes that lived in Access and VBA with a proper web application, and got the team into automated testing and deployment. A release could take up to an hour; I helped get that down to about ten minutes.",
        with: "Angular, Node.js, SQL, Jenkins",
      },
      {
        tab: "DEUS", role: "Frontend Developer", place: "DEUS: human(ity)-centered AI", dates: "September 2022 to July 2025",
        text: "I led the front end of a platform that monitors influencer content: dashboards, search, and boxes drawn over what the AI detected. I also prototyped new AI features, built shared components and ran releases.",
        with: "React, TypeScript, React Query, MUI, Azure",
      },
      {
        tab: "Master’s", role: "Master’s in Software Engineering", place: "ESTG, Polytechnic of Porto", dates: "September 2022 to December 2024",
        text: "I did it while working at DEUS. For my thesis, I built a tool that analyses influencer videos, picking out the objects, logos, speech and text in them. It led to a paper published by Springer.",
        with: "Python, YOLOv8, Whisper, microservices",
      },
      {
        tab: "BMW", role: "Full Stack Developer", place: "Critical TechWorks, for BMW Group", dates: "Since July 2025",
        text: "I work on the software behind BMW Group car sales, including pricing and discounts. I build the screens, the APIs and services under them and the cloud they run on, and I pitch in when something breaks in production.",
        with: "Angular, GraphQL, AWS, Terraform",
      },
    ],
  },
  tools: "Tools I use",
  projects: {
    title: "Things I’ve built in the garage",
    code: "View the code",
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
    paper: "Read the paper", code: "View the code",
    alt: "João Bragança at a table, holding a pen and looking to the side",
    boxes: ["person", "glasses", "pen"],
  },
  life: {
    title: "Good coffee, easy runs, lighter weights, quiet forests, and an old BMW that always needs something.",
    coffee: "An espresso machine pouring a coffee next to a grinder",
  },
  contact: { title: "Need something built?", car: "The same BMW at night, headlights on" },
};

export type Content = typeof en;

const pt: Content = {
  title: "João Bragança — Engenheiro de software no Porto",
  description: "Engenheiro de software. Desenvolvo aplicações web que lidam com muitos dados, em React, Angular e TypeScript. Atualmente na Critical TechWorks (BMW Group).",
  sections: "Secções",
  nav: { career: "Percurso", projects: "Projetos", research: "Tese", life: "Lazer", contact: "Contacto" },
  other: { label: "EN", name: "View in English", href: "/" },
  drive: {
    intro: "Engenheiro de software no Porto. Pego em coisas complicadas e ponho-as a andar.",
    email: "Enviar email",
    curious: ["Gosto de saber como", "as coisas funcionam"],
    scroll: "Desliza para arrancar", careerTitle: "O meu percurso, ano a ano",
    stops: "Paragens do percurso",
    car: "Ilustração de um BMW E36 Cabrio em andamento, com o João ao volante",
    boxes: ["condutor", "roda da frente", "roda de trás", "espelho", "farolim"],
    seasons: { spring: "Primavera", summer: "Verão", autumn: "Outono", winter: "Inverno" }, respray: "Pintar", painting: "A pintar", sound: "Som", stop: "Encostar", go: "Arrancar",
    career: [
      {
        tab: "Curso", role: "Licenciatura em Engenharia Informática", place: "ESTG, Politécnico do Porto", dates: "De setembro de 2019 a agosto de 2022",
        text: "Três anos a aprender como se constrói software. Ainda não tinha acabado o último e já trabalhava como programador.",
        with: "",
      },
      {
        tab: "NOS", role: "Full Stack Developer", place: "NOS", dates: "De março a setembro de 2022",
        text: "Substituí processos que viviam em Access e VBA por uma aplicação web a sério, e puxei pela equipa para automatizar testes e lançamentos. Lançar uma versão chegava a demorar uma hora; passou a demorar cerca de dez minutos.",
        with: "Angular, Node.js, SQL, Jenkins",
      },
      {
        tab: "DEUS", role: "Frontend Developer", place: "DEUS: human(ity)-centered AI", dates: "De setembro de 2022 a julho de 2025",
        text: "Liderei o front end de uma plataforma que monitoriza conteúdo de influenciadores: dashboards, pesquisa e caixas desenhadas sobre o que a IA detetava. Também fiz protótipos de novas funcionalidades de IA, criei componentes partilhados e tratei dos lançamentos.",
        with: "React, TypeScript, React Query, MUI, Azure",
      },
      {
        tab: "Mestrado", role: "Mestrado em Engenharia Informática", place: "ESTG, Politécnico do Porto", dates: "De setembro de 2022 a dezembro de 2024",
        text: "Fiz o mestrado enquanto trabalhava na DEUS. Na tese, criei uma ferramenta que analisa vídeos de influenciadores e identifica objetos, logótipos, o que é dito e o texto que aparece. Deu origem a um artigo publicado pela Springer.",
        with: "Python, YOLOv8, Whisper, microsserviços",
      },
      {
        tab: "BMW", role: "Full Stack Developer", place: "Critical TechWorks, para o BMW Group", dates: "Desde julho de 2025",
        text: "Trabalho no software por trás das vendas de automóveis do BMW Group, incluindo preços e descontos. Faço os ecrãs, as API e os serviços que os alimentam e a cloud onde tudo corre, e dou uma ajuda quando algo falha em produção.",
        with: "Angular, GraphQL, AWS, Terraform",
      },
    ],
  },
  tools: "Ferramentas que uso",
  projects: {
    title: "Feito na garagem",
    code: "Ver o código",
    groups: [
      {
        title: "Projetos pessoais",
        items: [
          { name: "Dashboard do BMW i3", text: "Mostra quanto me custa andar no meu BMW elétrico: carregamentos, consumo, saúde da bateria e o que teria gasto a gasolina ou a gasóleo.", with: "Next.js, TypeScript, Supabase, API BMW CarData" },
          { name: "Tasca cá, tasca lá", text: "Um mapa de tascas espalhadas por Portugal. Se faltar alguma, qualquer pessoa pode sugeri-la.", with: "Next.js, TypeScript, Supabase, MapLibre" },
          { name: "Explico-te Línguas", text: "Um site de explicações de línguas, com horários, preços e formulário de marcação.", with: "React, MUI, PocketBase" },
        ],
      },
      {
        title: "Durante os estudos",
        items: [
          { name: "Cacifos inteligentes", text: "Uma aplicação para guardar e trocar encomendas em cacifos inteligentes. Trabalho de grupo do mestrado.", with: "Angular, Docker, Kubernetes" },
          { name: "Contentores que avisam quando estão cheios", text: "Sensores medem o nível de cada contentor do lixo, para planear a recolha a partir daí.", with: "Angular, Arduino, C#" },
        ],
      },
    ],
  },
  research: {
    title: "Ensinei um programa a ver YouTube",
    text: "A minha tese de mestrado interpreta vídeos: o que se vê, o que se diz e o que está escrito. Teve 18 valores e deu origem a um artigo publicado pela Springer.",
    paper: "Ler o artigo", code: "Ver o código",
    alt: "João Bragança sentado a uma mesa, com uma caneta na mão, a olhar para o lado",
    boxes: ["pessoa", "óculos", "caneta"],
  },
  life: {
    title: "Bom café, corridas curtas, pesos mais leves, o sossego da floresta e um BMW antigo que tem sempre qualquer coisa para arranjar.",
    coffee: "Uma máquina de café expresso a tirar um café, ao lado de um moinho de café",
  },
  contact: { title: "Vamos construir alguma coisa?", car: "O mesmo BMW à noite, com os faróis ligados" },
};

export const content: Record<Lang, Content> = { en, pt };
