import Image from "next/image";
import Script from "next/script";
import { contactEmail, contactTimelines, contactTopics } from "./contact-details";

const contactEmailHref = `mailto:${contactEmail}`;

function IndiaLocation() {
  return (
    <span className="contact-location">
      <svg width="24" height="16" viewBox="0 0 48 32" aria-hidden="true">
        <path fill="#FF9933" d="M0 0h48v11H0z" />
        <path fill="#fff" d="M0 11h48v10H0z" />
        <path fill="#138808" d="M0 21h48v11H0z" />
        <circle cx="24" cy="16" r="4" fill="none" stroke="#000080" strokeWidth=".65" />
        <circle cx="24" cy="16" r=".65" fill="#000080" />
        {Array.from({ length: 24 }, (_, index) => (
          <path key={index} d="M24 16v-3.8" stroke="#000080" strokeWidth=".21" transform={`rotate(${index * 15} 24 16)`} />
        ))}
      </svg>
      India
    </span>
  );
}

function ZorvynProductTitle({ heading: Heading = "h3" }) {
  return (
    <Heading className="hd pname zorvyn-title">
      <Image src="/zorvyn-logo.svg" alt="" width={64} height={64} unoptimized />
      Zorvyn
    </Heading>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="w nav-inner">
          <a className="logo hd" href="#home">metrova<b>.</b></a>
          <div className="nav-menu">
            <div className="nav-pill">
              <button className="mb" id="mb" type="button" aria-controls="nl" aria-expanded="false">
                <span className="bars" aria-hidden="true"><i /><i /></span>
                <span className="menu-label">Menu</span>
                <span className="close-label">Close</span>
              </button>
              <button className="nav-theme" id="nav-theme" type="button" aria-label="Dark mode" aria-pressed="false">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M20.8 14.5A8.7 8.7 0 0 1 9.5 3.2a9 9 0 1 0 11.3 11.3Z" />
                </svg>
              </button>
              <span className="nav-progress" id="nav-progress" aria-hidden="true">0%</span>
            </div>
            <nav className="nl" id="nl" aria-label="Main navigation">
              <div className="nav-primary">
                <a href="#home">Home</a>
                <a href="#solutions">Solutions</a>
                <a href="#products">Products</a>
                <a href="#security">Security</a>
                <a href="#about">About</a>
              </div>
              <div className="nav-secondary">
                <a href="#zorvyn">Explore Zorvyn <span aria-hidden="true">↗</span></a>
                <a className="nav-contact" href="#contact">Contact us</a>
              </div>
            </nav>
          </div>
          <a className="nav-contact nav-contact-desktop" href="#contact">Contact us</a>
        </div>
      </header>

<main>
{/* HOME */}
<section className="pg" id="p-home">
<div className="hero"><div className="orbs" aria-hidden="true"><i></i><i></i><i></i></div><div className="w">
<h1 className="h1 hd"><span className="ln"><span>AI that does <span className="sf">real</span></span></span><span className="ln"><span style={{ animationDelay: ".12s" }}>work, built on</span></span><span className="ln"><span style={{ animationDelay: ".24s" }}><span className="gt" style={{ display: "inline" }}>a secure cloud.</span></span></span></h1>
<canvas className="hero-network" aria-hidden="true" />
<div className="hrow">
<p className="lead fade" style={{ maxWidth: "540px", animationDelay: ".7s" }}>Metrova is a specialist team building agentic AI, machine learning and cloud systems for organisations that need them to work in production, not just in a demo.</p>
<div className="badge fade" style={{ animationDelay: ".9s" }}><svg className="t" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="cp" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs><text><textPath href="#cp" textLength="486" lengthAdjust="spacing">AI · ML · CLOUD · SECURITY · AGENTS · </textPath></text></svg><a href="#solutions" aria-label="Explore solutions"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a></div>
</div>
</div></div>
<div className="mq" aria-hidden="true"><div><span>Agentic AI</span><span>Machine learning</span><span>Secure cloud</span><span>Zero trust</span><span>Automation</span><span>Data pipelines</span><span>Human in control</span><span>Agentic AI</span><span>Machine learning</span><span>Secure cloud</span><span>Zero trust</span><span>Automation</span><span>Data pipelines</span><span>Human in control</span></div></div>
<div className="sec"><div className="w">
<p className="lab">Find your starting point</p>
<h2 className="h2 hd" style={{ maxWidth: "720px" }}>What are you trying to achieve?</h2>
<div className="find"><div className="fopts" id="chips" role="radiogroup" aria-label="Your goal"></div><div className="fres" id="res" aria-live="polite"></div></div>

</div></div>
<div className="sec"><div className="w">
<p className="lab">Capabilities</p><h2 className="h2 hd" style={{ maxWidth: "720px" }}>Five things, done properly.</h2>
<div className="rows" id="rows"></div>
</div></div>
<div className="sec dk" id="zt-home"><div className="w">
<div className="phead"><div><p className="lab">Our products</p><h2 className="h2 hd" style={{ maxWidth: "640px" }}>Agents you can name, install and trust.</h2></div><a className="btn" style={{ borderColor: "#f3f2ee", color: "#f3f2ee" }} href="#products">All products</a></div>
<a className="pcard pc-dk rv" href="#zorvyn"><div><span className="ptag">Social Media Agent</span><ZorvynProductTitle /><p>Plans, drafts and schedules your social content, and never publishes anything you haven’t approved.</p></div><span className="pgo" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></span></a>
</div></div>
<div className="sec"><div className="w">
<p className="lab">How we work</p><h2 className="h2 hd" style={{ maxWidth: "720px" }}>From first call to something running.</h2>
<div className="stp" id="stp"></div><div className="steps" hidden>
<div className="rv"><h3 className="hd">Discover</h3><p>A focused conversation to understand the problem, the data and what success looks like.</p></div>
<div className="rv"><h3 className="hd">Prototype</h3><p>A working version within weeks, so you react to something real.</p></div>
<div className="rv"><h3 className="hd">Harden</h3><p>Testing, security review and monitoring before real users arrive.</p></div>
<div className="rv"><h3 className="hd">Hand over</h3><p>Documentation and training so your team owns what we build.</p></div>
</div></div></div>
<div className="sec"><div className="w acc"><p className="lab">FAQ</p><h2 className="h2 hd" style={{ maxWidth: "720px", marginBottom: "36px" }}>Common questions.</h2>
<details name="hf" open><summary>How long does a project take?</summary><p>It depends on scope. We aim to put a working prototype in front of you within weeks, and give you a realistic estimate for the full build once discovery is complete.</p></details>
<details name="hf"><summary>Can you work with our existing cloud and tools?</summary><p>Yes. We build on the platforms and systems your team already uses, and recommend changes only where they clearly help.</p></details>
<details name="hf"><summary>How do you handle our data?</summary><p>We work with least-privilege access, encrypt data in transit and at rest, and agree in writing how data may be used. Sensitive data stays inside the boundaries you define.</p></details>
<details name="hf"><summary>Do AI agents act without approval?</summary><p>Only where you decide they can. Sensitive actions require human approval, and every agent action is logged so it can be reviewed.</p></details>
<details name="hf"><summary>Will we own what you build?</summary><p>That is the goal. We document and hand over what we build, and train your team so you can run it independently.</p></details>
</div></div>
<div className="dk band"><div className="w"><h2 className="h2 hd">Have a project in mind?</h2><p className="lead" style={{ margin: "18px auto 32px", maxWidth: "480px" }}>Tell us what you’re working on and we’ll reply with a clear next step.</p><a className="btn" style={{ background: "var(--acc)", borderColor: "var(--acc)", color: "#fff" }} href="#contact">Start a conversation</a></div></div>
</section>

{/* SOLUTIONS */}
<section className="pg" id="p-solutions" hidden>
<div className="hero"><div className="w"><p className="lab">Solutions</p><h1 className="h2 hd" style={{ fontSize: "clamp(38px,6vw,80px)" }}>Practical AI and cloud engineering.</h1><p className="lead" style={{ marginTop: "22px", maxWidth: "620px" }}>Select a capability to see what’s included and the kinds of projects we deliver.</p>
</div></div>
<div className="w solution-browser">
  <div className="tabs" role="tablist" id="tabs" aria-label="Solution capabilities"></div>
  <div className="solution-panel" id="panel" role="tabpanel" tabIndex={0}></div>
</div>
</section>

{/* PRODUCTS */}
<section className="pg" id="p-products" hidden>
<div className="hero"><div className="w"><p className="lab">Products</p><h1 className="h2 hd" style={{ fontSize: "clamp(38px,6vw,80px)", maxWidth: "900px" }}>Named products, built on our agents.</h1><p className="lead" style={{ marginTop: "22px", maxWidth: "620px" }}>Beyond custom projects, we ship products of our own. Each one does a single job well, with people in control.</p></div></div>
<div className="sec"><div className="w">
<div className="pgrid">
<a className="pcard rv" href="#zorvyn"><div><span className="ptag">Social Media Agent</span><ZorvynProductTitle heading="h2" /><p>Learns your voice, plans your calendar, drafts posts and replies, and waits for your approval before anything goes live.</p><ul className="ls"><li>Brand voice memory</li><li>Approval before publishing</li><li>Full audit trail</li></ul></div>
<div className="pfoot"><span className="btn bp">View product</span><span className="plink" data-ext="https://zorvyn.metrova.in">zorvyn.metrova.in <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></span></div></a>
<a className="pcard psoon rv" href="#contact"><div><span className="ptag">Coming next</span><h2 className="hd pname">More soon</h2><p>We’re building more products. Tell us which job you’d like an agent to take on next.</p></div><div className="pfoot"><span className="btn bo">Suggest a product</span></div></a>
</div></div></div>
<div className="dk band"><div className="w"><h2 className="h2 hd">Need something built for you?</h2><p className="lead" style={{ margin: "18px auto 32px", maxWidth: "480px" }}>Our team also builds custom agents, machine learning and cloud systems.</p><a className="btn" style={{ background: "var(--acc)", borderColor: "var(--acc)", color: "#fff" }} href="#contact">Start a conversation</a></div></div>
</section>

{/* ZORVYN */}
<section className="pg" id="p-zorvyn" hidden>
<div className="hero"><div className="w zh">
<div><a className="crumb" href="#products"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg> All products</a><p className="lab">Product · Zorvyn</p><h1 className="h2 hd" style={{ fontSize: "clamp(38px,6vw,80px)" }}>The social media agent that asks first.</h1><p className="lead" style={{ margin: "22px 0 32px", maxWidth: "560px" }}>Zorvyn learns your voice, plans your calendar, drafts posts and replies, and waits for your approval before anything goes live.</p>
<div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}><a className="btn bp" href="https://zorvyn.metrova.in" target="_blank" rel="noopener">Open Zorvyn <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a><a className="btn bo" href="#contact">Book a demo</a></div></div>
<div className="zd" id="zd" aria-label="Zorvyn approval demo">
<div className="zbar"><i></i><i></i><i></i><span>Zorvyn · This week</span></div>
<div className="zst"><span className="zdot"></span><span id="zt">Reading your brand voice…</span></div>
<div className="zp"><div className="zm"><b>LinkedIn</b><small>Tue 9:30</small><span className="pill"></span></div><p>Three lessons from our first year of shipping agents to production. The boring ones mattered most.</p><button type="button" className="zbtn" data-ap aria-pressed="false"></button></div>
<div className="zp"><div className="zm"><b>Instagram</b><small>Wed 12:00</small><span className="pill"></span></div><p>Behind the scenes: how our team reviews every agent action before it goes live.</p><button type="button" className="zbtn" data-ap aria-pressed="false"></button></div>
<div className="zp"><div className="zm"><b>Reply · X</b><small>Thu 15:15</small><span className="pill"></span></div><p>Thanks for the feedback. The fix ships this Friday, and we’ll post the notes here.</p><button type="button" className="zbtn" data-ap aria-pressed="false"></button></div>
<div className="zf"><span id="zc">0 of 3 approved</span><div className="zbr"><i id="zb"></i></div></div>
</div>
</div></div>
<div className="sec"><div className="w"><p className="lab">How it works</p><h2 className="h2 hd" style={{ maxWidth: "720px" }}>From a blank calendar to a full week.</h2>
<div className="steps">
<div className="rv"><h3 className="hd">Learn</h3><p>Connect your channels and share past posts, so Zorvyn picks up your tone and topics.</p></div>
<div className="rv"><h3 className="hd">Plan</h3><p>It proposes a content calendar around your goals, launches and the times your audience is active.</p></div>
<div className="rv"><h3 className="hd">Approve</h3><p>Every draft lands in a queue. You approve, edit or reject, and nothing is published without your yes.</p></div>
<div className="rv"><h3 className="hd">Publish and learn</h3><p>Approved posts go out on schedule, and results feed back into the next week’s plan.</p></div>
</div></div></div>
<div className="sec"><div className="w"><p className="lab">What it does</p><h2 className="h2 hd" style={{ maxWidth: "720px" }}>One agent, the whole content loop.</h2>
<div className="g4">
<div className="card rv" data-ic="chat"><h3 className="hd">Brand voice memory</h3><p>Keeps your tone, vocabulary and do-not-say list consistent across every post.</p></div>
<div className="card rv" data-ic="clock"><h3 className="hd">Content calendar</h3><p>Plans and schedules a week or a month ahead, and rebalances when plans change.</p></div>
<div className="card rv" data-ic="user"><h3 className="hd">Approval workflow</h3><p>Single or multi-step sign-off, so the right people see the right posts first.</p></div>
<div className="card rv" data-ic="mail"><h3 className="hd">Replies and inbox</h3><p>Drafts replies to comments and messages, and flags anything sensitive for a person.</p></div>
<div className="card rv" data-ic="pulse"><h3 className="hd">Performance insights</h3><p>Shows what worked and why, in plain language you can act on.</p></div>
<div className="card rv" data-ic="lock"><h3 className="hd">Audit trail</h3><p>Every draft, edit, approval and publish is logged and can be reviewed later.</p></div>
</div></div></div>
<div className="sec"><div className="w acc"><p className="lab">Control</p><h2 className="h2 hd" style={{ maxWidth: "720px", marginBottom: "36px" }}>You decide how much it can do.</h2>
<details name="z" open><summary>Approval before publishing</summary><p>Posts and replies stay in a queue until someone on your team approves them. You can set different rules for different channels.</p></details>
<details name="z"><summary>Scoped access to your accounts</summary><p>Zorvyn is given only the permissions it needs for the channels you connect, and you can disconnect any of them at any time.</p></details>
<details name="z"><summary>Topics it won’t touch</summary><p>Define subjects, phrases and situations that always go to a person instead, such as complaints, legal questions or breaking news.</p></details>
<details name="z"><summary>Full activity log</summary><p>See what the agent drafted, who approved it and when it was published, all in one place.</p></details>
</div></div>
<div className="dk band"><div className="w"><h2 className="h2 hd">See Zorvyn in action.</h2><p className="lead" style={{ margin: "18px auto 32px", maxWidth: "480px" }}>Try it yourself, or talk to us about a walkthrough for your team.</p><div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}><a className="btn" style={{ background: "var(--acc)", borderColor: "var(--acc)", color: "#fff" }} href="https://zorvyn.metrova.in" target="_blank" rel="noopener">Open Zorvyn <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a><a className="btn" style={{ borderColor: "#f3f2ee", color: "#f3f2ee" }} href="#contact">Book a demo</a></div></div></div>
</section>

