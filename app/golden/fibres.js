(() => {
  'use strict';
  const pageHero=document.querySelector('.fibre-page-hero'), compact=!!pageHero;
  const track=pageHero||document.querySelector('.fibre-track'), stage=pageHero||document.querySelector('.fibre-stage'), canvas=document.querySelector('#fibres');
  if(!track||!canvas)return;
  const blocks=[...document.querySelectorAll('[data-story]')], meter=document.querySelector('.story-meter i');
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  const burger=document.querySelector('.burger'),nav=document.querySelector('.navpanel');
  const closeMenu=()=>{burger.setAttribute('aria-expanded','false');nav.classList.remove('open')};
  if(!compact){
  burger.addEventListener('click',()=>{const on=burger.getAttribute('aria-expanded')!=='true';burger.setAttribute('aria-expanded',String(on));nav.classList.toggle('open',on)});
  document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenu()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
  }
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const smooth=(a,b,x)=>{const q=clamp((x-a)/(b-a));return q*q*(3-2*q)};
  const mix=(a,b,t)=>a+(b-a)*t;
  const keys=[[0,3.2],[2.5,5.7],[3,7],[10.5,14.5],[11.1,15.7],[18,22.6]];
  function storyTime(s){for(let i=1;i<keys.length;i++)if(s<=keys[i][0])return mix(keys[i-1][1],keys[i][1],clamp((s-keys[i-1][0])/(keys[i][0]-keys[i-1][0])));return 22.6}
  function show(el,a,transform){el.style.opacity=a.toFixed(3);el.style.visibility=a>.015?'visible':'hidden';el.style.transform=transform;el.inert=a<.15;el.setAttribute('aria-hidden',String(a<.15))}
  const signal=document.querySelector('.fibre-signal');
  const chapters=[...document.querySelectorAll('[data-chapter]')];
  const scrambles=blocks.slice(0,3).map(block=>[...block.querySelectorAll('.story-kicker,h1,h2')].flatMap(el=>{
    el.setAttribute('aria-label',el.textContent.trim());
    return [...el.childNodes].filter(node=>node.nodeType===3).map(node=>({node,value:node.textContent}));
  }));
  const glyphs='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const heroParagraph=blocks[0]?.querySelector('p'),heroPrimary=blocks[0]?.querySelector('.story-button.primary'),heroSecondary=blocks[0]?.querySelector('.story-actions .story-button:not(.primary)');
  function resolve(items,amount,clock){
    for(const item of items){
      const n=Math.floor(item.value.length*clamp(amount));
      const text=[...item.value].map((ch,i)=>i<n||/\s|[.·]/.test(ch)?ch:glyphs[(Math.floor(clock*15)+i*17)%glyphs.length]).join('');
      if(item.node.textContent!==text)item.node.textContent=text;
    }
  }
  function copy(t,intro){
    const mobile=innerWidth<=900,instant=preference.matches;
    resolve(scrambles[0],instant?1:(intro-.13)/.78,intro);
    if(heroParagraph)heroParagraph.style.opacity=instant?'1':String(smooth(.97,1.3,intro));
    if(heroPrimary){const wipe=instant?1:smooth(.83,1.13,intro);heroPrimary.style.clipPath=wipe>=1?'none':'inset(0 '+((1-wipe)*100)+'% 0 0)';heroPrimary.style.pointerEvents=wipe>.9?'':'none'}
    if(heroSecondary){let fade=instant?1:smooth(1.17,1.3,intro);heroSecondary.style.opacity=String(fade);heroSecondary.style.pointerEvents=fade>.9?'':'none'}
    resolve(scrambles[1],instant?1:(t-4.05)/.65,t);
    resolve(scrambles[2],instant?1:(t-13.5)/.65,t);
    signal.style.opacity=(smooth(4.12,4.38,t)*(1-smooth(5.15,5.85,t))).toFixed(3);
    signal.style.transform='scaleX('+smooth(4.12,4.55,t)+')';
    // Each chapter covers a previously uncaptioned part of the animation.
    // The dominant panel remains readable during a handoff, rather than overlapping copy.
    const windowed=(start,ready,leave,end)=>smooth(start,ready,t)*(1-smooth(leave,end,t));
    const a=(1-smooth(4.05,4.55,t))*(instant?1:smooth(.05,.6,intro));
    const b=windowed(4.05,4.55,7.35,7.85);
    const e=windowed(7.35,7.85,10.3,10.8);
    const f=windowed(10.3,10.8,13.55,14.05);
    const c=windowed(13.55,14.05,15.95,16.45);
    const hasDashboard=!!blocks[3];
    const g=hasDashboard?windowed(15.95,16.45,19.45,20.05):smooth(15.95,16.45,t);
    const d=hasDashboard?smooth(19.3,20.7,t):0;
    const weights=[a,b,e,f,c,g,d];
    let active=weights.indexOf(Math.max(...weights));
    const panels=[blocks[0],blocks[1],chapters[0],chapters[1],blocks[2],chapters[2]];
    panels.forEach((el,i)=>{
      const weight=weights[i],on=i===active;
      const opacity=on?(i===0&&intro<.6?a:Math.max(.66,weight)):0;
      const drift=instant?0:(1-weight)*18;
      let transform='translateY('+drift+'px)';
      if(!mobile&&i===0)transform='translateY(calc(-50% - '+(1-weight)*8+'vh))';
      if(!mobile&&i===1)transform='translateY(calc(-25% + '+drift+'px))';
      if(!mobile&&i===4)transform='translate(-50%,calc(-50% + '+drift+'px))';
      show(el,opacity,transform);
    });
    const rise=instant?1:smooth(19.3,22.6,t);
    if(hasDashboard)show(blocks[3],active===6?Math.max(.68,d):d*.35,'translate(-50%,calc(-50% + '+((1-rise)*62)+'vh)) perspective(1400px) rotateX('+((1-rise)*48)+'deg)');
  }
  let renderer=null,draw=null;
  function activateFallback(){
    const surface=document.createElement('canvas');surface.id='fibres';surface.setAttribute('aria-hidden','true');
    stage.querySelector('#fibres')?.replaceWith(surface);
    try{renderer=window.MetrovaEnergy.create(surface,{forceCanvas:true});draw=renderer.draw;stage.dataset.renderer=renderer.type}
    catch(e){console.warn('Metrova fallback:',e);draw=null;stage.dataset.renderer='fallback'}
  }
  try{renderer=window.MetrovaEnergy.create(canvas);draw=renderer.draw;stage.dataset.renderer=renderer.type}
  catch(e){console.warn('Metrova energy:',e.message);activateFallback()}
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();activateFallback();schedule()});
  // Scroll determines the chapter; an independent clock animates the fibres at rest.
  // Only suspend when the stage is actually off-screen, the tab is hidden, or
  // the visitor requests reduced motion. Resume on visibility/pageshow.
  let last=0, elapsed=0, sSm=0, frame=0, visible=true, dirty=true;
  let lastCopy=-1, lastIntro=-1, lastReport=-1, drawings=0;
  function tick(now){
    frame=0;
    if(!visible||document.hidden)return;
    const realDt=last?Math.max(0,now-last):16;
    const dt=Math.min(80,realDt);
    last=now;
    if(!preference.matches)elapsed+=Math.min(250,realDt)/1000;
    const r=track.getBoundingClientRect(),len=Math.max(1,compact?r.height:r.height-stage.clientHeight),target=clamp(-r.top/len)*18;
    sSm=preference.matches?target:mix(sSm,target,1-Math.exp(-dt/150));
    if(Math.abs(sSm-target)<.002)sSm=target;
    const t=compact?mix(3.2,5.7,sSm/18):storyTime(sSm),intro=preference.matches?3:Math.min(3,elapsed);
    if(!compact&&(dirty||Math.abs(t-lastCopy)>.0001||intro!==lastIntro)){
      copy(t,intro);if(meter)meter.style.transform='scaleX('+(sSm/18)+')';
      lastCopy=t;lastIntro=intro;
    }
    if(draw){
      try{draw(t,preference.matches?0:elapsed,intro);drawings++}
      catch(e){console.warn('Metrova animation recovery:',e);activateFallback()}
    }
    if(now-lastReport>450){stage.dataset.motionFrame=String(drawings);stage.dataset.motionTime=elapsed.toFixed(2);lastReport=now}
    dirty=false;
    if(visible&&!preference.matches)schedule();
  }
  function schedule(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(tick)}
  function invalidate(){dirty=true;schedule()}
  function visibility(on){
    visible=on;last=0;
    if(on)invalidate();else{cancelAnimationFrame(frame);frame=0}
  }
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>visibility(e.isIntersecting),{threshold:0}).observe(track);
  addEventListener('scroll',invalidate,{passive:true});
  addEventListener('resize',invalidate,{passive:true});
  addEventListener('pageshow',()=>{last=0;invalidate()});
  document.addEventListener('visibilitychange',()=>{
    last=0;
    if(document.hidden){cancelAnimationFrame(frame);frame=0}else invalidate()
  });
  preference.addEventListener?.('change',()=>{last=0;invalidate()});
  schedule();
})();
