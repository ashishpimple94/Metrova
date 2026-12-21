import Footer from "../components/Footer";
import GoldenMotion from "../components/GoldenMotion";
import "../golden/product.css";
import "../golden/design-system.css";

export const metadata = {title: "Products | Metrova", description: "Intelligent products built to help businesses create, automate and move faster.", alternates: { canonical: "/products" }};

export default function Products() {
  return (
    <>
      <section className={"fibre-track product-fibre-track"} aria-label={"Zorvyn AI scroll experience"}>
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
              <button className={"burger"} aria-label={"Toggle navigation"} aria-expanded={"false"} aria-controls={"navpanel"}><span aria-hidden="true" /></button>
              <div className={"navpanel"} id={"navpanel"}>
                <nav className={"mainnav"} aria-label={"Main navigation"}>
                  <a className={"navlink"} href={"/about"}>{"About"}</a>
                  <a className={"navlink"} href={"/products"} aria-current={"page"}>{"Products"}</a>
                  <a className={"navlink"} href={"/solutions"}>{"Solutions"}</a>
                </nav>
                <div className={"actions"}>
                  <a className={"navlink"} href={"https://zorvyn.metrova.in"} target={"_blank"} rel={"noopener noreferrer"}>{"Explore Zorvyn"}</a>
                  <a className={"pill contact"} href={"/contact#inquiry"}>{"Contact sales"}</a>
                </div>
              </div>
            </header>
          </div>
          <div className={"story-copy story-hero"} data-story={"0"}>
            <span className={"product-endorsement"}>
              <span className={"mark"} aria-hidden={"true"}>
                <i />
                <i />
                <i />
                <i />
              </span>{"A Metrova product"}
            </span>
            <h1>{"Zorvyn AI."}
              <br />{" Your social media agent."}
            </h1>
            <p>{"Turn a simple campaign brief into engaging social media content. Create captions, creative concepts and visual prompts, then plan posts for multiple channels in one connected workflow."}</p>
            <div className={"story-actions"}>
              <a className={"story-button primary"} href={"https://zorvyn.metrova.in"} target={"_blank"} rel={"noopener noreferrer"}>{"Explore Zorvyn "}
                <span aria-hidden={"true"}>{"✳"}</span>
              </a>
              <a className={"story-button"} href={"/contact?interest=Zorvyn%20AI"}>{"Request information"}</a>
            </div>
          </div>
          <div className={"story-copy story-platform"} data-story={"1"}>
            <span className={"story-kicker"}>{"Meet Zorvyn AI"}</span>
            <h2>{"From a brief"}
              <br />{" to a complete campaign."}
            </h2>
            <p>{"Give Zorvyn your topic, audience and campaign goal. The agent helps you develop content ideas, write captions and prepare a consistent campaign across your social channels."}</p>
          </div>
          <div className={"story-copy story-chapter chapter-left"} data-chapter={"0"} aria-hidden={"true"} inert={true}>
            <span className={"story-kicker"}>{"Content creation"}</span>
            <h2>{"Create content"}
              <br />{" with AI."}
            </h2>
            <p>{"Generate campaign concepts, compelling captions, relevant hashtags and detailed visual prompts. Explore ideas for social posts, creative artwork and campaign messaging from a single brief."}</p>
          </div>
          <div className={"story-copy story-chapter chapter-right"} data-chapter={"1"} aria-hidden={"true"} inert={true}>
            <span className={"story-kicker"}>{"Platform-specific strategy"}</span>
            <h2>{"One idea."}
              <br />{" Every channel."}
            </h2>
            <p>{"Adapt the same campaign for LinkedIn, Instagram and Facebook. Refine the writing style, caption format, tone and hashtags to suit each audience instead of repeating identical copy."}</p>
          </div>
          <div className={"story-copy story-solution"} data-story={"2"}>
            <span className={"story-kicker"}>{"Creative workflow"}</span>
            <h2>{"Ideas, visuals and captions."}
              <br />{" In one connected workflow."}
            </h2>
            <p>{"Bring campaign copy and visual concepts together, review AI-assisted drafts, and keep your content aligned with your brand before it goes live."}</p>
          </div>
          <div className={"story-copy story-chapter chapter-right"} data-chapter={"2"} aria-hidden={"true"} inert={true}>
            <span className={"story-kicker"}>{"Publishing workflow"}</span>
            <h2>{"Manage your"}
              <br />{" publishing workflow."}
            </h2>
            <p>{"Organize your upcoming campaigns, prepare posts for scheduling and keep content ready for review. Spend less time switching between tools and more time shaping your social media strategy."}</p>
          </div>
          <div className={"story-dashboard"} data-story={"3"}>
            <div className={"dash-head"}>
              <div>
                <span className={"story-kicker"}>{"Campaign studio · Illustrative preview"}</span>
                <h2>{"Zorvyn AI"}</h2>
                <span className={"dash-endorsement"}>{"A Metrova product"}</span>
              </div>
              <a href={"https://zorvyn.metrova.in"} target={"_blank"} rel={"noopener noreferrer"} className={"story-button"}>{"Explore Zorvyn"}</a>
            </div>
            <div className={"dash-body"}>
              <aside className={"dash-side"}>
                <strong>{"Campaign studio"}</strong>
                <span className={"active"}>{"Overview"}</span>
                <span>{"Content ideas"}</span>
                <span>{"AI captions"}</span>
                <span>{"Publishing plan"}</span>
              </aside>
              <div className={"dash-main"}>
                <div className={"dash-kpis"}>
                  <div>
                    <small>{"Platforms"}</small>
                    <b>{"03"}</b>
                    <span>{"LinkedIn · Instagram · Facebook"}</span>
                  </div>
                  <div>
                    <small>{"Campaign workflow"}</small>
                    <b>{"Brief to post"}</b>
                    <span>{"Human review"}</span>
                  </div>
                  <div>
                    <small>{"Content"}</small>
                    <b>{"AI-assisted"}</b>
                    <span>{"Channel-specific drafts"}</span>
                  </div>
                </div>
                <div className={"dash-cards"}>
                  <div className={"dash-chart"}>
                    <h3>{"Campaign plan"}</h3>
                    <div className={"dash-bars"}>
                      <i style={{"--h": "84%"}} />
                      <i style={{"--h": "58%"}} />
                      <i style={{"--h": "72%"}} />
                      <i style={{"--h": "42%"}} />
                      <i style={{"--h": "64%"}} />
                    </div>
                    <div className={"dash-labels"}>
                      <span>{"Mon"}</span>
                      <span>{"Tue"}</span>
                      <span>{"Wed"}</span>
                      <span>{"Thu"}</span>
                      <span>{"Fri"}</span>
                    </div>
                  </div>
                  <div className={"dash-caption"}>
                    <h3>{"Creative brief"}</h3>
                    <p>{"Build a smarter content strategy with AI-assisted ideas, creative prompts and tailored captions."}</p>
                    <span className={"dash-tag"}>{"Sample campaign"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={"story-controls"}>
            <a href={"#content"} className={"story-skip"}>{"Explore product details"}</a>
            <div className={"story-meter"} aria-hidden={"true"}>
              <i />
            </div>
            <span className={"story-hint"}>{"Scroll to explore"}</span>
          </div>
        </div>
      </section>
      <main id={"content"}>
        <section data-reveal="" className={"section wrap split"}>
          <div>
            <span className={"eyebrow"}>{"Featured product"}</span>
            <h2>{"Zorvyn AI"}</h2>
            <p style={{"fontSize": "19px", "color": "#e5edf9"}}>{"Your AI social media agent."}</p>
            <p>{"Turn a campaign idea into platform-specific content. Explore AI-assisted captions, creative concepts, campaign planning and social media scheduling in one product."}</p>
            <div className={"button-row"}>
              <a className={"button primary"} href={"https://zorvyn.metrova.in"} target={"_blank"} rel={"noopener noreferrer"}>{"Explore Zorvyn AI"}</a>
              <a className={"button"} href={"/contact?interest=Zorvyn%20AI"}>{"Request information"}</a>
            </div>
          </div>
          <div className={"preview"}>
            <div className={"previewbar"}>
              <div className={"dots"}>
                <i />
                <i />
                <i />
              </div>
              <span>{"Zorvyn AI · illustrative preview"}</span>
              <span>{"Content studio"}</span>
            </div>
            <div className={"demo"}>
              <h3>{"Campaign assistant"}</h3>
              <p className={"prompt"}>{"Create a motivational social media campaign for ambitious teams."}</p>
              <div className={"platforms"} role={"tablist"} aria-label={"Sample content platform"}>
                <button type={"button"} role={"tab"} aria-selected={"true"} aria-controls={"caption-sample"}>{"LinkedIn"}</button>
                <button type={"button"} role={"tab"} aria-selected={"false"} aria-controls={"caption-sample"} tabIndex={"-1"}>{"Instagram"}</button>
                <button type={"button"} role={"tab"} aria-selected={"false"} aria-controls={"caption-sample"} tabIndex={"-1"}>{"Facebook"}</button>
              </div>
              <div className={"output"} id={"caption-sample"} role={"tabpanel"} aria-live={"polite"}>
                <h4>{"LinkedIn • Sample caption"}</h4>
                <p>{"Great ideas deserve a consistent presence. This week, we’re sharing practical ways teams can turn ambitious goals into everyday progress. What’s one workflow you’d love to simplify?"}</p>
              </div>
              <p className={"small-note"}>{"Interactive example, not a live AI generation session."}</p>
            </div>
          </div>
        </section>
        <section data-reveal="" className={"section wrap line"}>
          <h2>{"From idea to campaign."}</h2>
          <div className={"cards"}>
            <article className={"card"} data-reveal="">
              <div className={"icon"}>{"✦"}</div>
              <h3>{"Content creation"}</h3>
              <p>{"Develop campaign concepts, captions and creative prompts for different channels."}</p>
            </article>
            <article className={"card"} data-reveal="">
              <div className={"icon"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"m12 2 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5"} />
                </svg>
              </div>
              <h3>{"Platform-specific strategy"}</h3>
              <p>{"Tailor messaging and hashtags to the audience and context of each network."}</p>
            </article>
            <article className={"card"} data-reveal="">
              <div className={"icon"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <circle cx={"5"} cy={"5"} r={"2.5"} />
                  <circle cx={"19"} cy={"19"} r={"2.5"} />
                  <path d={"M7.5 5H17a2 2 0 0 1 2 2v9.5M5 7.5V17a2 2 0 0 0 2 2h9.5M10 9h4v6h-4z"} />
                </svg>
              </div>
              <h3>{"Campaign planning"}</h3>
              <p>{"Organize social content and prepare posts for scheduling and review."}</p>
            </article>
          </div>
        </section>
        <section data-reveal="" className={"section wrap"}>
          <div className={"callout"}>
            <div>
              <h2>{"Need a different AI agent?"}</h2>
              <p>{"Explore custom AI solutions with Metrova."}</p>
            </div>
            <a className={"button primary"} href={"/solutions"}>{"View AI solutions"}</a>
          </div>
        </section>
      </main>
      <Footer contactPage={false} />
      <GoldenMotion home={false} />
    </>
  );
}
