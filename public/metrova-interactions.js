(() => {
var PAGES=['home','solutions','products','zorvyn','security','about','contact'];
var S={
ai:{t:'AI solutions',n:'AI solutions',d:'We find where AI can save your team time, test a prototype with your data, and integrate the solution into the tools your team already uses.',g:['A ranked shortlist of opportunities based on effort and expected impact','A working prototype tested with your data','Integration with your existing tools and workflows','Success metrics agreed before development'],p:['Route incoming documents and emails','Answer questions using internal knowledge','Draft customer support replies for review','Summarise data for recurring reports']},
agents:{t:'Agentic AI',n:'Agentic AI',d:'Agents take a goal, plan the steps, use your tools and report back. We build them with clear boundaries and human approval where it matters.',g:['Defined permissions for every tool an agent can use','Approval steps for sensitive actions','Full activity logs you can audit','Evaluation suites that catch regressions before release'],p:['Invoice and procurement workflows','Research and due-diligence assistants','IT and security operations helpers','Sales and onboarding coordination']},
ml:{t:'Machine learning',n:'Machine learning',d:'From data pipelines to deployed models, we apply disciplined engineering so your machine learning stays accurate after launch.',g:['Data audit and feature pipelines','Models evaluated against baselines you can understand','Deployment with versioning and rollback','Monitoring for drift and performance'],p:['Forecasting and demand planning','Classification and anomaly detection','Recommendation and ranking','Document extraction and vision']},
cloud:{t:'Cloud',n:'Cloud',d:'We design and run cloud infrastructure that is reliable, scalable and transparent about cost.',g:['Architecture review and migration plan','Infrastructure as code for repeatable environments','Autoscaling and cost controls','Runbooks and handover for your team'],p:['Cloud migration','AI and data platforms','CI/CD pipelines','Cost optimisation']},
sec:{t:'Cloud security',n:'Cloud security',d:'Security is designed into every environment we deliver and reviewed continuously, not bolted on at the end.',g:['Identity and access architecture','Encryption and key management','Threat detection and alerting','Policies for safe AI and agent use'],p:['Cloud security assessment','Zero-trust access design','Secure AI deployment review','Compliance readiness support']}
};
var K=['ai','agents','ml','cloud','sec'];
var IC={
lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
user:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
net:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/>',
pulse:'<path d="M22 12h-2.5a2 2 0 0 0-1.9 1.5l-2.4 8.4a.25.25 0 0 1-.5 0L9.2 2.2a.25.25 0 0 0-.5 0l-2.4 8.4A2 2 0 0 1 4.5 12H2"/>',
bot:'<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',
chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
power:'<path d="M12 2v10M18.4 6.6a9 9 0 1 1-12.8 0"/>',
layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
agents:'<rect x="3" y="3" width="8" height="8" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
ml:'<path d="M22 7l-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
sec:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
ai:'<path d="M9.9 15.5A2 2 0 0 0 8.5 14.1l-6.1-1.6a.5.5 0 0 1 0-1l6.1-1.6A2 2 0 0 0 9.9 8.5l1.6-6.1a.5.5 0 0 1 1 0l1.6 6.1a2 2 0 0 0 1.4 1.4l6.1 1.6a.5.5 0 0 1 0 1l-6.1 1.6a2 2 0 0 0-1.4 1.4l-1.6 6.1a.5.5 0 0 1-1 0z"/><path d="M20 3v4M22 5h-4"/>'};
function icon(k){return '<i class="ic" aria-hidden="true"><svg viewBox="0 0 24 24">'+IC[k]+'</svg></i>'}
var $=function(i){return document.getElementById(i)};
var cur='ai';

const solutionTabs = $('tabs');
const solutionPanel = $('panel');
const aiSolutionCards = {
  deliverables: [
    { icon: 'ai', title: 'Opportunity shortlist', description: 'Ranked by expected impact and implementation effort.' },
    { icon: 'layers', title: 'Working prototype', description: 'Tested against your data and real tasks.' },
    { icon: 'agents', title: 'Workflow integration', description: 'Connects to the systems your team already uses.' },
    { icon: 'ml', title: 'Success measures', description: 'Agree how to measure results before development.' },
  ],
  projects: [
    { icon: 'mail', title: 'Document triage', description: 'Classify and route incoming documents and emails.' },
    { icon: 'bot', title: 'Knowledge assistant', description: 'Answer questions using internal documents.' },
    { icon: 'chat', title: 'Support drafts', description: 'Prepare customer replies for your team to review.' },
    { icon: 'pulse', title: 'Recurring reports', description: 'Turn source data into clear, regular summaries.' },
  ],
};
solutionTabs.innerHTML = K.map(key => `<button class="tab" id="solution-tab-${key}" type="button" role="tab" aria-controls="panel" data-k="${key}">${icon(key)}${S[key].n}</button>`).join('');

function renderTabs(){
  for (const tab of solutionTabs.children) {
    const selected = tab.dataset.k === cur;
    tab.setAttribute('aria-selected',selected);
    tab.tabIndex = selected ? 0 : -1;
  }
  const solution = S[cur];
  const cards = cur === 'ai' ? aiSolutionCards : {
    deliverables: solution.g.map(title => ({ title })),
    projects: solution.p.map(title => ({ title })),
  };
  const cardItems = items => items.map(item => `
    <li class="solution-card rv">
      ${item.icon ? icon(item.icon) : ''}
      <h4>${item.title}</h4>
      ${item.description ? `<p>${item.description}</p>` : ''}
    </li>`).join('');
  solutionPanel.setAttribute('aria-labelledby','solution-tab-'+cur);
  solutionPanel.querySelectorAll('.solution-card.rv:not(.in)').forEach(card => io?.unobserve(card));
  solutionPanel.innerHTML = `
    <div class="solution-overview">
      <div>
        <h2 class="hd">${solution.t}</h2>
        <p>${solution.d}</p>
      </div>
      <a class="btn bp" href="#contact">Discuss your project <span aria-hidden="true">↗</span></a>
    </div>
    <div class="solution-details">
      <section>
        <h3 class="hd">What you get</h3>
        <ul class="solution-cards solution-deliverables">${cardItems(cards.deliverables)}</ul>
      </section>
      <section>
        <h3 class="hd">Typical projects</h3>
        <ul class="solution-cards solution-projects">${cardItems(cards.projects)}</ul>
      </section>
    </div>`;
  observe();
}
function openSol(k){cur=k;renderTabs();location.hash='solutions'}

$('rows').innerHTML=K.map(function(k,i){return '<div class="row" tabindex="0" role="link" data-k="'+k+'"><small>0'+(i+1)+'</small><h3 class="hd">'+S[k].n+'</h3><p>'+S[k].d+'</p><span class="ra" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span></div>'}).join('');
$('rows').addEventListener('click',function(e){var r=e.target.closest('.row');if(r)openSol(r.dataset.k)});
$('rows').addEventListener('keydown',function(e){var r=e.target.closest('.row');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openSol(r.dataset.k)}});
solutionTabs.addEventListener('click',function(event){
  const tab = event.target.closest('.tab');
  if (!tab || tab.dataset.k === cur) return;
  cur = tab.dataset.k;
  renderTabs();
});
solutionTabs.addEventListener('keydown',function(event){
  const index = K.indexOf(cur);
  const targets = {
    ArrowLeft: (index - 1 + K.length) % K.length,
    ArrowRight: (index + 1) % K.length,
    Home: 0,
    End: K.length - 1
  };
  const target = targets[event.key];
  if (typeof target !== 'number') return;
  event.preventDefault();
  cur = K[target];
  renderTabs();
  solutionTabs.children[target].focus();
});
solutionPanel.addEventListener('click',function(event){
  if (event.target.closest('a[href="#contact"]')) setContactInterest(S[cur].n);
});

$('chips').addEventListener('click',function(e){
  var b=e.target.closest('.chip');if(!b)return;
  [].forEach.call($('chips').children,function(c){c.setAttribute('aria-pressed',c===b)});
  var k=b.dataset.k;
  $('res').innerHTML='<div><h3 class="hd">Start with '+S[k].n+'</h3><p>'+S[k].d+'</p></div><button class="btn bp" data-go="'+k+'">See details</button>';
});
$('res').addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(b)openSol(b.dataset.go)});

