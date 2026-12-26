import Image from "next/image";

const jobs = [
  {
    when: "Jul 2025 – now",
    role: "Software Engineer, full stack",
    where: "Critical TechWorks · BMW Group",
    text: "Sales software for BMW Group: pricing, discounts and the business rules behind a car sale. Angular front ends on top of GraphQL (AWS AppSync), Lambda and DynamoDB, with the infrastructure in Terraform.",
  },
  {
    when: "Sep 2022 – Jul 2025",
    role: "Frontend Engineer",
    where: "DEUS: human(ity)-centered AI",
    text: "Led the front end of an influencer content monitoring platform. Dashboards, dynamic tables and search over AI-generated data, bounding boxes drawn from model coordinates, and fewer redundant API calls through React Query.",
  },
  {
    when: "Mar 2022 – Sep 2022",
    role: "Full Stack Developer, part-time",
    where: "NOS",
    text: "Replaced Access and VBA processes with an Angular, Node.js and SQL app. Introduced Jenkins pipelines that cut a release from 30–60 minutes to about 10.",
  },
];

const stack = [
  ["Front end", "React, Angular, TypeScript, Redux, React Query, Tailwind, MUI"],
  ["Back end & cloud", "Node.js, AWS Lambda, DynamoDB, AppSync, SQS, Terraform, Azure"],
  ["Delivery", "Jenkins CI/CD, feature branches, SemVer, Swagger, Scrum"],
  ["AI", "Python, YOLOv8, Whisper, OCR, Claude Code, GitHub Copilot"],
];

export default function Home() {
  return (
    <>
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 text-sm md:px-10">
        <a href="#top" className="font-semibold">
          João Bragança
        </a>
        <nav className="flex gap-6">
          <a href="#work" className="hover:underline">Work</a>
          <a href="#research" className="hover:underline">Research</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      <main id="top">
        {/* HERO: the page, as seen by a detector */}
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 pt-8 md:grid-cols-[1.25fr_1fr] md:px-10 md:pt-16">
          <div>
            <h1 className="name text-[clamp(4.5rem,16vw,13rem)] font-extrabold uppercase leading-[0.8]">
              <span className="det block" data-det="first_name 0.99">João</span>
              <span className="det block text-cobalt" data-det="last_name 0.99">Bragança</span>
            </h1>
            <p className="mt-10 max-w-xl text-xl leading-snug md:text-2xl">
              I build the screens where large amounts of data have to make sense:
              dashboards, tables and sales tools. Front end first, full stack
              when the job needs it. Based in Porto.
            </p>
            <p className="mt-4 text-sm text-ink/70">
              Hover over things. A detector is watching this page.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <Image
              src="/me.png"
              alt="Portrait of João Bragança"
              width={1568}
              height={2354}
              priority
              className="block w-full"
            />
            <div className="box" style={{ left: "0%", top: "12%", width: "100%", height: "88%", "--c": "#1f3fbf", "--d": "0.4s" } as React.CSSProperties}>
              <span>person 0.99</span>
            </div>
            <div className="box" style={{ left: "24%", top: "13%", width: "42%", height: "61%", "--d": "0.9s" } as React.CSSProperties}>
              <span>engineer 0.97</span>
            </div>
            <div className="box" style={{ left: "0%", top: "0%", width: "100%", height: "46%", "--c": "#0b1659", "--d": "1.4s" } as React.CSSProperties}>
              <span>porto granite 0.94</span>
            </div>
          </div>
        </section>

        {/* WORK: dark film strip, one frame per job */}
        <section id="work" className="bg-deep py-24 text-tile">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
              Four years shipping interfaces for people who work with data all day.
            </h2>
            <ol className="mt-16 grid gap-px bg-tile/25 md:grid-cols-3">
              {jobs.map((j) => (
                <li key={j.where} className="det flex flex-col gap-4 bg-deep p-6 md:p-8" data-det={`job ${j.when}`}>
                  <time className="font-mono text-xs text-signal">{j.when}</time>
                  <h3 className="text-2xl font-semibold leading-tight">{j.role}</h3>
                  <p className="font-medium text-tile/80">{j.where}</p>
                  <p className="leading-relaxed text-tile/85">{j.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* STACK: a plain ledger, deliberately quiet */}
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <dl className="grid gap-y-8 md:grid-cols-[14rem_1fr]">
            {stack.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-xl font-bold text-cobalt">{k}</dt>
                <dd className="max-w-2xl border-b border-ink/15 pb-8 text-xl md:text-2xl">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* RESEARCH: paper page */}
        <section id="research" className="bg-white py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:px-10">
            <div>
              <h2 className="text-4xl font-bold leading-tight md:text-5xl">
                Teaching a pipeline to watch YouTube.
              </h2>
              <p className="mt-6 max-w-prose text-lg leading-relaxed">
                My M.Sc. thesis (18/20) was a microservice tool that pulls data
                out of video and images: YOLOv8 for object detection, Whisper
                for speech, OCR for on-screen text. It is the reason I enjoy
                putting model output on a screen at DEUS.
              </p>
            </div>
            <figure className="det self-start border-l-4 border-cobalt pl-6" data-det="citation 1.00">
              <blockquote className="font-serif text-xl leading-relaxed">
                Bragança, J., &amp; Silva, F. (2025). Unveiling the Secrets:
                In-Depth Analysis of YouTube Video Data and Metadata
                Extraction. ISAmI 2024, Springer.
              </blockquote>
              <figcaption className="mt-4">
                <a
                  className="font-medium text-cobalt underline underline-offset-4"
                  href="https://doi.org/10.1007/978-3-031-83117-1_27"
                >
                  Read the paper (doi:10.1007/978-3-031-83117-1_27)
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* CONTACT: azulejo finale */}
        <section id="contact" className="azulejo px-6 py-28 text-white md:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-4xl bg-cobalt p-8 md:p-12">
              <h2 className="text-4xl font-bold leading-tight md:text-7xl">
                Have a data-heavy interface that needs building?
              </h2>
              <a
                href="mailto:joaobraganca555@gmail.com"
                className="mt-10 inline-block break-all text-2xl font-semibold underline underline-offset-8 md:text-4xl"
              >
                joaobraganca555@gmail.com
              </a>
              <p className="mt-8 flex gap-6 text-lg">
                <a className="underline underline-offset-4" href="https://github.com/joaobraganca555">GitHub</a>
                <a className="underline underline-offset-4" href="https://www.linkedin.com/in/joaobraganca555">LinkedIn</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-6 py-8 text-sm text-ink/70 md:px-10">
        <p className="mx-auto max-w-7xl">
          M.Sc. Informatics Engineering, ESTG Polytechnic of Porto. Portuguese
          native, English B2.
        </p>
      </footer>
    </>
  );
}