{/* SECURITY */}
<section className="pg" id="p-security" hidden>
<div className="hero"><div className="w"><p className="lab">Cloud security</p><h1 className="h2 hd" style={{ fontSize: "clamp(38px,6vw,80px)", maxWidth: "900px" }}>Security from the first day, not the last.</h1><p className="lead" style={{ marginTop: "22px", maxWidth: "620px" }}>Every system we build is designed so that people and AI agents can only reach what they genuinely need.</p></div></div>
<div className="sec"><div className="w acc">
<details name="s" open><summary>Identity and access</summary><p>Least-privilege roles for people, services and agents, strong authentication, and regular access reviews so permissions never quietly accumulate.</p></details>
<details name="s"><summary>Data protection</summary><p>Encryption in transit and at rest, managed keys, and clear data boundaries so sensitive information stays where it belongs.</p></details>
<details name="s"><summary>Network and infrastructure</summary><p>Segmented networks, hardened configurations defined as code, and automated checks that catch misconfiguration before it reaches production.</p></details>
<details name="s"><summary>Monitoring and response</summary><p>Centralised logging, alerting on meaningful signals, and documented runbooks so your team knows what to do when something looks wrong.</p></details>
<details name="s"><summary>Safe AI and agent governance</summary><p>Approval steps for sensitive agent actions, complete audit trails, evaluation before release, and policies for how models may use your data.</p></details>
</div></div>
<div className="dk band"><div className="w"><h2 className="h2 hd">Want a security review?</h2><p className="lead" style={{ margin: "18px auto 32px", maxWidth: "480px" }}>We can assess your current cloud and AI setup and give you a prioritised list of fixes.</p><a className="btn" style={{ background: "var(--acc)", borderColor: "var(--acc)", color: "#fff" }} href="#contact">Request a review</a></div></div>
</section>

