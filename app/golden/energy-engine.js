/* Metrova Energy Fibres — integrated arc length, continuous waves, shared 3D scene.
   The 20 arc samples are integrated once per strand, then interpolated into
   96-segment GPU ribbons. This avoids repeating the integration at every vertex. */
(() => {
'use strict';
const PI=Math.PI,TAU=PI*2,STEPS=20,SAMPLES=21,COLS=23,MAX=720,HH=6*Math.tan(PI/12);
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const sm=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const hash=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453123;return x-Math.floor(x)};
/* Monotone cubic Hermite track, Fritsch–Carlson limited tangents, flat endpoints. */
function track(points){
 const n=points.length,h=[],d=[],m=new Array(n).fill(0);
 for(let i=0;i<n-1;i++){h[i]=points[i+1][0]-points[i][0];d[i]=(points[i+1][1]-points[i][1])/h[i]}
 for(let i=1;i<n-1;i++){if(d[i-1]*d[i]>0)m[i]=(h[i-1]+h[i])/((h[i-1]+2*h[i])/3/d[i-1]+(2*h[i-1]+h[i])/3/d[i])}
 for(let i=0;i<n-1;i++){if(!d[i]){m[i]=m[i+1]=0;continue}const a=m[i]/d[i],b=m[i+1]/d[i],q=a*a+b*b;if(q>9){let f=3/Math.sqrt(q);m[i]=f*a*d[i];m[i+1]=f*b*d[i]}}
 return x=>{if(x<=points[0][0])return points[0][1];if(x>=points[n-1][0])return points[n-1][1];let i=0;while(x>points[i+1][0])i++;const t=(x-points[i][0])/h[i],t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*points[i][1]+(t3-2*t2+t)*h[i]*m[i]+(-2*t3+3*t2)*points[i+1][1]+(t3-t2)*h[i]*m[i+1]}
}
const tr={
 intro:track([[0.2,0],[.4,.26],[.6,.43],[1,.72],[1.5,.9],[2.1,1]]),
 dolly:track([[3.2,0],[3.6,.5],[4,2.4],[4.4,3.2],[5.4,3.5],[7.2,1.25],[9.2,0]]),
 yaw:track([[3.2,0],[4.6,.18],[7,.18],[9.2,0]]),
 wall:track([[3.2,.47],[3.6,.48],[4.6,.53],[7,.55],[8.5,.55],[11.6,.87]]),
 brushGrowth:track([[4.6,0],[4.7,.2],[4.85,.38],[5,.52],[5.2,.68],[5.5,.86],[5.9,1]]),
 brushDroop:track([[4.6,2.2],[7,2],[7.6,.9],[8.2,.2],[9.2,.1]]),
 brushSpread:track([[4.6,1],[7,1.1],[8.2,1.8],[9.2,2.2]]),
 wall2:track([[8.5,.38],[9.05,.45],[9.1,.49],[9.25,.52],[9.8,.58],[10.5,.62],[11.5,.7]]),
 beamGrow:track([[9,0],[9.3,.2],[9.6,.45],[10,.8],[10.4,1]]),
 beamAnchor:track([[9,.52],[9.6,.58],[10,.62],[10.5,.66],[12,.5]]),
 beamRadius:track([[9,.04],[11,.4],[12,.09],[12.6,.62],[13.4,.62]]),
 roll:track([[9,0],[12,-.35],[12.4,-.52],[12.8,-.7],[13.1,-1.15],[13.4,-1.8],[13.7,-2.62],[14,-3.1],[14.5,-PI]]),
 glassRadius:track([[12.5,1],[14.5,1.35],[15.7,1.35],[16.4,.03]]),
 twist:track([[12.6,.6],[14.5,2.75]]),
 tubeScale:track([[16,.7],[16.4,.82],[16.8,.98],[17.2,1.08],[17.6,1.22],[18,1.5],[18.4,1.9]]),
 tubeZ:track([[16,0],[16.4,.6],[16.8,.9],[17.2,1.4],[18,3],[18.4,4.4]]),
 irisInner:track([[18.6,.03],[18.8,.04],[19.2,.09],[19.6,.16],[20.2,.32]]),
 irisOuter:track([[18.6,.05],[18.8,.09],[19.2,.19],[19.6,.45],[20.2,.95]])
};
const tubePath=[[-1.52,-.58,.05],[-1.23,-.35,.04],[-.94,.08,.03],[-.67,.52,0],[-.32,.76,-.1],[.03,.65,-.18],[.23,.34,-.22],[.22,.03,-.19],[.02,-.17,-.1],[-.16,-.12,.04],[-.18,.12,.13],[.12,.24,.2],[.45,.05,.16],[.78,-.38,.08],[1.18,-.48,0],[1.65,-.16,-.05]];
function cat(a,b,c,d,t){return .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t)}
function spline(q){
 const x=clamp(q)*(tubePath.length-1),i=Math.min(tubePath.length-2,Math.floor(x)),t=x-i;
 const a=tubePath[Math.max(0,i-1)],b=tubePath[i],c=tubePath[i+1],d=tubePath[Math.min(tubePath.length-1,i+2)];
 return [cat(a[0],b[0],c[0],d[0],t),cat(a[1],b[1],c[1],d[1],t),cat(a[2],b[2],c[2],d[2],t)]
}
const seeds=Array.from({length:5},(_,m)=>Array.from({length:MAX},(_,i)=>Array.from({length:8},(_,k)=>hash(i+1+m*1000+k*79))));
const sceneData=()=>Array.from({length:5},()=>new Float32Array(COLS*MAX*4));
function scene(t,time,intro,ar,data){
 const narrow=ar<1,portrait=narrow?.74:1;
 const dolly=tr.dolly(t),yaw=tr.yaw(t),fanZoom=6/(6-dolly),cy=Math.cos(yaw),sy=Math.sin(yaw);
 const blend=sm(7,9.2,t),wall=tr.wall(t),wall2=tr.wall2(t);
 const fanOriginX=ar*mix(1.03,1.65,sm(9.2,11.6,t))/fanZoom;
 const fanOriginY=mix(narrow?.28:-.1,narrow?-.14:-.60,sm(3.2,4.6,t))/fanZoom;
 const brushOriginX=ar*mix(.18,1.16,blend),brushOriginY=mix(.025,narrow?.55:.64,blend);
 const beamRad=tr.beamRadius(t)*portrait,beamAnchor=tr.beamAnchor(t),roll=tr.roll(t),rc=Math.cos(roll),rs=Math.sin(roll);
 const glassR=tr.glassRadius(t)*(narrow?Math.min(.77*portrait,ar*.58):.77),twist=tr.twist(t);
 const glassShift=narrow?.35:.17,glassRy=.76*portrait;
 const glassMix=sm(12,14.5,t),tubeMix=sm(16.02,16.65,t);
 const tubeScale=tr.tubeScale(t),tubeZ=tr.tubeZ(t),tilt=.9*sm(16.7,18.4,t),tc=Math.cos(tilt),ts=Math.sin(tilt);
 const irisFit=narrow?Math.min(portrait,ar*.90):1;
 const irisIn=tr.irisInner(t)*irisFit,irisOut=tr.irisOuter(t)*irisFit;
 const irisTilt=mix(.8,.5,sm(18.55,20.2,t));
 const path=Array.from({length:SAMPLES},(_,j)=>spline(j/STEPS));
 const raw=new Float32Array(SAMPLES*4);
 const modes=[
 {mode:0,count:Math.round(300*mix(1,.3,sm(7,8.4,t))),alpha:(1-sm(10,11.6,t))*mix(1,.75,sm(7,8.4,t)),dots:sm(1.4,2.8,intro)*(1-sm(7.2,8.2,t)),grow:tr.intro(intro),focus:6-dolly*.9,dof:.14},
 {mode:1,count:460,alpha:sm(4.3,4.75,t)*(1-sm(10.1,12.1,t)),dots:sm(8.55,9,t)*(1-sm(10.4,11.2,t)),grow:tr.brushGrowth(t),focus:mix(8.8,6,sm(7,8.2,t)),dof:.16},
 {mode:2,count:250,alpha:sm(8.95,9.3,t)*(1-sm(15.85,16.4,t)),dots:0,grow:tr.beamGrow(t),focus:6+9*sm(12.8,13.4,t)*(1-sm(13.5,14.1,t)),dof:.14},
 {mode:3,count:560,alpha:sm(15.85,16.3,t)*(1-sm(18.2,18.6,t)),dots:0,grow:1,focus:6-tubeZ*.9,dof:.11},
 {mode:4,count:720,alpha:sm(18.55,18.95,t)*(1-.12*sm(21.4,22.6,t)),dots:0,grow:1,focus:6,dof:.1}
 ];
 function projected(j,x,y,z,mode){
   let distance=6+z*HH;
   if(mode===0){const rotated=x*cy+z*sy;distance=6-dolly+(z*cy-x*sy)*HH;x=rotated}
   if(mode===3)distance-=tubeZ;
   const perspective=6/Math.max(.72,distance),idx=j*4;
   raw[idx]=x*perspective/ar;raw[idx+1]=y*perspective;raw[idx+2]=distance;raw[idx+3]=1;
 }
 function at(out,k,q){
   const u=clamp(q)*STEPS,j=Math.min(STEPS-1,Math.floor(u)),f=u-j,a=j*4,b=a+4;
   for(let n=0;n<4;n++)out[k+n]=mix(raw[a+n],raw[b+n],f)
 }
 function crossing(x){for(let j=0;j<STEPS;j++){let a=raw[j*4],b=raw[(j+1)*4];if(a>=x&&b<=x)return (j+clamp((a-x)/Math.max(.000001,a-b)))/STEPS}return 1}
 for(const L of modes){
  if(L.alpha<.001||L.grow<.001){L.count=0;continue}
  const mode=L.mode,out=data[mode];
  if(mode===0)L.count=Math.max(1,Math.round(L.count*mix(.3,1,sm(.3,2,intro))));
  for(let i=0;i<L.count;i++){
   const r=seeds[mode][i],[a,b,c,d,e,f,g,k]=r;
   if(mode<2){
     const brush=mode===1,side=mix((a-.5)*2,(Math.floor(a*7)/6-.5)*2+(b-.5)*.13,c<.55?.82:0);
     const spread=brush?tr.brushSpread(t):2.05*mix(1,.38,sm(7,8.4,t));
     const len=(brush?mix(1.3,2.05,blend):2.1)*ar*(narrow?1.5:1)*(0.86+.25*d)/(brush?1:Math.sqrt(fanZoom));
     const bend0=.17+.22*c,amp=mix(.06,.2,e)*(brush?.72:1)*mix(1,1.35,sm(3.2,4.6,t))*mix(1,.45,sm(7,8.4,t))*(narrow?.85:1);
     const droop=brush?tr.brushDroop(t):.22+.2*f;
     let x=brush?brushOriginX:fanOriginX,y=brush?brushOriginY:fanOriginY,z=(b-.5)*.16;
     projected(0,x,y,z,mode);
     for(let j=1;j<=STEPS;j++){
       const q=(j-.5)/STEPS,early=mix(1-Math.exp(-q/bend0),1-Math.exp(-Math.pow(q/bend0,2)),g);
       const wave=Math.sin(q*len*(1.6+2*e)+f*TAU-time*(.9+1.25*d)*1.4)*amp*sm(0,.35,q);
       const curl=(.12+.22*k)*side*q*q;
       let angle=side*spread*.66*(narrow?1.07:1)*early+wave+curl-droop*q*q*.65;
       angle=clamp(angle,-1.57,1.48);const step=len/STEPS;
       x-=Math.cos(angle)*step;y+=Math.sin(angle)*step;
       z+=(b-.5)*1.4*step*.42;
       if(brush&&j===1)y=mix(brushOriginY,y,.25);
       projected(j,x,y,z,mode);
     }
   }else{
    const phi=a*TAU,theta=Math.floor(a*72)/72*TAU+(b-.5)*.06,radial=.45+.55*b;
    for(let j=0;j<=STEPS;j++){
     const q=j/STEPS;
     let x,y,z;
     const rr=glassR*(.86+.22*c),ang=theta+twist;
     const gx=mix(rr*Math.cos(theta),rr*Math.cos(ang),q),gy=mix(-glassRy,glassRy,q),gz=mix(rr*Math.sin(theta),rr*Math.sin(ang),q);
     const ga=mix(-1.12,0,sm(12.2,14.3,t)),gc=Math.cos(ga),gs=Math.sin(ga);
     const glassX=gx*gc-gy*gs+.024*Math.sin(q*10+f*TAU-time*1.4),glassY=gx*gs+gy*gc+glassShift,glassZ=gz;
     if(mode===2){
       const ax=(beamAnchor*2-1)*ar, bx=mix(ax,-ar*.98,q),rad=beamRad*(.22+.78*Math.sin(q*PI))*radial;
       const by=rad*Math.cos(phi)+.067*Math.sin(q*7+f*TAU-time*1.5)+(narrow?.29:0),bz=rad*Math.sin(phi);
       x=mix(bx*rc-by*rs,glassX,glassMix);y=mix(bx*rs+by*rc,glassY,glassMix);z=mix(bz,glassZ,glassMix);
     }else if(mode===3){
       const pt=path[j],rad=.045+.005*sm(16,18,t),drift=.7*sm(16,18.4,t),wave=.032*Math.sin(q*13-time*1.6+f);
       const tx=(pt[0]+rad*Math.cos(phi))*tubeScale*portrait-drift,ty=(pt[1]+rad*Math.sin(phi)+wave)*tubeScale*portrait,tz=pt[2]*tubeScale;
       x=mix(glassX,tx,tubeMix);y=mix(glassY,ty*tc-tz*ts+(narrow?.2:-.08),tubeMix);z=mix(glassZ,ty*ts+tz*tc,tubeMix);
     }else{
       const r0=mix(irisIn,irisOut,q)*(.86+.24*b)*(1+.025*Math.sin(time*1.2+q*5));
       const phase=phi+.14*Math.sin(q*4-time*1.2+e*TAU)+.18*q;
       x=r0*Math.cos(phase);y=r0*Math.sin(phase)*Math.cos(irisTilt)+(narrow?.42:.24);z=r0*Math.sin(phase)*Math.sin(irisTilt);
     }
     projected(j,x,y,z,mode);
    }
   }
   let end=1;
   if(mode===0)end=mix(1,crossing((wall+(k-.5)*.035)*2-1),sm(1.9,3,intro));
   if(mode===1)end=mix(1,crossing((wall2+(k-.5)*.035)*2-1),sm(8.5,9.05,t));
   end*=L.grow;
   const base=i*COLS*4;
   for(let j=0;j<=STEPS;j++)at(out,base+j*4,j/STEPS*end);
   const dot=base+SAMPLES*4;
   at(out,dot,end*(e<.62?1:.76+.24*g));out[dot]+=Math.sin(time*.7+k*TAU)*.003;
   const meta=dot+4;out[meta]=.55+.9*c;out[meta+1]=(.7+1.2*d)*(.78+.22*Math.sin(time*(1.25+g)+f*TAU));out[meta+2]=f;out[meta+3]=k;
  }
 }
 return modes
}
const vertex=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uCurves;
uniform vec2 uSize;
uniform float uTime,uDpr,uAlpha,uFocus,uDof,uStory;
uniform int uMode,uType;
out float vSide,vT,vLight,vOpacity,vDepth;
vec4 fetch(int n){return texelFetch(uCurves,ivec2(n,gl_InstanceID),0);}
vec4 curve(float t){
 float x=clamp(t,0.,1.)*20.;int i=min(19,int(floor(x)));float f=x-float(i);
 vec4 a=fetch(max(0,i-1)),b=fetch(i),c=fetch(i+1),d=fetch(min(20,i+2));
 return .5*((2.*b)+(-a+c)*f+(2.*a-5.*b+4.*c-d)*f*f+(-a+3.*b-3.*c+d)*f*f*f);
}
void main(){
 vec4 meta=fetch(22);float t=float(gl_VertexID/2)/96.;
 vec4 p=curve(t);if(uType>0){p=fetch(21);t=1.;}
 float depth=max(.7,p.z),blur=abs(depth-uFocus)*uDof;
 float width=meta.x*uDpr*6./depth*(uMode==3?1.35:1.);
 if(uMode==2)width*=mix(1.,2.6,smoothstep(12.5,13.5,uStory)*(1.-smoothstep(13.5,14.5,uStory)));
 float sharp=max(.5,width);width+=blur*uDpr*2.4;
 float side=mod(float(gl_VertexID),2.)*2.-1.;
 vec2 pos=p.xy;
 if(uType==0){
  vec2 tangent=(curve(min(1.,t+.006)).xy-curve(max(0.,t-.006)).xy)*uSize;
  vec2 norm=length(tangent)>0.00001?normalize(vec2(-tangent.y,tangent.x)):vec2(0.,1.);
  pos+=norm*side*width*2./uSize;
 }
 float point=(3.+meta.z*meta.z*10.)*6./depth;
 if(uSize.x<uSize.y)point*=.84;
 if(uType==2)point=min(110.,point*7.);
 if(uType==3)point=meta.x;
 gl_Position=vec4(pos,0.,1.);
 gl_PointSize=uType==0?1.:min(uType==1?13.*uDpr:160.*uDpr,point*uDpr);
 vSide=side;vT=t;vLight=meta.y*(.77+.23*sin(t*12.+meta.z*6.283-uTime*(1.4+meta.w*1.6)));
 if(uMode==3)vLight*=mix(.12,1.5,pow(abs(cos(meta.w*6.283)),2.))*.38;
 if(uMode==4)vLight*=mix(2.2,.72,t);
 vOpacity=uAlpha*min(1.,sharp/width);vDepth=blur;
 if(uType==2){vOpacity*=meta.w<.07?.16:0.;}
 if(uType==3){vOpacity=uAlpha;vLight=meta.y;}
}`;
const frag=`#version 300 es
precision highp float;
precision highp int;
in float vSide,vT,vLight,vOpacity,vDepth;
uniform int uType;out vec4 o;
void main(){
 vec3 deep=pow(vec3(.647,.431,.212),vec3(2.)),gold=pow(vec3(.906,.741,.392),vec3(2.)),hot=pow(vec3(.969,.902,.769),vec3(2.));
 float x=uType>0?length(gl_PointCoord*2.-1.):abs(vSide);
 float shape=exp(-x*x*2.4)*.62+exp(-x*x*14.)*.6;
 if(uType>0)shape*=1.-smoothstep(.65,1.,x);
 if(uType>1)shape=exp(-x*x*4.)*(1.-smoothstep(.68,1.,x));
 float fade=uType>0?1.:smoothstep(0.,.11,vT)*(1.-smoothstep(.94,1.,vT));
 vec3 col=mix(deep,gold,.42+.58*sin(vT*2.5));col=mix(col,hot,.25);
 if(uType>0)col=mix(gold,hot,.7);
 float strength=(uType==0?.083:uType==1?.22:.18)*vLight*vOpacity*shape*fade;
 o=vec4(col*strength,1.);
}`;
const fullVert=`#version 300 es
precision highp float;
precision highp int;
out vec2 uv;
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
const blurFrag=`#version 300 es
precision highp float;
precision highp int;
in vec2 uv;uniform sampler2D src;uniform vec2 stepUV;out vec4 o;
void main(){vec3 c=texture(src,uv).rgb*.227027;
 c+=(texture(src,uv+stepUV).rgb+texture(src,uv-stepUV).rgb)*.1945946;
 c+=(texture(src,uv+stepUV*2.).rgb+texture(src,uv-stepUV*2.).rgb)*.1216216;
 c+=(texture(src,uv+stepUV*3.).rgb+texture(src,uv-stepUV*3.).rgb)*.054054;
 c+=(texture(src,uv+stepUV*4.).rgb+texture(src,uv-stepUV*4.).rgb)*.016216;
 o=vec4(c,1.);}`;
