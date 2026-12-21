import Footer from "../components/Footer";
import GoldenMotion from "../components/GoldenMotion";
import "../golden/inner.css";
import "../golden/design-system.css";

export const metadata = {title: "Solutions | Metrova", description: "Explore AI agents, intelligent automation and custom AI solutions shaped around your business.", alternates: { canonical: "/solutions" }};

export default function Solutions() {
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
              <a className={"navlink"} href={"/about"}>{"About"}</a>
              <a className={"navlink"} href={"/products"}>{"Products"}</a>
              <a className={"navlink"} href={"/solutions"} aria-current={"page"}>{"Solutions"}</a>
            </nav>
            <div className={"actions"}>
              <a className={"navlink"} href={"https://zorvyn.metrova.in"} target={"_blank"} rel={"noopener noreferrer"}>{"Explore Zorvyn"}</a>
              <a className={"pill"} href={"/contact#inquiry"}>{"Contact sales"}</a>
            </div>
          </div>
        </header>
        <div className={"wrap intro"}>
          <span className={"eyebrow"}>{"Solutions"}</span>
          <h1>{"Turn complexity into capability."}</h1>
          <p>{"Explore AI agents, intelligent automation and custom AI solutions shaped around your business."}</p>
        </div>
      </div>
      <main>
        <section data-reveal="" className={"section wrap"}>
          <h2>{"Solutions designed around your work."}</h2>
          <div className={"solution-list"}>
            <article className={"solution"} id={"agents"} data-reveal="">
              <div>
                <div className={"icon"}>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <rect x={"4"} y={"5"} width={"16"} height={"15"} rx={"4"} />
                    <path d={"M12 2v3M8 11h.01M16 11h.01M8 16h8M2 10v5M22 10v5"} />
                  </svg>
                </div>
                <h3>{"AI agents"}</h3>
                <p>{"Specialized agents for digital tasks and team workflows."}</p>
              </div>
              <div>
                <ul>
                  <li>{"Content and marketing assistance"}</li>
                  <li>{"Research, summarization and knowledge workflows"}</li>
                  <li>{"Task-focused assistants with human review"}</li>
                </ul>
                <a className={"button"} style={{"marginTop": "18px"}} href={"/contact?interest=AI%20agents"}>{"Discuss AI agents"}</a>
              </div>
            </article>
            <article className={"solution"} id={"automation"} data-reveal="">
              <div>
                <div className={"icon"}>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <circle cx={"5"} cy={"5"} r={"2.5"} />
                    <circle cx={"19"} cy={"19"} r={"2.5"} />
                    <path d={"M7.5 5H17a2 2 0 0 1 2 2v9.5M5 7.5V17a2 2 0 0 0 2 2h9.5M10 9h4v6h-4z"} />
                  </svg>
                </div>
                <h3>{"Intelligent automation"}</h3>
                <p>{"Explore ways to connect manual processes and reduce repetitive work."}</p>
              </div>
              <div>
                <ul>
                  <li>{"Document and data processing workflows"}</li>
                  <li>{"Automated notifications and reporting"}</li>
                  <li>{"Integrations with business tools"}</li>
                </ul>
                <a className={"button"} style={{"marginTop": "18px"}} href={"/contact?interest=Automation"}>{"Discuss automation"}</a>
              </div>
            </article>
            <article className={"solution"} id={"custom-ai"} data-reveal="">
              <div>
                <div className={"icon"}>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"m12 2 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5"} />
                  </svg>
                </div>
                <h3>{"Custom AI development"}</h3>
                <p>{"AI-powered applications built around your specific requirements."}</p>
              </div>
              <div>
                <ul>
                  <li>{"AI-enabled web applications and dashboards"}</li>
                  <li>{"Agent and language model integrations"}</li>
                  <li>{"Prototypes designed to evolve into scalable systems"}</li>
                </ul>
                <a className={"button"} style={{"marginTop": "18px"}} href={"/contact?interest=Custom%20AI"}>{"Discuss custom AI"}</a>
              </div>
            </article>
          </div>
        </section>
        <section data-reveal="" className={"section wrap line"}>
          <h2>{"How we approach your project"}</h2>
          <div className={"cards"}>
            <article className={"card"} data-reveal="">
              <h3>{"Discover"}</h3>
              <p>{"Understand your use case, workflows and constraints."}</p>
            </article>
            <article className={"card"} data-reveal="">
              <h3>{"Design"}</h3>
              <p>{"Define the solution, integrations and the role of AI."}</p>
            </article>
            <article className={"card"} data-reveal="">
              <h3>{"Build & refine"}</h3>
              <p>{"Develop, evaluate and iterate around practical requirements."}</p>
            </article>
          </div>
        </section>
        <section data-reveal="" className={"section wrap"}>
          <div className={"callout"}>
            <div>
              <h2>{"Have a workflow in mind?"}</h2>
              <p>{"Tell us what you want to automate."}</p>
            </div>
            <a className={"button primary"} href={"/contact#inquiry"}>{"Start a conversation"}</a>
          </div>
        </section>
      </main>
      <Footer contactPage={false} />
      <GoldenMotion home={false} />
    </>
  );
}