{/* ABOUT */}
<section className="pg" id="p-about" hidden>
<div className="hero"><div className="w"><p className="lab">About Metrova</p><h1 className="h2 hd" style={{ fontSize: "clamp(38px,6vw,80px)", maxWidth: "960px" }}>We build AI that organisations can understand, run and trust.</h1><p className="lead" style={{ marginTop: "22px", maxWidth: "700px" }}>Metrova was founded to close the gap between impressive AI demos and dependable production systems. We combine machine learning, agentic AI and cloud security under one roof so you don’t have to coordinate three vendors.</p></div></div>
<div className="sec"><div className="w"><p className="lab">What we believe</p><h2 className="h2 hd">Our principles.</h2>
<div className="g4">
<div className="card rv"><h3 className="hd">Plain language</h3><p>Clear scope, honest timelines and no jargon.</p></div>
<div className="card rv"><h3 className="hd">People in control</h3><p>Every agent has limits, logs and an off switch.</p></div>
<div className="card rv"><h3 className="hd">Secure by default</h3><p>Least privilege and encryption from day one.</p></div>
<div className="card rv"><h3 className="hd">Built to last</h3><p>Documented, observable systems your team can own.</p></div>
</div></div></div>
<div className="sec"><div className="w"><p className="lab">Team</p><h2 className="h2 hd">The people behind Metrova.</h2>
<div className="g4">
<div className="card rv"><div className="av">AB</div><h3 className="hd">[Founder name]</h3><p>[Role], leads strategy and delivery.</p></div>
<div className="card rv"><div className="av">CD</div><h3 className="hd">[Name]</h3><p>[Role], leads AI and machine learning.</p></div>
<div className="card rv"><div className="av">EF</div><h3 className="hd">[Name]</h3><p>[Role], leads cloud and security.</p></div>
</div></div></div>
</section>

