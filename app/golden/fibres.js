(() => {
  'use strict';
  const pageHero=document.querySelector('.fibre-page-hero'), compact=!!pageHero;
  const track=pageHero||document.querySelector('.fibre-track'), stage=pageHero||document.querySelector('.fibre-stage'), canvas=document.querySelector('#fibres');
  if(!track||!canvas)return;
  const blocks=[...document.querySelectorAll('[data-story]')], meter=document.querySelector('.story-meter i');
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  // Mobile, battery-constrained and software-rendered devices skip expensive GPU compilation.
  const lightweight=matchMedia('(max-width: 900px), (pointer: coarse)').matches ||
    (navigator.hardwareConcurrency||8)<=4 || (navigator.deviceMemory||8)<=4 ||
    navigator.connection?.saveData===true;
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
  function resolve(items,amount,clock){
    for(const item of items){
      const n=Math.floor(item.value.length*clamp(amount));
      const text=[...item.value].map((ch,i)=>i<n||/\s|[.·]/.test(ch)?ch:glyphs[(Math.floor(clock*15)+i*17)%glyphs.length]).join('');
      if(item.node.textContent!==text)item.node.textContent=text;
    }
  }
  function copy(t,intro){
    const mobile=innerWidth<=850,instant=preference.matches||lightweight;
    resolve(scrambles[0],instant?1:(intro-.13)/.78,intro);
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
  const vert=`#version 300 es
  precision highp float;
  uniform vec2 uSize;
  uniform float uAspect,uTime,uStory,uIntro,uDpr;
  uniform int uMode;
  uniform bool uDots;
  uniform float uOpacity;
  out float vSide,vT,vLight,vSeed,vAlpha;
  const float PI=3.14159265359;
  float hash(float n){return fract(sin(n*127.1+311.7)*43758.5453123);}
  float sm(float a,float b,float x){return smoothstep(a,b,x);}
  vec2 rot(vec2 p,float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c)*p;}
  vec3 seed(float n){return vec3(hash(n+1.),hash(n+53.),hash(n+173.));}
  vec3 fan(float t,vec3 r,float id,bool brush){
    bool narrow=uAspect<1.06;
    float ar=uAspect;
    float p=uStory;
    float side=(r.x-.5)*2.;
    float band=(floor(r.x*7.)/6.-.5)*2.;
    side=mix(side,band+(r.y-.5)*.14,step(r.z,.56)*.77);
    float az=(r.y-.5)*1.3,phase=r.z*6.283;
    float wave=sin(t*(5.+r.y*6.)+phase-uTime*(.7+r.z*.6))*.085*sm(.06,.55,t);
    float push=sm(3.2,4.5,p);
    float originX=ar*(brush?mix(.20,1.12,sm(7.,9.2,p)):1.03);
    float originY=brush?mix(.03,.61,sm(7.,9.2,p)):mix(narrow?.45:-.06,-.46,push);
    if(narrow)originY+=.16;
    float len=(brush?mix(1.32,2.05,sm(7.,9.2,p)):1.62)*ar*(narrow?1.42:1.);
    float spread=brush?mix(.55,1.45,sm(7.,9.2,p)):mix(1.21,1.52,push);
    float bend=(1.-exp(-t*4.6));
    float x=originX-len*t*(.87+.20*r.z);
    float y=originY+side*spread*t*bend+wave*(1.+push*.45);
    if(brush)y-=.38*t*t*(1.-sm(7.,9.2,p));
    else y+=side*.12*sin(t*PI);
    float z=side*.25+az*t*.45;
    if(brush){float neck=sm(0.,.23,t);y=mix(originY,y,neck);z*=neck;}
    return vec3(x,y,z);
  }
  vec3 beam(float t,vec3 r){
    float p=uStory;float a=r.x*6.2831853;float radial=.45+.55*r.y;
    float x=mix(.69*uAspect,-.87*uAspect,t);
    float radius=mix(.075,.46,sin(t*PI)*sm(9.,11.,p));
    radius*=mix(1.,.37,sm(11.,12.4,p));
    vec3 q=vec3(x,radius*cos(a)*radial+.08*sin(t*5.5+r.z*3.-uTime*.75),radius*sin(a)*radial);
    q.xy=rot(q.xy,-.27*sm(10.5,12.,p));return q;
  }
  vec3 glass(float t,vec3 r){
    float a=floor(r.x*72.)/72.*6.2831853+r.y*.06;
    float angle=a+mix(.6,2.76,sm(12.6,14.5,uStory));
    float rr=mix(.64,.94,sm(12.5,14.5,uStory))*(.84+r.z*.18);
    rr*=mix(1.,.045,sm(15.7,16.35,uStory));
    vec3 q=mix(vec3(rr*cos(a),-.75,rr*sin(a)),vec3(rr*cos(angle),.75,rr*sin(angle)),t);
    q.xy=rot(q.xy,mix(-1.12,0.,sm(12.2,14.3,uStory)));
    if(uAspect<1.06)q*=.72; q.y+=.19;
    q.x+=.018*sin(t*10.+r.y*6.-uTime*.7);
    return q;
  }
  vec3 tube(float t,vec3 r){
    float a=t*6.2831853,ph=r.x*6.2831853;
    float x=(t-.5)*2.65+sin(a*1.15)*.52;
    float y=.41*sin(a*1.8-.65)+.12*cos(a*3.);
    float radius=.045+sm(16.1,18.0,uStory)*.027;
    vec2 off=radius*vec2(cos(ph),sin(ph));
    float scale=mix(.82,2.85,sm(16.1,18.5,uStory));
    vec3 q=vec3((x+off.x)*scale,(y+off.y)*scale-.08,-.18+sin(a)*.22);
    q.xy=rot(q.xy,.20*sm(16.7,18.3,uStory));return q;
  }
  vec3 iris(float t,vec3 r){
    float a=r.x*6.2831853,expand=sm(18.55,20.2,uStory);
    float rad=mix(.03,.32,expand)+t*mix(.025,.76,expand)*(.86+.3*r.y);
    if(uAspect<1.06)rad*=.75;
    float phi=a+.09*sin(t*3.+uTime*.6)+t*.21;
    return vec3(rad*cos(phi),rad*sin(phi)*.72+.31,rad*.25);
  }
  vec3 curve(float t,vec3 r,float id){
    if(uMode==0)return fan(t,r,id,false);
    if(uMode==1)return fan(t,r,id,true);
    if(uMode==2){vec3 q=beam(t,r);return mix(q,glass(t,r),sm(12.,14.,uStory));}
    if(uMode==3)return mix(glass(t,r),tube(t,r),sm(16.02,16.65,uStory));
    return iris(t,r);
  }
  vec2 project(vec3 q){float p=1./(1.+q.z*.28);return vec2(q.x/uAspect,q.y)*p;}
  void main(){
    float id=float(gl_InstanceID),n=id+float(uMode)*1000.;
    vec3 r=seed(n);
    float growth=uMode==0?mix(0.05,1.,sm(.14,2.1,uIntro)):uMode==1?sm(4.6,5.9,uStory):uMode==2?sm(9.,10.4,uStory):1.;
    float t=uDots?1.:float(gl_VertexID/2)/48.;
    float end=1.;
    if(uMode==0){float wall=mix(.47,.55,sm(3.2,7.,uStory));end=clamp((1.03-(wall*2.-1.))/(1.62*(.87+.2*r.z)),.1,1.);end=mix(1.,end,sm(1.4,2.8,uIntro));}
    if(uMode==1){end=mix(1.,clamp(.68+r.y*.14,.2,1.),sm(8.4,9.4,uStory));}
    if(uDots)t=mix(.82,1.,r.y);
    float q=t*growth*end;
    vec2 pos=project(curve(q,r,id));
    vec2 prev=project(curve(max(0.,q-.003),r,id));
    vec2 next=project(curve(min(1.,q+.003),r,id));
    vec2 dif=(next-prev)*uSize;vec2 norm=length(dif)>.0001?normalize(vec2(-dif.y,dif.x)):vec2(0.,1.);
    float side=mod(float(gl_VertexID),2.)*2.-1.;
    float width=(.55+r.z*.9)*uDpr*(uMode==3?1.35:1.10);
    if(uMode==0)width+=sm(3.55,4.5,uStory)*r.y*1.05;
    if(uMode==2)width+=sm(12.6,13.4,uStory)*(1.-sm(13.4,14.1,uStory))*.7;
    if(!uDots)pos+=norm*side*width*2./uSize;
    gl_Position=vec4(pos,0.,1.);
    gl_PointSize=min(13.*uDpr,(2.5+pow(r.y,3.)*9.)*uDpr);
    vSide=side;vT=t;vSeed=r.z;
    vLight=(.35+r.z*.82)*(.77+.23*sin(t*12.+r.y*8.-uTime*(.7+r.x*1.2)));
    if(uMode==3)vLight*=mix(.15,1.5,pow(abs(cos(r.x*6.283)),2.));
    vAlpha=uOpacity*(uMode==0?sm(0.,.65,uIntro):1.);
    if(uMode==0&&id>mix(100.,420.,sm(.25,2.,uIntro)))vAlpha=0.;
    if(uMode==4)vLight*=mix(1.4,.7,t);
  }`;
  const frag=`#version 300 es
  precision highp float;
  in float vSide,vT,vLight,vSeed,vAlpha;
  uniform bool uDots;
  uniform int uMode;
  out vec4 o;
  void main(){
    vec3 deep=pow(vec3(.647,.431,.212),vec3(2.)),gold=pow(vec3(.906,.741,.392),vec3(2.)),hot=pow(vec3(.969,.902,.769),vec3(2.));
    float x=uDots?length(gl_PointCoord*2.-1.):abs(vSide);
    float shape=exp(-x*x*2.4)*.62+exp(-x*x*14.)*.6;
    if(uDots)shape*=(1.-smoothstep(.65,1.,x));
    float fade=uDots?1.:smoothstep(0.,.11,vT)*(1.-smoothstep(.94,1.,vT));
    vec3 col=mix(deep,gold,.42+.58*sin(vT*2.5));col=mix(col,hot,.15+vSeed*.35);
    if(uDots)col=hot;
    float strength=(uDots?.11:.048)*vLight*vAlpha*shape*fade;
    o=vec4(col*strength,1.);
  }`;
  const fullVert=`#version 300 es
  precision highp float;
  out vec2 uv;
  void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
  const blurFrag=`#version 300 es
  precision highp float;
  in vec2 uv;uniform sampler2D src;uniform vec2 stepUV;out vec4 o;
  void main(){vec3 c=texture(src,uv).rgb*.227027;
    c+=(texture(src,uv+stepUV*1.).rgb+texture(src,uv-stepUV*1.).rgb)*.1945946;
    c+=(texture(src,uv+stepUV*2.).rgb+texture(src,uv-stepUV*2.).rgb)*.1216216;
    c+=(texture(src,uv+stepUV*3.).rgb+texture(src,uv-stepUV*3.).rgb)*.054054;
    c+=(texture(src,uv+stepUV*4.).rgb+texture(src,uv-stepUV*4.).rgb)*.016216;
    o=vec4(c,1.);}
  `;
  const compFrag=`#version 300 es
  precision highp float;
  in vec2 uv;uniform sampler2D sharpTex,blur4,blur8;out vec4 o;
  void main(){vec3 c=texture(sharpTex,uv).rgb+texture(blur4,uv).rgb*.62+texture(blur8,uv).rgb*.74;
  vec3 mapped=1.-exp(-c*1.8);vec3 bg=vec3(14.,9.,4.)/255.;o=vec4(sqrt(mapped+bg*bg),1.);}
  `;
  // The same scroll story on devices without a GPU context.
  function makeCanvasFallback() {
    let surface=canvas;let ctx=surface.getContext('2d',{alpha:false});
    // A WebGL context cannot be converted to 2D; replace only on a GPU fallback.
    if(!ctx){surface=document.createElement('canvas');surface.id='fibres';surface.setAttribute('aria-hidden','true');
      document.querySelector('#fibres')?.replaceWith(surface);ctx=surface.getContext('2d',{alpha:false});}
    if(!ctx)return null;
    let w=0,h=0,dpr=1;
    const rand=n=>{const k=Math.sin(n*127.1+311.7)*43758.5453123;return k-Math.floor(k)};
    const seeds=Array.from({length:5},(_,m)=>Array.from({length:lightweight?128:240},(_,i)=>[rand(i+m*1000+1),rand(i+m*1000+53),rand(i+m*1000+173)]));
    function coords(mode,q,r,p,time,ar){
      const [a,b,c]=r,narrow=ar<1.06,step=smooth;
      if(mode<2){
        const brush=mode===1,side=mix((a-.5)*2,(Math.floor(a*7)/6-.5)*2+(b-.5)*.14,c<.56?.77:0);
        const push=step(3.2,4.5,p),ox=ar*(brush?mix(.20,1.12,step(7,9.2,p)):1.03);
        const oy=(brush?mix(.03,.61,step(7,9.2,p)):mix(narrow?.45:-.06,-.46,push))+(narrow?.16:0);
        const len=(brush?mix(1.32,2.05,step(7,9.2,p)):1.62)*ar*(narrow?1.42:1);
        const spread=brush?mix(.55,1.45,step(7,9.2,p)):mix(1.21,1.52,push);
        let y=oy+side*spread*q*(1-Math.exp(-q*4.6))+Math.sin(q*(5+b*6)+c*6.283-time*(.7+c*.6))*.085*step(.06,.55,q)*(1+push*.45);
        if(brush){y-=.38*q*q*(1-step(7,9.2,p));y=mix(oy,y,step(0,.23,q))}else y+=side*.12*Math.sin(q*Math.PI);
        return [ox-len*q*(.87+.2*c),y];
      }
      const glass=()=>{
        const theta=Math.floor(a*72)/72*Math.PI*2+b*.06, angle=theta+mix(.6,2.76,step(12.6,14.5,p));
        const rr=mix(.64,.94,step(12.5,14.5,p))*(.84+c*.18)*mix(1,.045,step(15.7,16.35,p));
        const x=mix(rr*Math.cos(theta),rr*Math.cos(angle),q),y=mix(-.75,.75,q);
        const rot=mix(-1.12,0,step(12.2,14.3,p)),scale=narrow?.72:1;
        return [(x*Math.cos(rot)-y*Math.sin(rot))*scale,(x*Math.sin(rot)+y*Math.cos(rot))*scale+.19];
      };
      if(mode===2){
        const radius=mix(.075,.46,Math.sin(q*Math.PI)*step(9,11,p))*mix(1,.37,step(11,12.4,p));
        const x=mix(.69*ar,-.87*ar,q),y=radius*Math.cos(a*6.283)*(.45+.55*b)+.08*Math.sin(q*5.5+c*3-time*.75);
        const rot=-.27*step(10.5,12,p),g=glass(),z=step(12,14,p);
        return [mix(x*Math.cos(rot)-y*Math.sin(rot),g[0],z),mix(x*Math.sin(rot)+y*Math.cos(rot),g[1],z)];
      }
      if(mode===3){
        const ph=a*6.283,theta=q*6.283,rad=.045+step(16.1,18,p)*.027,scale=mix(.82,2.85,step(16.1,18.5,p));
        const x=((q-.5)*2.65+Math.sin(theta*1.15)*.52+rad*Math.cos(ph))*scale;
        const y=(.41*Math.sin(theta*1.8-.65)+.12*Math.cos(theta*3)+rad*Math.sin(ph))*scale-.08;
        const g=glass(),z=step(16.02,16.65,p);return[mix(g[0],x,z),mix(g[1],y,z)];
      }
      const expand=step(18.55,20.2,p),radius=(mix(.03,.32,expand)+q*mix(.025,.76,expand)*(.86+.3*b))*(narrow?.75:1);
      const phi=a*6.283+.09*Math.sin(q*3+time*.6)+q*.21;return[radius*Math.cos(phi),radius*Math.sin(phi)*.72+.31]
    }
    return (p,time,intro)=>{
      const nw=surface.clientWidth,nh=surface.clientHeight;
      const nd=Math.min(devicePixelRatio||1,lightweight?.85:1.15,Math.sqrt((lightweight?320000:850000)/Math.max(1,nw*nh)));
      if(nw!==w||nh!==h||nd!==dpr){w=nw;h=nh;dpr=nd;surface.width=Math.max(1,w*dpr);surface.height=Math.max(1,h*dpr)}
      if(!w||!h)return;const ar=w/h;
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#0e0904';ctx.fillRect(0,0,w,h);
      const screen=q=>[w*.5+q[0]*h*.5,h*.5-q[1]*h*.5];
      ctx.globalCompositeOperation='lighter';
      const layers=[[0,1-smooth(7,11.1,p),300,smooth(1.4,2.8,intro)*(1-smooth(7.3,8.6,p))],[1,smooth(4.25,5,p)*(1-smooth(10.1,12.1,p)),360,smooth(8.3,9.2,p)*(1-smooth(10.4,11.4,p))],[2,smooth(8.95,9.65,p)*(1-smooth(15.85,16.3,p)),340,0],[3,smooth(15.85,16.3,p)*(1-smooth(18.2,18.65,p)),420,0],[4,smooth(18.55,18.95,p),560,0]];
      for(const [mode,alpha,count,dots] of layers){
        if(alpha<.003)continue;
        const growth=mode===0?mix(.05,1,smooth(.14,2.1,intro)):mode===1?smooth(4.6,5.9,p):mode===2?smooth(9,10.4,p):1;
        const budget=lightweight?80:160;
        const visibleCount=Math.round(Math.min(budget,count)*(mode===0?mix(.55,1,smooth(.25,2,intro)):1));
        const steps=lightweight?14:22;
        // Batch each brightness band into one path and share one gradient per layer.
        const start=screen(coords(mode,0,[.5,.5,.5],p,time,ar));
        const tip=screen(coords(mode,growth,[.5,.5,.5],p,time,ar));
        const grad=ctx.createLinearGradient(start[0],start[1],tip[0]+.001,tip[1]+.001);
        grad.addColorStop(0,'rgba(247,230,196,.18)');
        grad.addColorStop(.25,'rgba(231,189,100,.65)');
        grad.addColorStop(.74,'rgba(247,215,157,.95)');
        grad.addColorStop(1,'rgba(165,110,54,.20)');
        ctx.strokeStyle=grad;
        for(let band=0;band<3;band++){
          ctx.beginPath();ctx.lineWidth=.75+band*.22;ctx.globalAlpha=alpha*(.42+band*.19);
          for(let i=band;i<visibleCount;i+=3){
            const r=seeds[mode][i], [a,b,c]=r;
            let end=1;
            if(mode===0){const wall=mix(.47,.55,smooth(3.2,7,p));end=mix(1,clamp((1.03-(wall*2-1))/(1.62*(.87+.2*c)),.1,1),smooth(1.4,2.8,intro))}
            if(mode===1)end=mix(1,.68+b*.14,smooth(8.4,9.4,p));
            ctx.moveTo(...screen(coords(mode,0,r,p,time,ar)));
            for(let j=1;j<=steps;j++)ctx.lineTo(...screen(coords(mode,j/steps*growth*end,r,p,time,ar)));
          }
          ctx.stroke();
        }
        ctx.globalAlpha=1;
        if(mode<2){const pt=screen(coords(mode,0,[.5,.5,.5],p,time,ar)),rad=h*.16,g=ctx.createRadialGradient(pt[0],pt[1],0,pt[0],pt[1],rad);g.addColorStop(0,'rgba(247,230,196,'+alpha*.55+')');g.addColorStop(.15,'rgba(231,189,100,'+alpha*.13+')');g.addColorStop(1,'rgba(231,189,100,0)');ctx.fillStyle=g;ctx.fillRect(pt[0]-rad,pt[1]-rad,rad*2,rad*2)}
      }
      ctx.globalCompositeOperation='source-over';
    }
  }
  let gl=null,draw=null,resizeGL=null;
  try {
    if(lightweight||preference.matches)throw Error('Lightweight rendering selected');
    gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,premultipliedAlpha:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:true});
    if(!gl)throw Error('WebGL2 unavailable');
    const make=(vs,fs)=>{
      function shader(type,source){const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
      const pr=gl.createProgram(),v=shader(gl.VERTEX_SHADER,vs),f=shader(gl.FRAGMENT_SHADER,fs);gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.deleteShader(v);gl.deleteShader(f);return pr
    };
    const fibre=make(vert,frag),blur=make(fullVert,blurFrag),comp=make(fullVert,compFrag);
    const loc=(p,n)=>gl.getUniformLocation(p,n);
    const uniforms=Object.fromEntries(['uSize','uAspect','uTime','uStory','uIntro','uDpr','uMode','uDots','uOpacity'].map(n=>[n,loc(fibre,n)]));
    const blSrc=loc(blur,'src'),blStep=loc(blur,'stepUV'), compLoc=['sharpTex','blur4','blur8'].map(n=>loc(comp,n));
    const vao=gl.createVertexArray();gl.bindVertexArray(vao);
    const floating=!!gl.getExtension('EXT_color_buffer_float')&&!!gl.getExtension('EXT_float_blend');
    let targets=[],w=0,h=0,dpr=1;
    function target(tw,th){const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,floating?gl.RGBA16F:gl.RGBA8,tw,th,0,gl.RGBA,floating?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Render target unavailable');return {tex,fb,w:tw,h:th}}
    resizeGL=()=>{dpr=Math.min(devicePixelRatio||1,1.15,1600/Math.max(1,canvas.clientWidth),Math.sqrt(1050000/Math.max(1,canvas.clientWidth*canvas.clientHeight)));const nw=Math.max(1,Math.round(canvas.clientWidth*dpr)),nh=Math.max(1,Math.round(canvas.clientHeight*dpr));if(nw===w&&nh===h)return;w=canvas.width=nw;h=canvas.height=nh;targets.forEach(o=>{gl.deleteTexture(o.tex);gl.deleteFramebuffer(o.fb)});targets=[target(w,h),target(Math.max(1,w>>2),Math.max(1,h>>2)),target(Math.max(1,w>>2),Math.max(1,h>>2)),target(Math.max(1,w>>3),Math.max(1,h>>3)),target(Math.max(1,w>>3),Math.max(1,h>>3))];gl.bindFramebuffer(gl.FRAMEBUFFER,null)};
    function use(t){gl.bindFramebuffer(gl.FRAMEBUFFER,t?.fb||null);gl.viewport(0,0,t?.w||w,t?.h||h)}
    function bind(t,i){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t.tex)}
    function pass(src,dst,x,y){use(dst);gl.useProgram(blur);bind(src,0);gl.uniform1i(blSrc,0);gl.uniform2f(blStep,x,y);gl.drawArrays(gl.TRIANGLES,0,3)}
    draw=(t,time,intro)=>{
      resizeGL();use(targets[0]);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(fibre);
      gl.uniform2f(uniforms.uSize,w,h);gl.uniform1f(uniforms.uAspect,w/h);gl.uniform1f(uniforms.uStory,t);gl.uniform1f(uniforms.uTime,time);gl.uniform1f(uniforms.uIntro,intro);gl.uniform1f(uniforms.uDpr,dpr);
      const modes=[
        [0,(1-smooth(7,11.1,t)),420,smooth(1.4,2.8,intro)*(1-smooth(7.3,8.6,t))],
        [1,smooth(4.25,5.0,t)*(1-smooth(10.1,12.1,t)),460,smooth(8.3,9.2,t)*(1-smooth(10.4,11.4,t))],
        [2,smooth(8.95,9.65,t)*(1-smooth(15.85,16.3,t)),420,0],
        [3,smooth(15.85,16.3,t)*(1-smooth(18.2,18.65,t)),560,0],
        [4,smooth(18.55,18.95,t)*(1-.12*smooth(21.4,22.6,t)),720,0]
      ];
      for(const [mode,alpha,count,dot] of modes){if(alpha<.003)continue;gl.uniform1i(uniforms.uMode,mode);gl.uniform1f(uniforms.uOpacity,alpha);gl.uniform1i(uniforms.uDots,0);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,98,Math.ceil(count*.72));if(dot>.003){gl.uniform1i(uniforms.uDots,1);gl.uniform1f(uniforms.uOpacity,alpha*dot);gl.drawArraysInstanced(gl.POINTS,0,1,Math.ceil(count*.72))}}
      gl.disable(gl.BLEND);
      pass(targets[0],targets[1],1/targets[1].w,0);pass(targets[1],targets[2],0,1/targets[2].h);
      pass(targets[2],targets[3],1/targets[3].w,0);pass(targets[3],targets[4],0,1/targets[4].h);
      use(null);gl.useProgram(comp);[targets[0],targets[2],targets[4]].forEach((a,i)=>{bind(a,i);gl.uniform1i(compLoc[i],i)});gl.drawArrays(gl.TRIANGLES,0,3);
    };
    resizeGL();stage.dataset.renderer='webgl2';
  } catch(error) {if(!lightweight&&!preference.matches)console.warn('Metrova fibres: '+error.message);draw=makeCanvasFallback();stage.dataset.renderer=draw?'canvas2d':'fallback';}
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();draw=makeCanvasFallback();stage.dataset.renderer=draw?'canvas2d':'fallback';schedule()});
  // Draw only while the story is changing. Keep the last frame at rest instead of
  // feeding the GPU / CPU forever. Frame pacing bounds work on slow phones.
  let began=performance.now(),last=began,sSm=0,frame=0,visible=false,painted=0,force=true;
  const minInterval=lightweight?1000/15:1000/30;
  function tick(now){
    frame=0;
    if(!visible||document.hidden)return;
    if(!force&&now-painted<minInterval){schedule();return}
    const r=track.getBoundingClientRect(),len=Math.max(1,compact?r.height:r.height-stage.clientHeight),target=clamp(-r.top/len)*18;
    const dt=Math.min(100,Math.max(16,now-last));last=now;
    sSm=preference.matches?target:mix(sSm,target,1-Math.exp(-dt/(lightweight?85:150)));
    if(Math.abs(sSm-target)<.035)sSm=target;
    const t=compact?mix(3.2,5.7,sSm/18):storyTime(sSm);
    // Fast mobile first paint: fully resolved copy and fully formed golden artwork.
    const intro=(lightweight||preference.matches)?3:Math.min(3,(now-began)/1000);
    if(!compact){copy(t,intro);meter.style.transform='scaleX('+(sSm/18)+')'}
    if(draw){try{draw(t,preference.matches?0:(now-began)/1000,intro)}catch(e){draw=makeCanvasFallback();stage.dataset.renderer=draw?'canvas2d':'fallback';force=true}}
    painted=now;force=false;
    if(visible&&!preference.matches&&(Math.abs(sSm-target)>.035||intro<3))schedule();
  }
  function schedule(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(tick)}
  function invalidate(){force=true;schedule()}
  function visibility(on){visible=on;last=performance.now();if(on)invalidate();else{cancelAnimationFrame(frame);frame=0}}
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>visibility(e.isIntersecting),{threshold:0}).observe(track);
  else visibility(true);
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',invalidate,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else invalidate()});
  preference.addEventListener?.('change',invalidate);
})();
