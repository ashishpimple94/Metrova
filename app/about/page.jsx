import Footer from "../components/Footer";
import GoldenMotion from "../components/GoldenMotion";
import "../golden/inner.css";
import "../golden/design-system.css";

export const metadata = {title: "About | Metrova", description: "We’re building AI agents and solutions that make technology work for people and businesses.", alternates: { canonical: "/about" }};

export default function About() {
  return (
    <>
      <div className={"top fibre-page-hero"}>
        <canvas id={"fibres"} aria-hidden={"true"} />
        <div className={"shade"} />
        <header className={"wrap"}>
          <a className={"brand"} href={"/"} aria-label={"Metrova home"}>
            <span className={"mark"} aria-hidden={"true"}>
              <i />
              <i />
              <i />
              <i />
            </span>{"METROVA"}
          </a>
          <button className={"burger"} aria-label={"Toggle navigation"} aria-expanded={"false"} aria-controls={"navpanel"}><span aria-hidden="true" /></button>
          <div className={"navpanel"} id={"navpanel"}>
            <nav className={"mainnav"} aria-label={"Main navigation"}>
              <a className={"navlink"} href={"/about"} aria-current={"page"}>{"About"}</a>
              <a className={"navlink"} href={"/products"}>{"Products"}</a>
              <a className={"navlink"} href={"/solutions"}>{"Solutions"}</a>
            </nav>
            <div className={"actions"}>
              <a className={"navlink"} href={"https://zorvyn.metrova.in"} target={"_blank"} rel={"noopener noreferrer"}>{"Explore Zorvyn"}</a>
              <a className={"pill"} href={"/contact#inquiry"}>{"Contact sales"}</a>
            </div>
          </div>
        </header>
        <div className={"wrap intro"}>
          <span className={"eyebrow"}>{"About"}</span>
          <h1>{"Intelligence with purpose."}</h1>
          <p>{"We’re building AI agents and solutions that make technology work for people and businesses."}</p>
        </div>
      </div>
      <main>
        <section data-reveal="" className={"section wrap split"}>
          <div>
            <span className={"eyebrow"}>{"Who we are"}</span>
            <h2>{"Practical AI for an ambitious world."}</h2>
            <p>{"Metrova is an AI technology startup developing intelligent agents and custom solutions. We focus on making AI practical: helping teams simplify repetitive work, create better digital experiences, and connect the tools they use every day."}</p>
            <a className={"button"} href={"/products"}>{"Explore our products"}</a>
          </div>
          <div className={"statement"}>{"Our ambition is simple: make intelligent technology a natural part of how businesses operate."}</div>
        </section>
        <section data-reveal="" className={"section wrap line"}>
          <h2>{"What guides us"}</h2>
          <div className={"cards"}>
            <article className={"card"} data-reveal="">
              <div className={"icon"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect x={"4"} y={"5"} width={"16"} height={"15"} rx={"4"} />
                  <path d={"M12 2v3M8 11h.01M16 11h.01M8 16h8M2 10v5M22 10v5"} />
                </svg>
              </div>
              <h3>{"Human-first intelligence"}</h3>
              <p>{"Design AI around real people, their goals and the decisions they need to make."}</p>
            </article>
            <article className={"card"} data-reveal="">
              <div className={"icon"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <circle cx={"5"} cy={"5"} r={"2.5"} />
                  <circle cx={"19"} cy={"19"} r={"2.5"} />
                  <path d={"M7.5 5H17a2 2 0 0 1 2 2v9.5M5 7.5V17a2 2 0 0 0 2 2h9.5M10 9h4v6h-4z"} />
                </svg>
              </div>
              <h3>{"Useful automation"}</h3>
              <p>{"Focus on workflows where automation can remove friction and give teams time back."}</p>
            </article>
            <article className={"card"} data-reveal="">
              <div className={"icon"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"m12 2 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5"} />
                </svg>
              </div>
              <h3>{"Built to evolve"}</h3>
              <p>{"Approach AI solutions as products that can adapt with changing business needs."}</p>
            </article>
          </div>
        </section>
        <section data-reveal="" className={"section wrap"}>
          <div className={"callout"}>
            <div>
              <h2>{"Build what comes next."}</h2>
              <p>{"Let's explore how AI can support your business."}</p>
            </div>
            <a href={"/contact#inquiry"} className={"button primary"}>{"Talk to Metrova"}</a>
          </div>
        </section>
      </main>
      <Footer contactPage={false} />
      <GoldenMotion home={false} />
    </>
  );
}