{/* CONTACT */}
<section className="pg" id="p-contact" hidden>
<div className="hero"><div className="w"><div className="two">
<div><p className="lab">Contact</p><h1 className="h2 hd" style={{ fontSize: "clamp(38px,5.4vw,72px)" }}>Tell us about your project.</h1><p className="lead" style={{ margin: "20px 0 36px" }}>Share a few details and we’ll respond with a clear next step.</p>
<form id="f" className="contact-form" noValidate>
  <fieldset className="contact-topics">
    <legend>I’m interested in</legend>
    <div className="contact-topic-list">
      {contactTopics.map((topic, index) => (
        <label key={topic} className="contact-topic">
          <input type="radio" name="interest" value={topic} defaultChecked={index === 0} />
          <span className="contact-topic-card">
            <span className="contact-topic-name">{topic}</span>
            <svg className="contact-topic-check" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3.5 8 3 3 6-6" /></svg>
          </span>
        </label>
      ))}
    </div>
  </fieldset>
  <div className="contact-fields">
    <label>Name<input id="n" autoComplete="name" maxLength={100} required aria-describedby="en" /><span className="err" id="en"></span></label>
    <label>Work email<input id="e" type="email" autoComplete="email" maxLength={254} required aria-describedby="ee" /><span className="err" id="ee"></span></label>
    <label><span>Contact number <span className="contact-optional">(optional)</span></span><input id="contact-phone" type="tel" autoComplete="tel" maxLength={48} /></label>
    <label><span>Company <span className="contact-optional">(optional)</span></span><input id="c" autoComplete="organization" maxLength={150} /></label>
    <label>Timeline<select id="tl">{contactTimelines.map(timeline => <option key={timeline}>{timeline}</option>)}</select></label>
  </div>
  <div className="contact-message">
    <div className="contact-message-title"><label htmlFor="m">Message</label><span className="cnt" id="cnt">0 / 600</span></div>
    <p id="contact-hint" className="contact-hint" aria-live="polite">Which task would you like AI to help with?</p>
    <textarea id="m" minLength={10} maxLength={600} required aria-describedby="contact-hint em" />
    <span className="err" id="em"></span>
  </div>
  <div className="contact-submit"><button className="btn bp" type="submit">Send enquiry</button></div>
  <div className="ok" id="ok" hidden role="status"></div>
