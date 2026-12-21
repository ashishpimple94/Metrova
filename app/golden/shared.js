(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const items = document.querySelectorAll('[data-reveal]');
  if('IntersectionObserver' in window && !reduce.matches){
    document.documentElement.classList.add('motion-ready');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)} });
    }, {threshold:0.08,rootMargin:'0px 0px -24px 0px'});
    items.forEach(item => observer.observe(item));
    reduce.addEventListener?.('change',event=>{if(event.matches){document.documentElement.classList.remove('motion-ready');observer.disconnect()}});
  }
  document.querySelectorAll('.footer-year').forEach(e=>e.textContent=new Date().getFullYear());
  const tabs=document.querySelectorAll('.channel-row button'),output=document.querySelector('.preview-output p'),title=document.querySelector('.preview-output h4');
  const captions={
    LinkedIn:'A smarter workflow starts with a simple idea. Give your team the space to focus on meaningful work by finding the repetitive tasks that can be automated.',
    Instagram:'More room for ideas. Less time on repeat. ✨ Build smarter, create more. #AIForBusiness #WorkSmarter',
    Facebook:'What takes up most of your workday? Let’s talk about the everyday tasks that could be easier with the right tools.'
  };
  function select(tab){tabs.forEach(t=>{t.setAttribute('aria-selected',String(t===tab));t.tabIndex=t===tab?0:-1});title.textContent=tab.textContent+' · Sample caption';output.textContent=captions[tab.textContent]}
  tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(tab));tab.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const next=tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];select(next);next.focus()}})});
})();
/* Reel-like parallax: the footage keeps playing while moving more slowly than the page. */
(() => {
  const root=document.documentElement;
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  const stages=Array.from(document.querySelectorAll('.hero-stage,.top'))
    .map(el=>({el,offset:0,target:0,near:false}));
  if(!stages.length)return;
  let frame=0,dirty=true,enabled=false;
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  function schedule(){if(enabled&&!frame)frame=requestAnimationFrame(update)}
  function invalidate(){dirty=true;schedule()}
  function update(){
    frame=0;if(!enabled)return;
    if(dirty){
      dirty=false;const vh=window.innerHeight;
      stages.forEach(s=>{
        const r=s.el.getBoundingClientRect();
        const max=Math.min(120,vh*.105,Math.max(32,r.height*.19));
        s.near=r.bottom>-vh*.35&&r.top<vh*1.35;
        // Positive offset while scrolling down compensates for some page movement.
        s.target=clamp((vh/2-r.top-r.height/2)*.23,-max,max);
        if(!s.near)s.offset=s.target;
      });
    }
    let moving=false;
    stages.forEach(s=>{
      const gap=s.target-s.offset;
      s.offset=Math.abs(gap)<.12?s.target:s.offset+gap*.18;
      s.el.style.setProperty('--parallax-y',s.offset.toFixed(2)+'px');
      if(s.near&&Math.abs(s.target-s.offset)>.12)moving=true;
    });
    if(moving||dirty)schedule();
  }
  function syncPreference(){
    enabled=!preference.matches;
    root.classList.toggle('parallax-video',enabled);
    if(enabled){dirty=true;schedule()}
    else{cancelAnimationFrame(frame);frame=0;stages.forEach(s=>{s.offset=0;s.target=0;s.el.style.removeProperty('--parallax-y')})}
  }
  addEventListener('scroll',invalidate,{passive:true});
  addEventListener('resize',invalidate,{passive:true});
  addEventListener('pageshow',invalidate);
  if(preference.addEventListener)preference.addEventListener('change',syncPreference);
  else preference.addListener(syncPreference);
  syncPreference();
})();

/* A single responsive menu controller for all routes. */
(() => {
  const burger=document.querySelector('.burger'),nav=document.querySelector('.navpanel');
  if(!burger||!nav)return;
  const mobile=matchMedia('(max-width:900px)');
  const opened=()=>burger.getAttribute('aria-expanded')==='true';
  function setOpen(value,restoreFocus=false){
    const on=mobile.matches&&value;
    burger.setAttribute('aria-expanded',String(on));
    nav.classList.toggle('open',on);
    if(!on&&restoreFocus&&mobile.matches)burger.focus();
    nav.inert=mobile.matches&&!on;
  }
  burger.addEventListener('click',()=>setOpen(!opened()));
  document.addEventListener('click',e=>{
    if(opened()&&!nav.contains(e.target)&&!burger.contains(e.target))setOpen(false,nav.contains(document.activeElement));
  });
  nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false)});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&opened()){e.preventDefault();setOpen(false,true)}
  });
  mobile.addEventListener?.('change',()=>setOpen(false));
  addEventListener('pageshow',()=>setOpen(false));
  setOpen(false);
})();
