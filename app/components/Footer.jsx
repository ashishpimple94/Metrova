export default function Footer({ contactPage = false }) {
  return (
    <footer className={"metro-footer cinematic-footer"}>
      <div className={"footer-stage"}>
        <div className={"footer-stage-wrap"}>
          <div className={"footer-hero"} data-reveal="">
            <h2>{"Let’s build something"}
              <br />{" intelligent."}
            </h2>
            <p>{"Have an idea for an AI agent or a workflow you want to transform?"}
              <br className={"footer-break"} />{" Tell us what you’re working on."}
            </p>
            <a href={contactPage ? "#inquiry" : "/contact#inquiry"} className={"footer-cta"}>{"Start a conversation"}</a>
          </div>
        </div>
      </div>
      <div className={"footer-wrap"}>
        <div className={"footer-grid"}>
          <div className={"footer-brand"}>
            <a className={"brand"} href={"/"} aria-label={"Metrova home"}>
              <span className={"mark"} aria-hidden={"true"}>
                <i />
                <i />
                <i />
                <i />
              </span>{"METROVA"}
            </a>
            <p>{"Building AI agents and intelligent solutions for ambitious businesses."}</p>
          </div>
          <div>
            <h3>{"Company"}</h3>
            <nav className={"footer-links"} aria-label={"Company links"}>
              <a href={"/"}>{"Home"}</a>
              <a href={"/about"}>{"About us"}</a>
              <a href={"/contact#inquiry"}>{"Contact us"}</a>
            </nav>
          </div>
          <div>
            <h3>{"Solutions"}</h3>
            <nav className={"footer-links"} aria-label={"Solution links"}>
              <a href={"/solutions#agents"}>{"AI agents"}</a>
              <a href={"/solutions#automation"}>{"Automation"}</a>
              <a href={"/solutions#custom-ai"}>{"Custom AI solutions"}</a>
            </nav>
          </div>
          <div>
            <h3>{"Products"}</h3>
            <nav className={"footer-links"} aria-label={"Product links"}>
              <a href={"/products"}>{"All products"}</a>
              <a href={"https://zorvyn.metrova.in"} target={"_blank"} rel={"noopener noreferrer"}>{"Zorvyn AI"}</a>
              <a href={"/contact?interest=Zorvyn%20AI"}>{"Product inquiries"}</a>
            </nav>
          </div>
        </div>
        <div className={"footer-end"}>
          <span>{"© "}
            <span className={"footer-year"}>{"2026"}</span>{" Metrova. All rights reserved."}
          </span>
          <a href={"#top"}>{"Back to top ↑"}</a>
        </div>
      </div>
    </footer>
  );
}
