import Footer from "./components/Footer";
import GoldenMotion from "./components/GoldenMotion";
import "./golden/home.css";
import "./golden/design-system.css";

export const metadata = {title: "Metrova — Intelligence that works.", description: "Metrova builds AI agents and intelligent automation solutions for ambitious businesses.", alternates: { canonical: "/" }};

export default function Home() {
  return (
    <>
      <section className={"fibre-track"} aria-label={"Metrova scroll experience"}>
        <div className={"fibre-stage"} id={"fibre-stage"}>
          <canvas id={"fibres"} aria-hidden={"true"} />
          <div className={"fibre-signal"} aria-hidden={"true"}>
            <i />
          </div>
          <div className={"fibre-shade"} aria-hidden={"true"} />
          <div className={"fibre-nav"}>
            <header>
              <a className={"brand"} href={"/"} aria-label={"Metrova home"}>
                <span className={"mark"} aria-hidden={"true"}>
                  <i />
                  <i />
                  <i />
                  <i />
                </span>{"METROVA"}
              </a>
              <button className={"burger"} aria-label={"Toggle navigation"} aria-expanded={"false"} aria-controls={"navpanel"}>
                <span aria-hidden="true" />
              </button>
              <div className={"navpanel"} id={"navpanel"}>
                <nav className={"mainnav"} aria-label={"Main navigation"}>
                  <a className={"navlink"} href={"/about"}>{"About"}</a>
                  <a className={"navlink"} href={"/products"}>{"Products"}</a>
                  <a className={"navlink"} href={"/solutions"}>{"Solutions"}</a>
                </nav>
                <div className={"actions"}>
                  <a className={"navlink"} href={"https://zorvyn.metrova.in"} target={"_blank"} rel={"noopener noreferrer"}>{"Explore Zorvyn"}</a>
                  <a className={"contact"} href={"/contact#inquiry"}>{"Contact sales"}</a>
                </div>
              </div>
            </header>
          </div>
          <div className={"story-copy story-hero"} data-story={"0"}>
            <span className={"story-kicker"}>{"AI intelligence"}</span>
            <h1>{"AI agents built"}
              <br />{" for the future."}
            </h1>
            <p>{"We build intelligent AI agents and automation solutions for ambitious businesses."}</p>
            <div className={"story-actions"}>
              <a className={"story-button primary explore-products"} href={"/products"}>{"Explore Products "}
                <span aria-hidden={"true"}>{"✦"}</span>
              </a>
              <a className={"story-button"} href={"/contact#inquiry"}>{"Request a demo"}</a>
            </div>
          </div>
          <div className={"story-copy story-platform"} data-story={"1"}>
            <span className={"story-kicker"}>{"What we do"}</span>
            <h2>{"One vision."}
              <br />{" Endless possibilities."}
            </h2>
            <p>{"Connect intelligent agents, automation and custom AI solutions to the way your business works."}</p>
          </div>
          <div className={"story-copy story-chapter chapter-left"} data-chapter={"0"} aria-hidden={"true"} inert={true}>
            <span className={"story-kicker"}>{"Intelligent automation"}</span>
            <h2>{"Make work flow."}</h2>
            <p>{"Connect tasks, systems and teams so repetitive processes take less of your time."}</p>
          </div>
          <div className={"story-copy story-chapter chapter-right"} data-chapter={"1"} aria-hidden={"true"} inert={true}>
            <span className={"story-kicker"}>{"Custom AI solutions"}</span>
            <h2>{"Built around your business."}</h2>
            <p>{"Create AI-powered applications that fit your processes, priorities and existing tools."}</p>
          </div>
          <div className={"story-copy story-solution"} data-story={"2"}>
            <span className={"story-kicker"}>{"The solution"}</span>
            <h2>{"The future of intelligent"}
              <br />{" work starts here."}
            </h2>
          </div>
          <div className={"story-copy story-chapter story-product-cta"} data-chapter={"2"} aria-hidden={"true"} inert={true}>
            <a className={"story-button primary explore-products"} href={"/products"}>{"Explore Products "}
              <span aria-hidden={"true"}>{"✦"}</span>
            </a>
          </div>
          <div className={"story-controls"}>
            <a href={"#content"} className={"story-skip"}>{"Explore Metrova"}</a>
            <div className={"story-meter"} aria-hidden={"true"}>
              <i />
            </div>
            <span className={"story-hint"}>{"Scroll to explore"}</span>
          </div>
        </div>
      </section>
      <main>
        <div className={"landing"} id={"content"}>
          <section className={"home-section content-wrap"} aria-labelledby={"services-title"}>
            <div data-reveal="">
              <span className={"section-label"}>{"What we do"}</span>
              <h2 id={"services-title"}>{"Intelligence built around"}
                <br />{" the way you work."}
              </h2>
              <p className={"intro-text"}>{"From specialized AI agents to integrated automation, Metrova helps businesses explore new ways to simplify their workflows and build better digital products."}</p>
            </div>
            <div className={"home-services"}>
              <article className={"home-card"} data-reveal="">
                <div className={"service-icon"}>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <rect x={"4"} y={"5"} width={"16"} height={"15"} rx={"4"} />
                    <path d={"M12 2v3M8 11h.01M16 11h.01M8 16h8M2 10v5M22 10v5"} />
                  </svg>
                </div>
                <h3>{"AI Agents"}</h3>
                <p>{"Task-focused agents that help teams with research, content creation and everyday digital workflows."}</p>
                <a href={"/solutions"}>{"Explore AI agents"}</a>
              </article>
              <article className={"home-card"} data-reveal="" style={{"--reveal-delay": "100ms"}}>
                <div className={"service-icon"}>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <circle cx={"5"} cy={"5"} r={"2.5"} />
                    <circle cx={"19"} cy={"19"} r={"2.5"} />
                    <path d={"M7.5 5H17a2 2 0 0 1 2 2v9.5M5 7.5V17a2 2 0 0 0 2 2h9.5M10 9h4v6h-4z"} />
                  </svg>
                </div>
                <h3>{"Intelligent Automation"}</h3>
                <p>{"Connect business processes, reduce repetitive manual work and simplify how information moves between tools."}</p>
                <a href={"/solutions"}>{"Explore automation"}</a>
              </article>
              <article className={"home-card"} data-reveal="" style={{"--reveal-delay": "200ms"}}>
                <div className={"service-icon"}>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"m12 2 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5"} />
                  </svg>
                </div>
                <h3>{"Custom AI Solutions"}</h3>
                <p>{"AI-powered applications and integrations designed around your specific business requirements."}</p>
                <a href={"/solutions"}>{"Explore custom solutions"}</a>
              </article>
            </div>
          </section>
          <section className={"home-section content-wrap home-grid"} aria-labelledby={"product-title"}>
            <div data-reveal="">
              <span className={"section-label"}>{"Featured product"}</span>
              <h2 id={"product-title"}>{"Meet Zorvyn AI."}
                <br />{"Your social media agent."}
              </h2>
              <p>{"Bring your campaign idea to life with AI-assisted content creation, creative prompts and platform-specific captions. Plan and prepare social posts in a more connected workflow."}</p>
              <div className={"home-actions"}>
                <a className={"home-btn primary"} href={"https://zorvyn.metrova.in"} target={"_blank"} rel={"noopener noreferrer"}>{"Explore Zorvyn AI"}</a>
                <a className={"home-btn"} href={"/products"}>{"View product"}</a>
              </div>
            </div>
            <div className={"agent-visual"} data-reveal="" style={{"--reveal-delay": "120ms"}}>
              <div className={"preview-top"}>
                <strong>{"ZORVYN AI"}</strong>
                <span>{"Campaign studio"}</span>
              </div>
              <h3 className={"preview-title"}>{"Create your campaign."}</h3>
              <div className={"preview-brief"}>{"Create a campaign about smarter workflows for growing businesses."}</div>
              <div className={"channel-row"} role={"tablist"} aria-label={"Sample platform"}>
                <button type={"button"} role={"tab"} aria-selected={"true"} aria-controls={"home-caption"}>{"LinkedIn"}</button>
                <button type={"button"} role={"tab"} aria-selected={"false"} aria-controls={"home-caption"} tabIndex={"-1"}>{"Instagram"}</button>
                <button type={"button"} role={"tab"} aria-selected={"false"} aria-controls={"home-caption"} tabIndex={"-1"}>{"Facebook"}</button>
              </div>
              <div className={"preview-output"} id={"home-caption"} role={"tabpanel"} aria-live={"polite"}>
                <h4>{"LinkedIn · Sample caption"}</h4>
                <p>{"A smarter workflow starts with a simple idea. Give your team the space to focus on meaningful work by finding the repetitive tasks that can be automated."}</p>
              </div>
              <p className={"sample-note"}>{"Illustrative preview, not live AI generation."}</p>
            </div>
          </section>
          <section className={"home-section content-wrap process-layout"} aria-labelledby={"process-title"}>
            <div data-reveal="">
              <span className={"section-label"}>{"Our approach"}</span>
              <h2 id={"process-title"}>{"From business challenge to working solution."}</h2>
              <p>{"Start with the problem, design the right workflow and build AI where it can make a practical difference. We believe intelligent software should be useful, understandable and adaptable."}</p>
              <a className={"home-btn"} href={"/about"}>{"About Metrova"}</a>
            </div>
            <div className={"flow"}>
              <div className={"flow-item"} data-reveal="">
                <div className={"flow-icon"} aria-hidden={"true"}>{"◎"}</div>
                <div className={"flow-copy"}>
                  <h3>{"Discover"}</h3>
                  <p>{"Understand your goals, current tools and bottlenecks."}</p>
                </div>
              </div>
              <div className={"flow-item"} data-reveal="" style={{"--reveal-delay": "100ms"}}>
                <div className={"flow-icon"} aria-hidden={"true"}>{"◇"}</div>
                <div className={"flow-copy"}>
                  <h3>{"Design & integrate"}</h3>
                  <p>{"Map the agent workflow, human review steps and connections."}</p>
                </div>
              </div>
              <div className={"flow-item"} data-reveal="" style={{"--reveal-delay": "200ms"}}>
                <div className={"flow-icon"} aria-hidden={"true"}>{"✦"}</div>
                <div className={"flow-copy"}>
                  <h3>{"Build & refine"}</h3>
                  <p>{"Develop the solution, evaluate its behavior and iterate."}</p>
                </div>
              </div>
            </div>
          </section>
          <section className={"home-section content-wrap"} aria-labelledby={"usecases-title"}>
            <div data-reveal="">
              <span className={"section-label"}>{"Use cases"}</span>
              <h2 id={"usecases-title"}>{"Where AI can make a difference."}</h2>
              <p className={"intro-text"}>{"Explore practical starting points for AI-assisted workflows in your business."}</p>
            </div>
            <div className={"usecase-list"} data-reveal="">
              <details open={true}>
                <summary>{"Marketing & content teams"}</summary>
                <p>{"Turn campaign briefs into draft captions, creative concepts and channel-specific content. Keep human review in the workflow before publishing."}</p>
              </details>
              <details>
                <summary>{"Business operations"}</summary>
                <p>{"Explore ways to automate repetitive document handling, notifications and reporting, connecting existing systems where possible."}</p>
              </details>
              <details>
                <summary>{"Knowledge & research"}</summary>
                <p>{"Use focused AI assistants to organize information, summarize documents and prepare findings for review by your team."}</p>
              </details>
              <details>
                <summary>{"Digital products"}</summary>
                <p>{"Build AI-enabled web applications and agent interfaces around a specific business problem, then refine them as requirements evolve."}</p>
              </details>
            </div>
          </section>
        </div>
      </main>
      <Footer contactPage={false} />
      <GoldenMotion home={true} />
    </>
  );
}