const compFrag=`#version 300 es
precision highp float;
precision highp int;
in vec2 uv;uniform sampler2D sharpTex,blur4,blur8;out vec4 o;
void main(){vec3 c=texture(sharpTex,uv).rgb+texture(blur4,uv).rgb*.26+texture(blur8,uv).rgb*.34;
 vec3 bg=vec3(14.,9.,4.)/255.;vec3 mapped=1.-exp(-c*.95);o=vec4(sqrt(mapped+bg*bg),1.);}`;
function bokeh(time,t,intro,out){
 const opacity=sm(.9,1.8,intro)*(1-sm(3.3,4.6,t));
 for(let i=0;i<30;i++){let base=i*COLS*4,at=base+SAMPLES*4,meta=at+4;let a=hash(i+45),b=hash(i+66),c=hash(i+99);
 out[at]=1.1-((a*2.3+time*(.018+.018*b)+.12*(t-3.2))%2.3);
 out[at+1]=(b-.5)*1.88+.065*Math.sin(time*.42+c*TAU);out[at+2]=6;out[at+3]=1;
 out[meta]=10+c*c*150;out[meta+1]=.5+.5*a;out[meta+2]=c;out[meta+3]=0;
 }
 return opacity*.42
}
function getGL(canvas,allowSoftware=false){
 return canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,premultipliedAlpha:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:!allowSoftware})
}
function webgl(canvas,allowSoftware){
 const gl=getGL(canvas,allowSoftware);if(!gl)throw Error('WebGL2 hardware unavailable');
 function program(v,f){const compile=(type,source)=>{let sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh};let pr=gl.createProgram(),vs=compile(gl.VERTEX_SHADER,v),fs=compile(gl.FRAGMENT_SHADER,f);gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.deleteShader(vs);gl.deleteShader(fs);return pr}
 const ribbon=program(vertex,frag),blur=program(fullVert,blurFrag),comp=program(fullVert,compFrag);
 const U=Object.fromEntries(['uCurves','uSize','uTime','uDpr','uAlpha','uFocus','uDof','uStory','uMode','uType'].map(n=>[n,gl.getUniformLocation(ribbon,n)]));
 const blSrc=gl.getUniformLocation(blur,'src'),blStep=gl.getUniformLocation(blur,'stepUV'),comps=['sharpTex','blur4','blur8'].map(n=>gl.getUniformLocation(comp,n));
 gl.bindVertexArray(gl.createVertexArray());
 const geometry=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,geometry);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,COLS,MAX,0,gl.RGBA,gl.FLOAT,null);
 const floating=!!gl.getExtension('EXT_color_buffer_float')&&!!gl.getExtension('EXT_float_blend');
 let targets=[],w=0,h=0,dpr=1;
 function target(tw,th){let tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,floating?gl.RGBA16F:gl.RGBA8,tw,th,0,gl.RGBA,floating?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);let fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer unavailable');return{tex,fb,w:tw,h:th}}
 function resize(){let cw=canvas.clientWidth,ch=canvas.clientHeight;if(!cw||!ch)return false;dpr=Math.min(devicePixelRatio||1,1.6);let nw=Math.max(1,Math.round(cw*dpr)),nh=Math.max(1,Math.round(ch*dpr));if(nw===w&&nh===h)return true;w=canvas.width=nw;h=canvas.height=nh;targets.forEach(o=>{gl.deleteTexture(o.tex);gl.deleteFramebuffer(o.fb)});targets=[target(w,h),target(Math.max(1,w>>2),Math.max(1,h>>2)),target(Math.max(1,w>>2),Math.max(1,h>>2)),target(Math.max(1,w>>3),Math.max(1,h>>3)),target(Math.max(1,w>>3),Math.max(1,h>>3))];return true}
 function use(t){gl.bindFramebuffer(gl.FRAMEBUFFER,t?.fb||null);gl.viewport(0,0,t?.w||w,t?.h||h)}
 function bind(t,i){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t.tex)}
 function pass(src,dst,x,y){use(dst);gl.useProgram(blur);bind(src,0);gl.uniform1i(blSrc,0);gl.uniform2f(blStep,x,y);gl.drawArrays(gl.TRIANGLES,0,3)}
 const data=sceneData(),bk=new Float32Array(COLS*MAX*4);
 function upload(buf,count){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,geometry);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,COLS,count,gl.RGBA,gl.FLOAT,buf.subarray(0,COLS*count*4))}
 function draw(t,time,intro){
  if(!resize())return;
  let layers=scene(t,time,intro,w/h,data);
  use(targets[0]);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(ribbon);
  gl.uniform1i(U.uCurves,0);gl.uniform2f(U.uSize,w,h);gl.uniform1f(U.uTime,time);gl.uniform1f(U.uDpr,dpr);gl.uniform1f(U.uStory,t);
  const b=bokeh(time,t,intro,bk);if(b>.001){upload(bk,30);gl.uniform1i(U.uMode,0);gl.uniform1i(U.uType,3);gl.uniform1f(U.uAlpha,b);gl.uniform1f(U.uFocus,6);gl.uniform1f(U.uDof,0);gl.drawArraysInstanced(gl.POINTS,0,1,30)}
  for(const l of layers){if(!l.count)continue;upload(data[l.mode],l.count);gl.uniform1i(U.uMode,l.mode);gl.uniform1f(U.uFocus,l.focus);gl.uniform1f(U.uDof,l.dof);gl.uniform1f(U.uAlpha,l.alpha);gl.uniform1i(U.uType,0);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,194,l.count);
   if(l.mode===4){let off=SAMPLES*4,meta=off+4;bk[off]=0;bk[off+1]=w<h?.42:.24;bk[off+2]=6;bk[meta]=Math.min(w,h)*.32/dpr;bk[meta+1]=1.25;upload(bk,1);gl.uniform1i(U.uType,3);gl.uniform1f(U.uAlpha,l.alpha*.48);gl.drawArraysInstanced(gl.POINTS,0,1,1)}
   if(l.dots>.001){gl.uniform1f(U.uAlpha,l.alpha*l.dots);gl.uniform1i(U.uType,2);gl.drawArraysInstanced(gl.POINTS,0,1,l.count);gl.uniform1i(U.uType,1);gl.drawArraysInstanced(gl.POINTS,0,1,l.count)}
  }
  gl.disable(gl.BLEND);pass(targets[0],targets[1],1/targets[1].w,0);pass(targets[1],targets[2],0,1/targets[2].h);pass(targets[2],targets[3],1/targets[3].w,0);pass(targets[3],targets[4],0,1/targets[4].h);
  use(null);gl.useProgram(comp);[targets[0],targets[2],targets[4]].forEach((a,i)=>{bind(a,i);gl.uniform1i(comps[i],i)});gl.drawArrays(gl.TRIANGLES,0,3);
 }
 return {draw,type:'webgl2'}
}
function canvas2d(canvas){
 const ctx=canvas.getContext('2d',{alpha:false,desynchronized:true});if(!ctx)throw Error('Canvas unavailable');
 const data=sceneData(),bk=new Float32Array(COLS*MAX*4);
 const sprite=document.createElement('canvas');sprite.width=sprite.height=64;let sc=sprite.getContext('2d');let g=sc.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(247,230,196,1)');g.addColorStop(.18,'rgba(239,194,113,.45)');g.addColorStop(1,'rgba(231,189,100,0)');sc.fillStyle=g;sc.fillRect(0,0,64,64);
 let w=0,h=0,ratio=1;
 function draw(t,time,intro){
  let nw=canvas.clientWidth,nh=canvas.clientHeight,nr=Math.min(devicePixelRatio||1,1.6);
  if(!nw||!nh)return;
  if(nw!==w||nh!==h||nr!==ratio){w=nw;h=nh;ratio=nr;canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
  const layers=scene(t,time,intro,w/h,data),sx=x=>(x+1)*w*.5,sy=y=>(1-y)*h*.5;
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.fillStyle='#0e0904';ctx.fillRect(0,0,w,h);
  ctx.globalCompositeOperation='lighter';
  const bo=bokeh(time,t,intro,bk);if(bo>.001)for(let i=0;i<30;i++){const j=i*COLS*4+SAMPLES*4,m=j+4,r=bk[m]*.5;ctx.globalAlpha=bo*bk[m+1]*.65;ctx.drawImage(sprite,sx(bk[j])-r,sy(bk[j+1])-r,r*2,r*2)}
  for(const l of layers){
   if(!l.count)continue;const buf=data[l.mode];
   // Shared brightness bands: all strands retained; no per-line gradient construction.
   for(let band=0;band<4;band++){
     const mid=Math.floor(l.count/2)*COLS*4,last=mid+STEPS*4;
     let x0=sx(buf[mid]),y0=sy(buf[mid+1]),x1=sx(buf[last]),y1=sy(buf[last+1]);
     const grad=l.mode===4?ctx.createRadialGradient(w*.5,sy(w<h?.42:.24),Math.min(w,h)*.06,w*.5,sy(w<h?.42:.24),Math.min(w,h)*.56):ctx.createLinearGradient(x0,y0,x1+.01,y1+.01);
     if(l.mode===4){grad.addColorStop(0,'rgba(247,230,196,1)');grad.addColorStop(.32,'rgba(247,230,196,.8)');grad.addColorStop(.72,'rgba(231,189,100,.66)');grad.addColorStop(1,'rgba(165,110,54,.05)')}else{grad.addColorStop(0,'rgba(247,230,196,.25)');grad.addColorStop(.2,'rgba(231,189,100,.80)');grad.addColorStop(.73,'rgba(247,230,196,.92)');grad.addColorStop(1,'rgba(165,110,54,.16)')}
     ctx.strokeStyle=grad;ctx.lineWidth=.50+band*.28+(l.mode===2?.45*sm(12.6,13.4,t)*(1-sm(13.5,14.5,t)):0);
     ctx.globalAlpha=l.alpha*(.20+band*.045)*(l.mode===3?.36:1);ctx.beginPath();
     for(let i=0;i<l.count;i++){
      const base=i*COLS*4,m=base+(SAMPLES+1)*4;
      if(Math.min(3,Math.floor(clamp((buf[m+1]-.45)/1.5)*4))!==band)continue;
      ctx.moveTo(sx(buf[base]),sy(buf[base+1]));
      if(l.mode===3){for(let j=1;j<STEPS;j++){let a=base+j*4,b=a+4;ctx.quadraticCurveTo(sx(buf[a]),sy(buf[a+1]),sx((buf[a]+buf[b])*.5),sy((buf[a+1]+buf[b+1])*.5))}ctx.lineTo(sx(buf[base+STEPS*4]),sy(buf[base+STEPS*4+1]));}else for(let j=1;j<=STEPS;j++)ctx.lineTo(sx(buf[base+j*4]),sy(buf[base+j*4+1]));
     }ctx.stroke()
   }
   if(l.mode===4){const r=Math.min(w,h)*.24;ctx.globalAlpha=l.alpha*.40;ctx.drawImage(sprite,w*.5-r,sy(w<h?.42:.24)-r,r*2,r*2)}
   if(l.dots>.001){
    for(let i=0;i<l.count;i++){let j=i*COLS*4+SAMPLES*4,m=j+4,x=sx(buf[j]),y=sy(buf[j+1]),r=Math.min(13,(3+buf[m+2]**2*10)*6/Math.max(.8,buf[j+2]))*.5;
     ctx.globalAlpha=l.alpha*l.dots*(.3+.3*buf[m+1]);ctx.drawImage(sprite,x-r*2,y-r*2,r*4,r*4);
     ctx.fillStyle='#f7e6c4';ctx.beginPath();ctx.arc(x,y,Math.max(.8,r*.35),0,TAU);ctx.fill();
     if(buf[m+3]<.07){ctx.globalAlpha=l.alpha*l.dots*.12;let z=r*7;ctx.drawImage(sprite,x-z,y-z,z*2,z*2)}
    }
   }
  }
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 }
 return {draw,type:'canvas2d'}
}
window.MetrovaEnergy={track,create(canvas,{allowSoftware=false,forceCanvas=false}={}){
 if(!forceCanvas)return webgl(canvas,allowSoftware);
 return canvas2d(canvas)
}};
})();
