import Image from "next/image";
import Car from "./car";
import Coffee from "./coffee";
import { content, showPortuguese, type Lang } from "./content";
import Drive from "./drive";
import Garage from "./garage";
import { Book, Code, GitHub, LinkedIn, Mail } from "./icons";
import Reveal from "./reveal";
import Weather from "./weather";

const tools = ["React", "Angular", "TypeScript", "Node.js", "AWS", "Terraform", "GraphQL", "Python"];
const boxes = [
  { left: "6%", top: "9%", width: "89%", height: "90%" },
  { left: "45.5%", top: "28.5%", width: "36%", height: "14%" },
  { left: "52%", top: "82.5%", width: "31.5%", height: "15.5%" },
];

export default function Home({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <>
      <nav className="nav" aria-label={t.sections}>
        {Object.entries(t.nav).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        {showPortuguese && <a className="lang" href={t.other.href} hrefLang={t.other.label === "PT" ? "pt-PT" : "en-GB"} aria-label={`${t.other.label}: ${t.other.name}`}>{t.other.label}</a>}
      </nav>

      <main>
        <Drive t={t.drive} />

        <section className="tools" aria-label={t.tools}>
          {/* The second copy fills the gap the first leaves, so the loop has no seam. */}
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined}>
              {tools.map((name) => <li key={name}>{name}</li>)}
            </ul>
          ))}
        </section>

        <Reveal id="projects" sound="doors" className="projects">
          <h2>{t.projects.title}</h2>
          <Garage t={t.projects} />
        </Reveal>

        <Reveal id="research" className="research">
          <div className="photo">
            <Image src="/me.png" alt={t.research.alt} width={761} height={900} sizes="(min-width: 900px) 34vw, 90vw" />
            {boxes.map((style, i) => <span key={i} className="box" style={style}><b>{t.research.boxes[i]}</b></span>)}
          </div>
          <div>
            <h2>{t.research.title}</h2>
            <p>{t.research.text}</p>
            <div className="actions">
              <a className="btn" href="https://link.springer.com/chapter/10.1007/978-3-031-83117-1_27"><Book />{t.research.paper}</a>
              <a className="btn quiet" href="https://hdl.handle.net/10400.22/26891"><Book />{t.research.thesis}</a>
              <a className="btn quiet" href="https://github.com/joaobraganca555/ExtractionAnalysisTool"><Code />{t.research.code}</a>
            </div>
          </div>
        </Reveal>

        <Reveal id="life" sound="coffee" className="life">
          <h2>{t.life.title}</h2>
          <Coffee label={t.life.coffee} />
        </Reveal>

        <Reveal id="contact" sound="lights" className="contact">
          <div className="stars" />
          <div className="beam" />
          <div className="contact-text">
            <h2>{t.contact.title}</h2>
            <a className="mail" href="mailto:joaobraganca555@gmail.com"><Mail />joaobraganca555@gmail.com</a>
            <p>
              <a href="https://github.com/joaobraganca555"><GitHub />GitHub</a>
              <a href="https://www.linkedin.com/in/joaobraganca555"><LinkedIn />LinkedIn</a>
            </p>
          </div>
          <div className="car-wrap"><Car label={t.contact.car} /></div>
          <div className="road" />
          <Weather />
        </Reveal>
      </main>
    </>
  );
}