function show(){
  var h=location.hash.slice(1);if(PAGES.indexOf(h)<0)h='home';
  PAGES.forEach(function(p){$('p-'+p).hidden=(p!==h)});
  document.querySelectorAll('.nav a[href]:not(.logo)').forEach(function(a){
    if(a.hash==='#'+h)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo({top:0,behavior:"instant"});
  $('nl').classList.remove('open');$('mb').setAttribute('aria-expanded','false');
  observe();
}
window.addEventListener('hashchange',show);

$('mb').addEventListener('click',function(){var o=$('nl').classList.toggle('open');$('mb').setAttribute('aria-expanded',o)});

var io=null;
function observe(){
  var els=document.querySelectorAll('.pg:not([hidden]) .rv:not(.in),.pg:not([hidden]) .sr:not(.in)');
  if(!('IntersectionObserver' in window)){[].forEach.call(els,function(e){e.classList.add('in')});return}
  if(!io)io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
  [].forEach.call(els,function(e){io.observe(e)});
}

const contactForm = $('f');
const contactMailto = $('contact-email').href;
const contactInterest = contactForm.elements.namedItem('interest');
const contactHints = {
  'AI solutions': 'Which task would you like AI to help with?',
  'Agentic AI': 'Which workflow should the agent handle, and where should a person approve its work?',
  'Machine learning': 'What would you like to predict or measure, and what data do you have?',
  'Cloud': 'What are you running today, and what would you like to move or improve?',
  'Cloud security': 'Which cloud or AI systems would you like us to review?',
  'Something else': 'What are you trying to achieve, and what would a good outcome look like?'
};

function updateContactHint() {
  const hint = $('contact-hint');
  const text = contactHints[contactInterest.value];
  if (hint.textContent === text) return;
  hint.textContent = text;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hint.getAnimations().forEach(animation => animation.cancel());
    hint.animate([{ opacity: .35, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
  }
}

function setContactInterest(topic) {
  contactInterest.value = topic;
  updateContactHint();
}

(function(){
  const fields = [
    { input: $('n'), error: $('en'), valid: value => value.length > 0, message: 'Please enter your name.' },
    { input: $('e'), error: $('ee'), valid: value => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value), message: 'Please enter a valid email address.' },
    { input: $('m'), error: $('em'), valid: value => value.length >= 10, message: 'Please enter at least 10 characters about your project.' }
  ];

  function validate({ input, error, valid, message }) {
    const isValid = valid(input.value.trim());
    error.textContent = isValid ? '' : message;
    if (isValid) input.removeAttribute('aria-invalid');
    else input.setAttribute('aria-invalid','true');
    return isValid;
  }

  for (const field of fields) {
    field.input.addEventListener('blur',function(){
      if (field.input.value || field.error.textContent) validate(field);
    });
    field.input.addEventListener('input',function(){
      if (field.error.textContent) validate(field);
    });
  }

  contactForm.addEventListener('change',function(event){
    if (event.target.name === 'interest') updateContactHint();
  });
  contactForm.addEventListener('input',function(){
    $('cnt').textContent = $('m').value.length+' / '+$('m').maxLength;
    $('ok').hidden = true;
  });
  updateContactHint();

  contactForm.addEventListener('submit',async function(event){
    event.preventDefault();
    const submit = contactForm.querySelector('button[type="submit"]');
    if (submit.disabled) return;
    const invalid = fields.filter(field => !validate(field));
    if (invalid.length) {
      invalid[0].input.focus();
      return;
    }

    const details = {
      name: $('n').value.trim(),
      email: $('e').value.trim(),
      phone: $('contact-phone').value.trim(),
      company: $('c').value.trim(),
      interest: contactInterest.value,
      timeline: $('tl').value,
      message: $('m').value.trim()
    };

    const status = $('ok');
    status.hidden = true;
    submit.disabled = true;
    submit.textContent = 'Sending…';
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(details)
      });
      const result = await response.json();
      status.dataset.state = response.ok ? 'success' : 'error';
      status.textContent = result.message;
    } catch {
      status.dataset.state = 'error';
      status.textContent = 'Delivery could not be confirmed. Please try again or email us directly.';
    } finally {
      status.hidden = false;
      submit.disabled = false;
      submit.textContent = 'Send enquiry';
    }
  });
})();

