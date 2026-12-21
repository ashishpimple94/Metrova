import Footer from "../components/Footer";
import GoldenMotion from "../components/GoldenMotion";
import ContactForm from "../components/ContactForm";
import "../golden/inner.css";
import "../golden/design-system.css";

export const metadata = {title: "Contact | Metrova", description: "Tell us about your idea, your business or the workflow you want to transform.", alternates: { canonical: "/contact" }};

export default function Contact() {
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
              <a className={"navlink"} href={"/solutions"}>{"Solutions"}</a>
            </nav>
            <div className={"actions"}>
              <a className={"navlink"} href={"https://zorvyn.metrova.in"} target={"_blank"} rel={"noopener noreferrer"}>{"Explore Zorvyn"}</a>
              <a className={"pill"} href={"/contact#inquiry"} aria-current={"page"}>{"Contact sales"}</a>
            </div>
          </div>
        </header>
        <div className={"wrap intro"}>
          <span className={"eyebrow"}>{"Contact"}</span>
          <h1>{"Let’s build something intelligent."}</h1>
          <p>{"Tell us about your idea, your business or the workflow you want to transform."}</p>
        </div>
      </div>
      <main>
        <section data-reveal="" className={"section wrap form-grid"}>
          <div>
            <h2>{"Start a conversation."}</h2>
            <p>{"Whether you’re exploring AI for the first time or have a specific product in mind, share your requirements to prepare a project brief."}</p>
            <div className={"contact-path"}>
              <h3>{"Explore Zorvyn"}</h3>
              <p>{"Interested in the AI social media agent?"}</p>
              <a className={"button"} href={"https://zorvyn.metrova.in"} target={"_blank"} rel={"noopener noreferrer"}>{"Visit Zorvyn AI"}</a>
            </div>
            <div className={"contact-path"}>
              <h3>{"Custom AI solutions"}</h3>
              <p>{"Discover possible workflows and AI applications."}</p>
              <a className={"button"} href={"/solutions"}>{"View solutions"}</a>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
      <Footer contactPage={true} />
      <GoldenMotion home={false} />
    </>
  );
}
