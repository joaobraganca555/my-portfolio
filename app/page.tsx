import Image from "next/image";
import Car from "./car";
import Coffee from "./coffee";
import Drive from "./drive";
import Reveal from "./reveal";
import Snow from "./snow";

const tools = ["React", "Angular", "TypeScript", "Node.js", "AWS", "Terraform", "GraphQL", "Python"];

export default function Home() {
  return (
    <>
      <nav className="nav" aria-label="Sections">
        <a href="#career">Career</a>
        <a href="#research">Research</a>
        <a href="#life">Life</a>
        <a href="#contact">Contact</a>
      </nav>

      <main>
        <Drive />

        <section className="tools" aria-label="Tools I use">
          <ul>
            {tools.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        <Reveal id="research" className="research">
          <div className="photo">
            <Image src="/me.png" alt="João Bragança at a table, holding a pen and looking to the side" width={761} height={900} sizes="(min-width: 900px) 40vw, 90vw" />
            <span className="box" style={{ left: "6%", top: "9%", width: "89%", height: "90%" }}><b>person</b></span>
            <span className="box" style={{ left: "45.5%", top: "28.5%", width: "36%", height: "14%" }}><b>glasses</b></span>
            <span className="box" style={{ left: "52%", top: "82.5%", width: "31.5%", height: "15.5%" }}><b>pen</b></span>
          </div>
          <div>
            <h2>I taught software to watch YouTube</h2>
            <p>
              My master&rsquo;s thesis pulls meaning out of video: what is on
              screen, what is said, what is written. It scored 18 out of 20 and
              led to a paper published by Springer.
            </p>
            <a className="btn" href="https://doi.org/10.1007/978-3-031-83117-1_27">Read the paper</a>
          </div>
        </Reveal>

        <Reveal id="life" className="life">
          <h2>Good coffee, long runs, heavy weights, quiet forests, and an old BMW that always needs something.</h2>
          <Coffee />
        </Reveal>

        <Reveal id="contact" className="contact">
          <div className="stars" />
          <div className="beam" />
          <div className="contact-text">
            <h2>Need something built?</h2>
            <a className="mail" href="mailto:joaobraganca555@gmail.com">joaobraganca555@gmail.com</a>
            <p>
              <a href="https://github.com/joaobraganca555">GitHub</a>
              <a href="https://www.linkedin.com/in/joaobraganca555">LinkedIn</a>
            </p>
          </div>
          <div className="car-wrap"><Car label="The same BMW at night, headlights on" /></div>
          <div className="road" />
          <Snow />
        </Reveal>
      </main>
    </>
  );
}