</form></div>
<div className="info" style={{ paddingTop: "8px" }}><p><b>Email</b><a id="contact-email" className="contact-email" href={contactEmailHref}>{contactEmail}</a></p><p><b>Location</b><IndiaLocation /></p><p><b>Response time</b>We reply within [1–2] working days.</p><p><b>Prefer a call?</b>Mention it in your message and we’ll arrange a time.</p></div>
</div></div></div>
</section>
</main>

<footer className="ft"><div className="w">
<section className="footer-updates" aria-labelledby="updates-title">
  <div className="updates-intro">
    <span className="updates-icon" aria-hidden="true">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
    </span>
    <div>
      <h2 className="hd" id="updates-title">Get Metrova updates</h2>
      <p>Occasional notes on AI, cloud and security.</p>
    </div>
  </div>
  <form className="nf" id="nf" noValidate>
    <label htmlFor="ne">Work email</label>
    <div className="updates-controls">
      <input id="ne" type="email" autoComplete="email" placeholder="you@company.com" maxLength={254} aria-describedby="fm" required />
      <button className="btn bp" type="submit">Request updates <span aria-hidden="true">↗</span></button>
    </div>
    <div className="fm" id="fm" role="status"></div>
  </form>
</section>
<div className="fg">
<div><a className="fl hd" href="#home">metrova<b style={{ color: "var(--acc)" }}>.</b></a><p>Agentic AI, machine learning and secure cloud engineering for organisations that need AI to work in production.</p><p><a className="contact-email" href={contactEmailHref}>{contactEmail}</a><br /><IndiaLocation /></p>
<div className="so"><a href="https://www.linkedin.com/" aria-label="Metrova on LinkedIn" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9h4v11H4zM6 4a2 2 0 110 4 2 2 0 010-4zM10 9h4v1.6c.6-1 1.8-1.8 3.4-1.8 3 0 3.6 2 3.6 4.6V20h-4v-5.6c0-1.3 0-2.9-1.8-2.9S14 12.8 14 14.3V20h-4z" /></svg></a><a href={contactEmailHref} aria-label="Email Metrova"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg></a></div></div>
<div><h2 className="footer-group-title">Solutions</h2><ul><li><a href="#solutions" data-sol="ai">AI solutions</a></li><li><a href="#solutions" data-sol="agents">Agentic AI</a></li><li><a href="#solutions" data-sol="ml">Machine learning</a></li><li><a href="#solutions" data-sol="cloud">Cloud</a></li><li><a href="#solutions" data-sol="sec">Cloud security</a></li></ul></div>
<div><h2 className="footer-group-title">Company</h2><ul><li><a href="#home">Home</a></li><li><a href="#products">Products</a></li><li><a href="#about">About</a></li><li><a href="#security">Security</a></li><li><a href="#contact">Contact</a></li></ul></div>
</div>
<div className="fbot"><span>© 2026 Metrova. All rights reserved.</span><span>AI · Machine learning · Cloud · Security</span></div>
</div></footer>
<button className="top" id="top" aria-label="Back to top"><svg viewBox="0 0 48 48" aria-hidden="true"><circle className="tr" cx="24" cy="24" r="21" /><circle className="tp" id="tp" cx="24" cy="24" r="21" /></svg><span className="ar" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg></span></button>

<div className="wipe" id="wipe"></div>
      <Script src="/metrova-interactions.js" strategy="afterInteractive" />
    </>
  );
}