var F={ai:'A short discovery session to map where AI can help most, ending in a ranked shortlist.',agents:'Pick one workflow, map every step and decide where a person approves.',ml:'A data audit: what you have, its quality and whether it can answer your question.',cloud:'An architecture and cost review of your current setup, followed by a plan.',sec:'A security assessment of access, data and configuration, with prioritised fixes.'};
var FO=[['agents','Automate repetitive work'],['ml','Predict outcomes from data'],['cloud','Move to or run in the cloud'],['sec','Secure what we have'],['ai','Not sure yet']];
$('chips').innerHTML=FO.map(function(o){return '<button class="fo" role="radio" aria-checked="false" tabindex="-1" data-k="'+o[0]+'">'+icon(o[0])+'<span>'+o[1]+'<small>'+S[o[0]].n+'</small></span></button>'}).join('');
function pick(k,focus,anim){
  [].forEach.call($('chips').children,function(c){var on=c.dataset.k===k;c.setAttribute('aria-checked',on);c.tabIndex=on?0:-1;if(on&&focus)c.focus()});
  var s=S[k];
  $('res').className='fres'+(anim?' sw':'');
  $('res').innerHTML='<span class="tg">Recommended for you</span><h3 class="hd">'+s.n+'</h3><p>'+s.d+'</p><div class="fs"><small>Your first step</small>'+F[k]+'</div><div class="fs"><small>What you get</small><ul>'+s.g.slice(0,3).map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div><div class="fb"><button class="btn p" data-talk="'+k+'">Talk to us about this</button><button class="btn o" data-go="'+k+'">See details</button></div>';
}
$('chips').addEventListener('click',function(e){var b=e.target.closest('.fo');if(b){pick(b.dataset.k,false,true);var c=$('chips');if(c.scrollWidth>c.clientWidth)c.scrollTo({left:b.offsetLeft-(c.clientWidth-b.offsetWidth)/2,behavior:'smooth'})}});
$('chips').addEventListener('keydown',function(e){
  var ks=FO.map(function(o){return o[0]}),i=ks.indexOf(document.activeElement.dataset.k),d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];
  if(d&&i>-1){e.preventDefault();pick(ks[(i+d+ks.length)%ks.length],true,true)}
});
$('res').addEventListener('click',function(e){var b=e.target.closest('[data-talk]');if(b){setContactInterest(S[b.dataset.talk].n);location.hash='contact'}});
pick('agents',false,false);
var ST=[
{n:'Discover',d:'We start with conversations, not code. We learn your goals, your data and your constraints.',w:['A scoped problem statement','A review of your data and systems','Success measures agreed up front'],p:['A sponsor and a domain expert from your team','Our lead engineer']},
{n:'Prototype',d:'A working version, built quickly on real data, so you can react to something tangible.',w:['A functioning prototype','Early evaluation results','A clear recommendation on what to build next'],p:['Your day-to-day users for feedback','Our engineers and designers']},
{n:'Harden',d:'We make it production-ready: tested, secured, monitored and documented.',w:['Security and privacy review','Automated tests and evaluation suites','Monitoring and alerting in place'],p:['Your security and IT contacts','Our security and cloud engineers']},
{n:'Hand over',d:'We deploy, document and train your team so you can run it with confidence.',w:['Documentation and runbooks','Team training sessions','Optional ongoing support'],p:['Your operations team','Our delivery lead']}
];
var si=0,man=false,tm=null,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function step(i){
  si=i;var s=ST[i];
  $('stp').className='stp'+(man||reduce?' man':'');
  $('stp').innerHTML='<div class="sb" role="tablist">'+ST.map(function(x,j){return '<button class="sbt'+(j<i?' dn':'')+'" role="tab" aria-selected="'+(j===i)+'" data-s="'+j+'">Step 0'+(j+1)+'<b>'+x.n+'</b><i></i></button>'}).join('')+'</div>'+
  '<div class="sp"><div><h3 class="hd">'+s.n+'</h3><p>'+s.d+'</p></div><div><small>What you get</small><ul>'+s.w.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div><div><small>Who is involved</small><ul>'+s.p.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div></div>';
}
$('stp').addEventListener('click',function(e){var b=e.target.closest('.sbt');if(b){man=true;clearInterval(tm);step(+b.dataset.s)}});
step(0);
if(!reduce)tm=setInterval(function(){if(!$('p-home').hidden&&!man)step((si+1)%ST.length)},6000);
var CIR=2*Math.PI*21;$('tp').style.strokeDasharray=CIR;
function sc(){
  var y=window.scrollY,h=document.documentElement.scrollHeight-window.innerHeight;
  var progress=h>0?Math.min(1,Math.max(0,y/h)):0;
  $('tp').style.strokeDashoffset=CIR*(1-progress);
  $('top').classList.toggle('on',y>400);
  document.querySelector('.nav').classList.toggle('sc',y>8);
  $('nav-progress').textContent=Math.round(progress*100)+'%';
}
window.addEventListener('scroll',sc,{passive:true});
window.addEventListener('resize',sc);
window.addEventListener('hashchange',sc);
$('top').addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
sc();
const updatesEmail = $('ne');
const updatesFeedback = $('fm');
updatesEmail.addEventListener('input',function(){
  updatesEmail.removeAttribute('aria-invalid');
  updatesFeedback.textContent = '';
});
$('nf').addEventListener('submit',function(event){
  event.preventDefault();
  const email = updatesEmail.value.trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    updatesEmail.setAttribute('aria-invalid','true');
    updatesFeedback.textContent = 'Enter a valid work email address.';
    updatesEmail.focus();
    return;
  }
  updatesFeedback.textContent = 'Send the draft from your email app to request updates.';
  window.location.href = contactMailto+'?subject='+encodeURIComponent('Metrova updates request')+'&body='+encodeURIComponent('Please add me to Metrova updates: '+email);
});
document.querySelector('.ft').addEventListener('click',function(e){var a=e.target.closest('[data-sol]');if(a){e.preventDefault();openSol(a.dataset.sol);window.scrollTo({top:0,behavior:"instant"})}});
(function(){
  function svg(k,c){return '<i class="'+c+'" aria-hidden="true"><svg viewBox="0 0 24 24">'+IC[k]+'</svg></i>'}
  var q=function(x){return document.querySelectorAll(x)};
  const topicIcons = { 'AI solutions':'ai', 'Agentic AI':'agents', 'Machine learning':'ml', 'Cloud':'cloud', 'Cloud security':'sec', 'Something else':'chat' };
  q('.contact-topic').forEach(function(topic){
    const key = topicIcons[topic.querySelector('input').value];
    topic.querySelector('.contact-topic-card').insertAdjacentHTML('afterbegin',svg(key,'contact-topic-icon'));
  });
  [].forEach.call(q('.pg:not(#p-home) .hero'),function(h){h.insertAdjacentHTML('afterbegin','<div class="orbs" aria-hidden="true"><i></i><i></i><i></i></div>')});
  var pageIcons={solutions:'ai',products:'layers',security:'sec',about:'user'};
  Object.keys(pageIcons).forEach(function(page){
    var hero=$('p-'+page).querySelector('.hero > .w');
    hero.classList.add('hero-with-icon');
    hero.insertAdjacentHTML('beforeend',svg(pageIcons[page],'hero-icon'));
  });
  $('p-contact').querySelector('.info').insertAdjacentHTML('afterbegin',svg('mail','hero-icon hero-icon-compact'));
  $('p-zorvyn').querySelector('.zh > div').insertAdjacentHTML('afterbegin','<span class="hero-icon hero-icon-compact zorvyn-hero-icon" aria-hidden="true"><img src="/zorvyn-logo.svg" alt="" width="96" height="96"></span>');
  $('p-home').querySelector('.badge a').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+IC.cloud+'</svg>';
  q('.hero-icon svg :is(path,rect,circle), #p-home .badge a path').forEach(function(stroke){
    stroke.setAttribute('pathLength','1');
  });
  [].forEach.call(q('#p-solutions h1,#p-products h1,#p-zorvyn h1,#p-security h1,#p-about h1,#p-contact h1'),function(h){h.innerHTML=h.textContent.split(' ').map(function(w,i,a){return '<span class="wd'+(i==a.length-1?' sf':'')+'" style="--i:'+i+'">'+w+'</span>'}).join(' ')});
  var si=['user','lock','net','pulse','bot'];
  [].forEach.call(q('#p-security summary'),function(e,i){e.insertAdjacentHTML('afterbegin',svg(si[i],'ic2'))});
  var ai=['chat','power','lock','layers'];
  [].forEach.call($('p-about').querySelectorAll('.sec')[0].querySelectorAll('.card'),function(c,i){c.insertAdjacentHTML('afterbegin',svg(ai[i],'big'))});
  var ci=['mail','pin','clock','phone'];
  [].forEach.call(q('.info p'),function(p,i){p.innerHTML=svg(ci[i],'ic2')+'<span>'+p.innerHTML+'</span>'});
  var w=$('wipe');window.addEventListener('hashchange',function(){w.classList.remove('go');void w.offsetWidth;w.classList.add('go')});
})();
(function(){
  var rd=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sel='.sec .lab,.sec .h2,.rows .row,.acc details,.band .w>*,.pg:not(#p-home) .hero .w>.lab,.pg:not(#p-home) .hero .w>h1,.pg:not(#p-home) .hero .w>.lead,.info p';
  [].forEach.call(document.querySelectorAll(sel),function(e){var i=[].indexOf.call(e.parentNode.children,e);e.classList.add('sr');e.style.setProperty('--d',Math.min(i,6)*.08+'s')});
  [].forEach.call(document.querySelectorAll('.rv'),function(e){e.style.transitionDelay=([].indexOf.call(e.parentNode.children,e)%4)*.1+'s'});
  if(rd)return;
  var R=document.documentElement,t=false;
  
  if(!matchMedia('(hover:hover)').matches)return;
  document.addEventListener('mousemove',function(e){
    R.style.setProperty('--mx',(e.clientX/innerWidth-.5).toFixed(3));R.style.setProperty('--my',(e.clientY/innerHeight-.5).toFixed(3));
    var b=e.target.closest&&e.target.closest('.btn,.badge a');
    if(b){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.25)+'px '+((e.clientY-r.top-r.height/2)*.35)+'px'}
    var c=e.target.closest&&e.target.closest('.card');
    if(c){var q=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-q.left)+'px');c.style.setProperty('--y',(e.clientY-q.top)+'px')}
  });
  document.addEventListener('mouseout',function(e){var b=e.target.closest&&e.target.closest('.btn,.badge a');if(b)b.style.translate=''});
})();
(function(){var m=$('mb'),n=$('nl');function close(){n.classList.remove('open');m.setAttribute('aria-expanded','false')}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){close();m.focus()}});
document.addEventListener('click',function(e){if(n.classList.contains('open')&&!e.target.closest('.nav'))close()});
n.addEventListener('click',function(e){if(e.target.closest('a')){close();m.focus({preventScroll:true})}});})();
$('nav-theme').addEventListener('click',function(){
  var dark=this.getAttribute('aria-pressed')!=='true';
  this.setAttribute('aria-pressed',dark);
  if(dark)document.documentElement.dataset.theme='dark';
  else delete document.documentElement.dataset.theme;
});
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  [].forEach.call(document.querySelectorAll('.sec .h2'),function(h){
    if(h.children.length)return;h.classList.add('scrub');
    h.innerHTML=h.textContent.split(' ').map(function(w,i,a){return '<span class="sw'+(i==a.length-1?' sf':'')+'">'+w+'</span>'}).join(' ');
  });
  [].forEach.call(document.querySelectorAll('.band .h2'),function(h){var t=h.textContent.split(' ');h.innerHTML=t.slice(0,-1).join(' ')+' <span class="sf">'+t[t.length-1]+'</span>'});
  var R=document.documentElement,cur=window.scrollY,last=cur,v=0,run=false;
  function frame(){
    var y=window.scrollY,vh=window.innerHeight;
    cur+=(y-cur)*.12;
    v+=((y-last)-v)*.12;last=y;
    R.style.setProperty('--sy',cur.toFixed(1));
    R.style.setProperty('--v',Math.max(-40,Math.min(40,v)).toFixed(2));
    [].forEach.call(document.querySelectorAll('.pg:not([hidden]) .scrub'),function(h){
      var r=h.getBoundingClientRect(),p=Math.max(0,Math.min(1,(vh*.92-r.top)/(vh*.45))),w=h.children,n=w.length;
      for(var i=0;i<n;i++)w[i].style.setProperty('--o',(.14+.86*Math.max(0,Math.min(1,p*(n+1)-i-.5))).toFixed(2));
    });
    var b=document.querySelector('.pg:not([hidden]) .band');
    if(b){var q=b.getBoundingClientRect();R.style.setProperty('--bs',Math.max(0,Math.min(1,(vh-q.top)/(vh+q.height))).toFixed(3))}
    if(Math.abs(y-cur)>.2||Math.abs(v)>.2)requestAnimationFrame(frame);else run=false;
  }
  function kick(){if(!run){run=true;requestAnimationFrame(frame)}}
  window.addEventListener('scroll',kick,{passive:true});window.addEventListener('resize',kick);window.addEventListener('hashchange',function(){setTimeout(kick,50)});
  kick();
})();
(function(){
  const canvas = document.querySelector('.hero-network');
  const context = canvas.getContext('2d');
  if (!context) return;

  const hero = canvas.closest('.hero');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const nodes = [
    [.12,.51], [.28,.31], [.27,.71], [.45,.51], [.60,.26],
    [.61,.73], [.73,.51], [.88,.35], [.89,.66]
  ];
  const edges = [[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[4,6],[5,6],[6,7],[6,8]];
  const signalPath = [0,1,3,5,6,7];
  const clamp = value => Math.max(0,Math.min(1,value));
  let frame = 0;

  function draw(){
    frame = 0;
    const bounds = hero.getBoundingClientRect();
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height || bounds.bottom <= 0 || bounds.top >= innerHeight) return;

    const scale = Math.min(devicePixelRatio || 1,2);
    const pixelWidth = Math.round(width * scale);
    const pixelHeight = Math.round(height * scale);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    context.setTransform(scale,0,0,scale,0,0);
    context.clearRect(0,0,width,height);
    const color = getComputedStyle(canvas).getPropertyValue('--acc').trim();
    const travel = clamp(scrollY / Math.min(bounds.height * .5,280));
    const assembly = reducedMotion.matches ? 1 : clamp(travel / .55);
    const settle = 1 - (1 - assembly) ** 2;
    const positions = nodes.map(([x,y],index) => [
      width * (x + Math.sin(index * 2.4 + 1) * .06 * (1 - settle)),
      height * (y + Math.cos(index * 1.9) * .23 * (1 - settle))
    ]);
    const particleCount = width < 360 ? 13 : 26;

    function dot(x,y,radius,opacity){
      context.globalAlpha = opacity;
      context.beginPath();
      context.arc(x,y,radius,0,Math.PI * 2);
      context.fill();
    }

    context.fillStyle = color;
    context.strokeStyle = color;
    for (let index = 0; index < particleCount; index++) {
      const angle = index * 2.39996;
      const radius = Math.sqrt((index + 1) / particleCount);
      const drift = reducedMotion.matches ? 0 : travel * .45;
      dot(width * (.5 + Math.cos(angle + drift) * radius * .47),
          height * (.5 + Math.sin(angle + drift) * radius * .42),
          index % 4 === 0 ? 2 : 1,.24);
    }

    context.lineWidth = 1.25;
    for (const [from,to] of edges) {
      context.globalAlpha = .16 + settle * .43;
      context.beginPath();
      context.moveTo(...positions[from]);
      context.lineTo(...positions[to]);
      context.stroke();
    }

    positions.forEach(([x,y],index) => {
      const hub = index === 3 || index === 6;
      dot(x,y,hub ? 13 : 8,.11);
      dot(x,y,hub ? 4.5 : 3,.72 + settle * .24);
    });

    if (!reducedMotion.matches && travel > .35) {
      const segments = signalPath.length - 1;
      const distance = clamp((travel - .35) / .65) * segments;
      const segment = Math.min(Math.floor(distance),segments - 1);
      const position = distance - segment;
      const [x,y] = positions[signalPath[segment]];
      const [endX,endY] = positions[signalPath[segment + 1]];
      const signalX = x + (endX - x) * position;
      const signalY = y + (endY - y) * position;
      dot(signalX,signalY,16,.19);
      dot(signalX,signalY,5,1);
    }
  }

  function scheduleDraw(){
    if (!frame) frame = requestAnimationFrame(draw);
  }

  new ResizeObserver(scheduleDraw).observe(canvas);
  window.addEventListener('scroll',scheduleDraw,{passive:true});
  window.addEventListener('hashchange',scheduleDraw);
  reducedMotion.addEventListener('change',scheduleDraw);
  $('nav-theme').addEventListener('click',scheduleDraw);
  scheduleDraw();
})();
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var fine=false;
  // ripple
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.btn');if(!b)return;var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),i=document.createElement('span');i.className='rp';i.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';b.appendChild(i);setTimeout(function(){i.remove()},700)});
  // label decode
  var A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function scr(el){var t=el.textContent,n=0;(function f(){var k=Math.floor(++n/2);el.textContent=t.slice(0,k)+t.slice(k).replace(/[^ ]/g,function(){return A[Math.random()*26|0]});if(k<t.length)setTimeout(f,26);else el.textContent=t})()}
  if(!fine)return;
  // cursor spring, tilt
  var cu=document.createElement('div');cu.className='cur';document.body.appendChild(cu);
  var tx=0,ty=0,x=0,y=0,vx=0,vy=0,sc=1,ts=1,run=false;
  function loop(){vx=(vx+(tx-x)*.16)*.74;vy=(vy+(ty-y)*.16)*.74;x+=vx;y+=vy;sc+=(ts-sc)*.16;
    cu.style.transform='translate3d('+(x-18)+'px,'+(y-18)+'px,0) scale('+sc.toFixed(3)+')';
    if(Math.abs(tx-x)>.1||Math.abs(ty-y)>.1||Math.abs(ts-sc)>.01)requestAnimationFrame(loop);else run=false}
  document.addEventListener('mousemove',function(e){
    tx=e.clientX;ty=e.clientY;cu.style.opacity=1;
    var h=e.target.closest&&e.target.closest('a,button,.row,.card,.fo,summary,.tab,.sbt'),t=e.target.closest&&e.target.closest('input,select,textarea');
    ts=t?.6:(h?1.9:1);cu.classList.toggle('big',!!h);cu.classList.toggle('txt',!!t);
    if(!run){run=true;requestAnimationFrame(loop)}
    var cd=e.target.closest&&e.target.closest('.card');
    if(cd){var q=cd.getBoundingClientRect(),px=(e.clientX-q.left)/q.width-.5,py=(e.clientY-q.top)/q.height-.5,mg=Math.hypot(px,py)||.001;cd.style.transitionDelay='0s';cd.style.rotate=(-py/mg)+' '+(px/mg)+' 0 '+(mg*16).toFixed(2)+'deg';cd.style.scale='1.03'}
  });
  document.addEventListener('mouseout',function(e){var cd=e.target.closest&&e.target.closest('.card');if(cd){cd.style.rotate='';cd.style.scale=''}if(!e.relatedTarget)cu.style.opacity=0});
})();
(function(){
  [].forEach.call(document.querySelectorAll('#p-zorvyn [data-ic]'),function(c){c.insertAdjacentHTML('afterbegin','<span class="big" aria-hidden="true"><svg viewBox="0 0 24 24">'+IC[c.dataset.ic]+'</svg></span>')});
  var d=$('zd'),tx=$('zt'),st=['Reading your brand voice…','Drafting this week’s posts…','Waiting for your approval'],i=0;
  setInterval(function(){i=(i+1)%st.length;tx.style.animation='none';void tx.offsetWidth;tx.style.animation='';tx.textContent=st[i]},2600);
  d.addEventListener('click',function(e){var b=e.target.closest('[data-ap]');if(!b)return;var p=b.closest('.zp'),o=p.classList.toggle('ok2');b.setAttribute('aria-pressed',o);var n=d.querySelectorAll('.zp.ok2').length;$('zc').textContent=n+' of 3 approved';$('zb').style.width=(n/3*100)+'%'});
})();
(function(){document.addEventListener('click',function(e){var x=e.target.closest&&e.target.closest('[data-ext]');if(x){e.preventDefault();e.stopPropagation();window.open(x.dataset.ext,'_blank','noopener')}},true)})();
renderTabs();show();
})();
