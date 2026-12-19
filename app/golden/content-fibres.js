/* Shared golden fibre current behind the content and footer conversation CTA. */
(() => {
  'use strict';
  function mount(main, isCTA=false){
  if(!main)return;
  const layer=document.createElement('div');layer.className='content-fibre-layer';layer.setAttribute('aria-hidden','true');
  const canvas=document.createElement('canvas');canvas.className='content-fibre-canvas';canvas.setAttribute('aria-hidden','true');
  layer.append(canvas);main.prepend(layer);main.classList.add('content-fibres');
  const ctx=canvas.getContext('2d',{alpha:true});if(!ctx){layer.remove();main.classList.remove('content-fibres');return}
  const rm=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
  const hash=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453123;return v-Math.floor(v)};
  const lightweight=matchMedia('(max-width:900px), (pointer:coarse)').matches || (navigator.hardwareConcurrency||8)<=4 || (navigator.deviceMemory||8)<=4;
  const seeds=Array.from({length:lightweight?64:120},(_,i)=>({r:hash(i+3),s:hash(i+76),phase:hash(i+199)*Math.PI*2,weight:hash(i+451)}));
  let w=0,h=0,ratio=1,visible=false,raf=0,prior=0,scroll=0,started=performance.now(),target=0,painted=0,force=true;
  function size(){
    const nw=canvas.clientWidth,nh=canvas.clientHeight,nr=Math.min(devicePixelRatio||1,lightweight?.8:1.15,Math.sqrt((lightweight?250000:850000)/Math.max(1,nw*nh)));
    if(nw===w&&nh===h&&nr===ratio)return;
    w=nw;h=nh;ratio=nr;canvas.width=Math.max(1,Math.round(w*ratio));canvas.height=Math.max(1,Math.round(h*ratio));
  }
  function draw(now){
    size();if(!w||!h)return;
    const rect=main.getBoundingClientRect(),range=Math.max(1,rect.height-innerHeight*.35);
    target=isCTA?clamp((innerHeight-rect.top)/(innerHeight+rect.height)):clamp(-rect.top/range);
    const dt=Math.min(75,now-prior||16);prior=now;
    scroll=rm.matches?target:scroll+(target-scroll)*(1-Math.exp(-dt/(lightweight?85:150)));
    if(Math.abs(target-scroll)<.003)scroll=target;
    const time=rm.matches?0:(now-started)/1000;
    ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
    const intro=isCTA?1:clamp((rect.bottom)/Math.max(1,h*.40)),fade=isCTA?1:clamp(rect.bottom/h);
    const ar=w/h,mobile=ar<.9;
    // A looping diagonal wave moves vertically and changes direction with the scroll.
    const bend=Math.sin(scroll*Math.PI*2.6+.4);
    const center=.62+.17*Math.sin(scroll*Math.PI*3.3-.8);
    const drift=.10*Math.sin(time*.32+scroll*4);
    const backwards=.45*Math.sin(scroll*Math.PI*2);
    const slope=(mobile?.42:.55)+.16*bend;
    const spread=mobile?.21:.27;
    const scale=mobile?.78:1;
    const grad=ctx.createLinearGradient(0,h*.75,w,h*.23);
    grad.addColorStop(0,'rgba(165,110,54,0)');
    grad.addColorStop(.16,'rgba(165,110,54,.45)');
    grad.addColorStop(.40,'rgba(231,189,100,.82)');
    grad.addColorStop(.62,'rgba(247,230,196,.93)');
    grad.addColorStop(.86,'rgba(231,189,100,.70)');
    grad.addColorStop(1,'rgba(247,230,196,.27)');
    function strand(seed){
      const q=(seed.r-.5)*2;
      const phase=seed.phase+time*(.50+seed.s*.22)+scroll*5;
      const y0=h*(center+slope*.44+q*spread*.16+drift*.25);
      const y1=h*(center-slope*.61+q*spread*.28+drift*.40+backwards*.13);
      const c1=h*(center+slope*.30+q*spread*.70+Math.sin(phase)*.048);
      const c2=h*(center-slope*.78+q*spread+Math.cos(phase*.82)*.05+backwards*.16);
      ctx.moveTo(-w*.12,y0);
      ctx.bezierCurveTo(w*.20,c1,w*.62,c2,w*1.15,y1);
    }
    // The broad low-opacity pass acts as a soft glow behind the sharp strands.
    ctx.strokeStyle=grad;ctx.lineCap='round';ctx.lineJoin='round';
    ctx.globalAlpha=.056*intro*fade*scale;ctx.lineWidth=10;
    ctx.beginPath();for(let i=0;i<seeds.length;i+=8)strand(seeds[i]);ctx.stroke();
    for(let band=0;band<4;band++){
      ctx.beginPath();
      for(const s of seeds)if(Math.min(3,Math.floor(s.weight*4))===band)strand(s);
      ctx.lineWidth=.40+band*.23;
      ctx.globalAlpha=(.10+band*.064)*intro*fade*scale;
      ctx.stroke()
    }
    // Warm highlights drift along individual fibres, keeping the artwork alive at rest.
    for(let i=0;i<seeds.length;i+=19){
      const s=seeds[i],pulse=.45+.55*Math.sin(time*.85+s.phase+scroll*6)**2;
      ctx.beginPath();strand(s);ctx.lineWidth=1.25;ctx.globalAlpha=.38*pulse*intro*fade*scale;ctx.strokeStyle=grad;ctx.stroke()
    }
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  }
  const minInterval=lightweight?1000/15:1000/30;
  function schedule(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(frame)}
  function invalidate(){force=true;schedule()}
  function frame(now){
    raf=0;if(!visible||document.hidden)return;
    if(!force&&now-painted<minInterval){schedule();return}
    draw(now);painted=now;force=false;
    if(!rm.matches&&Math.abs(target-scroll)>.003)schedule();
  }
  function visibility(on){visible=on;if(on){prior=performance.now();invalidate()}else{cancelAnimationFrame(raf);raf=0}}
  if('IntersectionObserver' in window){new IntersectionObserver(([entry])=>visibility(entry.isIntersecting),{rootMargin:'0px'}).observe(main)}else visibility(true);
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',invalidate,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else invalidate()});
  rm.addEventListener?.('change',invalidate);
  }
  mount(document.querySelector('main'));
  mount(document.querySelector('.footer-stage'),true);
})();
