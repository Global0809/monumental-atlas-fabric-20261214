const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./london-district-zW_ExfZF.js","./three.module-D2qigmqQ.js","./rolldown-runtime-DK3Fl9T5.js","./liquid-pass-DJIiBboy.js","./water-cFK6D33n.js","./index-CQrRV6v7.js","./index-CGl4rJZF.css","./terrestrial-reflection-zATWVJ_q.js","./bodies-BYGJ-Azd.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,D as i,Dt as a,F as o,G as s,H as c,I as l,L as u,M as d,Mt as f,O as p,Ot as m,P as h,Q as g,R as _,S as v,T as y,Tt as b,U as x,V as S,W as C,X as w,_t as T,at as E,b as D,c as O,ct as k,dt as A,et as j,h as M,i as ee,it as N,j as P,k as F,kt as I,l as te,lt as L,mt as R,nt as z,p as B,pt as ne,s as V,st as H,t as re,tt as U,u as W,ut as ie,v as G,vt as ae,wt as oe,y as se}from"./three.module-D2qigmqQ.js";import{a as ce,c as le,d as ue,f as de,i as fe,l as pe,n as me,o as he,r as ge,s as _e,u as ve}from"./index-CQrRV6v7.js";import{a as ye,c as be,d as K,i as xe,l as q,m as J,n as Se,o as Y,p as X,t as Ce,u as we}from"./water-cFK6D33n.js";import{n as Te,t as Ee}from"./field-DRhtwziT.js";import{i as De}from"./earth-B1317DFb.js";import{t as Oe}from"./forest-figure-98Vf6Ba0.js";function ke(e){let t=e?576:320,n=e?56:32,r=new U(1,1,t,n),i=r.attributes.position,a=r.attributes.uv,o=e=>new I(1.426*Math.cos(e),1.356*Math.sin(e),.195*Math.sin(2*e+.52)+.06*Math.sin(3*e-.1)),s=new I(0,0,1),c=new I,l=new I;for(let e=0;e<=t;e++){let r=Math.PI*2*e/t,u=o(r),d=o(r+25e-5).sub(o(r-25e-5)).normalize();c.crossVectors(d,s).normalize().applyAxisAngle(d,1.03*Math.sin(r*2-.23)+.63*Math.cos(r+.68)),l.crossVectors(c,d).normalize();let f=.123+.062*Math.sin(2*r+.6)+.021*Math.cos(r-.48),p=e=>Math.sign(e)*Math.abs(e)**.72;for(let r=0;r<=n;r++){let o=r*Math.PI*2/n,s=u.clone().addScaledVector(c,f*p(Math.cos(o))).addScaledVector(l,.072*p(Math.sin(o))),d=r*(t+1)+e;i.setXYZ(d,s.x,s.y,s.z),a.setXY(d,e/t,r/n)}}r.computeVertexNormals();let u=r.attributes.normal;function d(e,t){let n=new I().fromBufferAttribute(u,e).add(new I().fromBufferAttribute(u,t)).normalize();u.setXYZ(e,n.x,n.y,n.z),u.setXYZ(t,n.x,n.y,n.z)}for(let e=0;e<=n;e++)d(e*(t+1),e*(t+1)+t);for(let e=0;e<=t;e++)d(e,n*(t+1)+e);return r.computeBoundingSphere(),r}var Ae=`
 varying vec3 N,V,L;
 varying vec2 st;
 void main(){
   vec4 v=modelViewMatrix*vec4(position,1.);
   V=-v.xyz;N=normalMatrix*normal;st=uv;L=position;
   gl_Position=projectionMatrix*v;
 }
`,je=`
 uniform float time,umbra,spread,drive,hasPlate;
 uniform vec3 key;
 uniform sampler2D plate;
 uniform vec2 size;
 uniform sampler2D inlays;
 varying vec3 N,V,L;varying vec2 st;
 float strip(float d,float s){return exp(-d*d/(s*s));}
 float fine(float x,float w){
   return 1.-smoothstep(w*.35,w+fwidth(x),abs(x));
 }
 vec3 boxlight(vec3 r){
    float u=r.x+.42*r.z+.16*sin(time*.34);
    float v=r.y+.31*r.x+.14*cos(time*.17);
    float hl=strip(u+.6,.14)*.33+strip(u+.63,.026)*.96+strip(u+.575,.012)*.76;
    float soft=strip(v-.62,.26)*.19+strip(v-.52,.07)*.74+strip(v-.46,.021)*.63;
    float blue=strip(u-.62,.17)+strip(v+.45,.046)*.5;
    float amber=strip(v+.88,.23)+strip(u-.18,.086)*.61;
    return vec3(.74,1.,.97)*(hl+soft)+vec3(.19,.52,.95)*blue*.89+
       vec3(.99,.76,.49)*amber*.79+vec3(.77,.94,1.25)*pow(max(0.,dot(r,normalize(vec3(-.38,.72,.55)))),96.)*.87;
 }
 void main(){
   vec3 view=normalize(V),n=normalize(N);
   if(dot(n,view)<0.)n=-n;
   vec3 ref=reflect(-view,n);
   float incidence=max(0.,dot(view,n));
   float rim=pow(1.-incidence,2.4);
   float phase=st.x*6.2831853;
   float cut=st.y;
   float shine=.5+.5*sin(phase*2.-time*.31+1.14);
   float warmth=pow(.5+.5*cos(phase*2.+1.8-time*.18),2.);
   float facing=clamp(.5+.5*dot(normalize(L.xy),normalize(key.xy)),0.,1.);
   vec3 cold=vec3(.28,.78,.91),warm=vec3(1.,.65,.35);
   vec3 metal=mix(mix(cold,vec3(.7,.69,.99),shine),warm,.75*warmth+.2*umbra);
   vec3 prismatic=.6+.4*cos(6.283185*(vec3(.03,.31,.6)+
       1.02*incidence+.36*sin(phase*3.-.24*time)+.035*ref.y));
   vec3 box=boxlight(ref);
   vec3 rev=boxlight(reflect(-view,normalize(n+vec3(.09,-.035,.027))));
   vec2 screen=gl_FragCoord.xy/max(size,vec2(1.));
   vec3 ray=refract(-view,n,.667);
   vec2 bend=(ray.xy+view.xy)*.147*vec2(size.y/max(size.x,1.),1.);
   vec3 transmit=vec3(.0);
   if(hasPlate>.5){
     transmit=vec3(texture2D(plate,screen+bend*1.063).r,texture2D(plate,screen+bend).g,texture2D(plate,screen+bend*.935).b);
     transmit+=texture2D(plate,screen-bend*.7).rgb*.18;
   }
   vec3 glass=vec3(.018,.029,.036)+metal*(.012+.043*shine);
   glass+=transmit*vec3(.81,.93,.95)*(.66-.46*rim);
   float bevel=pow(abs(cos(cut*6.2831853)),6.);
   float light=(.42+.58*facing)*(.62+.38*shine);
   glass+=box*(.095+.59*rim+.47*bevel)*light;
   glass+=rev*metal*.13*light;
   glass+=prismatic*(.097+.64*rim)*(.45+box)*light;
   glass+=pow(rim,1.5)*vec3(.57,.79,.92)*(.11+.57*shine)*light;
   float inner=strip(cut-.29,.053)+strip(cut-.82,.044);
   float rails=fine(cut-.177,.0032)+fine(cut-.195,.0019)+fine(cut-.405,.0023)+fine(cut-.912,.0041);
   glass+=metal*(.105*inner+.49*rails)*(.19+.77*shine)*(.49+box);
   // Thirteen engraved marks occupy a single run on the front facet.
   float meter=st.x*${pe.length}.,sector=floor(meter);
   float state=texture2D(inlays,vec2((min(sector,${pe.length-1}.)+.5)/${pe.length}.,.5)).r*255.;
   vec2 marks=vec2((fract(meter)-.5)*5.1,(cut-.28)*4.2);
   float slot=length(vec2(marks.x,max(abs(marks.y)-.051,0.)));
   float pin=fine(slot,.037);
   float lip=fine(slot-.051,.011);
   vec3 diode=mix(vec3(.84,.93,.99),vec3(.34,.9,1.),step(.5,state));
   diode=mix(diode,vec3(.72,1.,.60),step(1.5,state));
   float energy=step(.5,state)*.97+drive*.22+umbra*.2;
   glass=mix(glass,diode*(.038+energy),pin);
   glass+=diode*(lip*.32+exp(-slot*13.)*energy*.45);
   float tick=abs(fract(st.x*312.)-.5);
   glass+=vec3(.43,.59,.65)*fine(tick,.086)*fine(cut-.385,.019)*(.12+.4*shine);
   float shaft=pow(max(0.,cos(phase-2.15+.36*sin(time*.33)+umbra*1.8)),13.);
   float thread=sin(phase*4.+time*.6+cut*5.);
   float lime=strip(ref.y+.24+.07*thread,.093)*(.34+.66*warmth);
   glass+=vec3(.61,.84,.31)*lime*(.05+.73*bevel+.26*rim);
   glass+=mix(vec3(.66,.9,1.),vec3(1.,.81,.57),umbra)*shaft*(.21+.36*bevel+.68*rim)*(.44+.58*box);
   gl_FragColor=vec4(glass*(1.-.74*spread),1.);
 }`;function Me(e,t,n){let r=n.quality!==`performance`,a=new i;e.add(a);let o=new Uint8Array(pe.length),s=q(),c=q(new se(o,pe.length,1,L));c.value.needsUpdate=!0;let l={plate:q(null),size:q(new m(1,1)),hasPlate:q()},u=new R({uniforms:{...t,...l,inlays:c,drive:s},vertexShader:Ae,fragmentShader:je,side:1}),d=be(a,ke(r),u),f=null;function p(e,t,r,i,u,p,m,h){let g=window.atlasPaths;if(g!==f){f=g;for(let[e,t]of pe.entries())o[e]=g?.done?.includes(t.id)?2:+!!g?.saved?.includes(t.id);c.value.needsUpdate=!0}s.value=m,d.visible=n.fx!==`off`,d.layers.set(n.quality===`performance`?0:6),n.quality===`performance`&&(l.hasPlate.value=0,l.plate.value=null),a.rotation.set(.28-.21*u+.075*Math.sin(e*.22)-.46*h,-.41+.33*i+.115*Math.cos(e*.17)-.28*Math.sin(r*.62)+.82*h,.37+.057*Math.sin(e*.26)+t*.39+.19*h,`YXZ`),d.rotation.z=e*.064+r*.18+.35*(1-p)+t*.58,a.scale.setScalar(1+t*.82+m*.006)}return p.dispose=()=>c.value.dispose(),p.optical=l,p}function Ne(e,t,n={}){let r=new i,a=new i;r.add(a);let o=q(),s=q(J(-.8,.48,-1.31).normalize()),c=[],l={time:e,key:s,spread:o,umbra:q(0)},u=Me(r,l,n),d=new oe,f=!1;for(let[e,n]of[[`city`,`earth_night.jpg`],[`cloud`,`earth_clouds.png`],[`terrain`,`earth-elevation.jpg`]]){let r=d.load(`./earth/`+n,()=>{f||t()});r.wrapS=ie,r.anisotropy=4,l[e]=q(r),c.push(r)}be(a,new ae(1,168,100),new R({uniforms:l,vertexShader:`varying vec3 v,n;varying vec2 q;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;q=uv;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 v,n; varying vec2 q;uniform sampler2D city,cloud,terrain;uniform vec3 key;uniform float time,spread,umbra;
 void main(){
   vec3 N=normalize(n),V=normalize(v);
   float eye=clamp(dot(N,V),0.,1.),l=dot(N,key);
   float rim=1.-eye;
   vec2 st=q+vec2(.0004*time,0.);
   vec3 cityTex=texture2D(city,q).rgb;
   float land=texture2D(terrain,q).r;
   float cirrus=texture2D(cloud,st).r;
   float slope=texture2D(terrain,q+vec2(.001,-.001)).r-land;
   float cut=clamp(l+slope*.32,0.,1.);
   float penumbra=smoothstep(-.31,.16,l);
   float shadow=texture2D(cloud,st+vec2(.002,.001)).r;
   float cityLights=clamp((cityTex.r-.42*cityTex.b-.009)*2.75,0.,1.);
   float spreadCity=texture2D(city,q,2.6).r;
   cityLights=mix(cityLights,clamp(3.6*(cityTex.r-spreadCity)+.27*cityLights,0.,1.),.61);
   vec3 midnight=vec3(.014,.027,.046)+vec3(.068,.143,.185)*max(0.,land-.32);
   vec3 day=mix(vec3(.035,.135,.2),vec3(.26,.37,.37),smoothstep(.48,.84,land));
   vec3 earth=mix(midnight,day*min(1.,.17+cut*2.7),penumbra)*(1.-shadow*.5);
   float sea=1.-smoothstep(.41,.54,land);
   earth+=vec3(.95,.83,.62)*sea*pow(max(0.,dot(reflect(-V,N),key)),28.)*.81;
   vec3 silver=vec3(.75,.88,.95)*(.11+max(0.,l+.12)*1.51);
   earth=mix(earth,silver,cirrus*cirrus*(.35+.5*penumbra));
   earth+=vec3(1.,.79,.50)*pow(cityLights,.93)*(1.-smoothstep(-.46,.04,l))*(1.-cirrus*.55)*1.4;
   float side=smoothstep(-.72,.53,l);
   vec3 daylight=mix(vec3(.07,.26,.48),vec3(.34,.63,.71),side);
   daylight=mix(daylight,vec3(.82,.37,.095),umbra);
   earth+=daylight*pow(max(0.,rim),2.75)*(.148+.60*side)+vec3(.77,.91,1.)*pow(rim,12.)*side;
   earth+=vec3(.18,.33,.41)*pow(rim,.74)*penumbra;
   float towards=pow(max(0.,dot(normalize(N.xy),normalize(key.xy))),36.);
   earth+=vec3(1.2,.82,.54)*towards*pow(rim,3.);
   float edge=smoothstep(.10,.21,fract(q.y*112.+q.x*36.));
   float dissolve=smoothstep(.14,.72,spread)*(1.-smoothstep(.46,.89,land+.24*cirrus+.12*edge));
   gl_FragColor=vec4(earth*(1.-dissolve)+vec3(.14,.55,.78)*dissolve*cityLights,1.);
 }`}));let p=be(r,new ae(1.33,120,72),new R({side:1,transparent:!0,depthWrite:!1,blending:2,uniforms:l,vertexShader:`varying vec3 p,c;void main(){vec4 v=modelViewMatrix*vec4(position,1.);p=v.xyz;c=modelViewMatrix[3].xyz;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec3 key;uniform float umbra;varying vec3 p,c;void main(){
     vec3 ray=normalize(p),d=ray*dot(ray,c)-c;
     float h=max(0.,length(d)-1.);vec3 n=normalize(d);
     float k=dot(n,key);float side=.031+.97*smoothstep(-.44,.49,k);
     float hot=pow(max(0.,dot(normalize(n.xy),normalize(key.xy))),44.);
     vec3 color=vec3(.07,.23,.31)*exp(-h*18.)+.47*vec3(.68,.93,1.)*exp(-h*115.);
     color=mix(color,color.bgr*vec3(1.24,.82,.46),umbra);
     color+=hot*vec3(.8,.39,.14)*exp(-h*10.);
     gl_FragColor=vec4(color*side*(1.-smoothstep(.17,.32,h)),1.);
   }`}));p.renderOrder=1;let m=new i;r.add(m);let h=Y(`#ffe3be`,1.01,.93,1.45),g=Y(`#d4eaef`,3.2,.044,1.05),_=Y(`#ffdda7`,.12,.14,2);return m.add(h,g,_),{root:r,optical:u.optical,dispose(){f=!0,u.dispose(),c.forEach(e=>e.dispose())},update(e,t,n,r,i,c,d,f){l.umbra.value=f,o.value=t,u(e,t,n,r,i,c,d,f);let p=2.36+.19*Math.sin(e*.155)+.15*r-.47*(1-c)-2.03*f,_=Math.cos(p),v=Math.sin(p);s.value.set(_,v,-1.44+.32*Math.sin(e*.26)+1.18*f).normalize(),a.rotation.set(.35+.13*i+.1*Math.sin(.25*e),-1.84+.036*e+n-.61*f,-.18+r*.074);let y=1/Math.max(1.02,c*5.1+2.22-2.73*f),b=Math.sqrt(1-y*y);m.position.set(_*b*1.016,v*b*1.016,y+.03),h.material.opacity=(.64+.17*Math.sin(.6*e)+d*.88)*(1-t),g.material.opacity=(1-t)*(.33+.13*Math.sin(e*.81))}}}var Pe=[26,18,14,11],Fe=[.39,.29,.21,.14];function Ie(e){let t=0,n=0,r=1/0,i=0;function a(){r=1/0,i=0;for(let t of e)t.set(0,0,0)}function o(a,o){if(Number.isFinite(a+o)){if(r>1.45&&i<.003)for(let t of e)t.set(a,o,0);t=a,n=o,r=0}}function s(o,s){if(!Number.isFinite(r))return;let c=Math.min(.05,Math.max(0,o));r+=c;let l=Math.hypot((t-e[0].x)*s,n-e[0].y),u=r<.075?Math.min(1,.1+l*5.6):0;i+=(u-i)*-Math.expm1(-c*(u>i?12:4.2));let d=Math.max(1,Math.ceil(c*120)),f=c/d;for(let r=0;r<d;r++){let r=t,a=n;for(let t=0;t<4;t++){let n=e[t],o=-Math.expm1(-Pe[t]*f),c=(r-n.x)*s,l=a-n.y,u=Math.min(1,5.6*f/(Math.hypot(c,l)*o+1e-9));n.x+=c*o*u/s,n.y+=l*o*u,n.z=i*Fe[t],r=n.x,a=n.y}}r>1.75&&a()}return a(),{target:o,advance:s,reset:a}}var Le=`
 uniform float time,swirl,umbra,open,pulse,fade;
 vec3 stem(float s,float side){
   float twist=s*2.33+swirl*.24+umbra*.96+.14*sin(time*.33+s*1.7);
   float r=1.33-.29*s+.088*sin(s*3.+time*.16);
   return vec3(side*r*cos(twist)+s*.17,s*-3.85-.23,
           side*r*sin(twist)*.73-.57+.13*sin(time*.33));
 }
`;function Re(e,t){let n=new i,r=t?14500:32e3,a=K(17426),o=new Float32Array(r*3),s=new Float32Array(r*4),c=()=>a()+a()+a()+a()-2;for(let e=0;e<r;e++)o.set([c(),c(),c()],e*3),s.set([a(),a(),a(),a()],e*4);let u=new O;u.setAttribute(`position`,new V(o,3)),u.setAttribute(`seed`,new V(s,4));let d={depthWrite:!1,transparent:!0,blending:2,uniforms:e},f=new z(u,new R({...d,vertexShader:Le+`
 attribute vec4 seed;
 varying vec3 hue;
 varying float coc,opacity;
 uniform vec3 strike,trail[4];
 uniform float pixels,aspect;
 void main(){
    float side=seed.w<.5?-1.:1.;
    float v=fract(seed.x-time*(.016+.028*seed.y));
    float y=v*1.28;
    float conch=seed.z*31.4159+4.7*y+time*.29;
    vec3 pt=stem(y,side);
    float glow=.5+.5*sin(y*7.2-time*.71+seed.z);
    float width=.275+.415*glow+.68*pow(seed.y,6.)+.05*sin(conch);
    vec3 off=vec3(position.x+cos(conch)*.34,position.y*.54,position.z*1.13+.29*sin(conch));
    pt+=off*width;
    float farDust=pow(fract(2.*seed.w),13.);
    pt+=vec3(position.x*2.,abs(position.y)*3.,2.65)*farDust;
    pt.z+=seed.x*open*3.4;
    vec4 eye=modelViewMatrix*vec4(pt,1.);
    vec2 screen=projectionMatrix[1][1]*eye.xy/max(.16,-eye.z);
    screen.x/=aspect;
    float pressure=0.;
    for(int i=0;i<4;i++){
       vec2 delta=(screen-trail[i].xy)*vec2(aspect,1.);
       float push=exp(-18.*dot(delta,delta))*trail[i].z;
       pressure+=push;
       eye.xy+=push*(delta*.73+vec2(-delta.y,delta.x)*.58);
    }
    vec2 radius=(screen-strike.xy)*vec2(aspect,1.);
    float dt=max(time-strike.z,0.);
    float wave=exp(-17.*abs(length(radius)-.95*(1.-exp(-3.3*dt)))-2.8*dt)*smoothstep(0.,.065,dt);
    eye.xy+=radius*wave*1.06;
    eye.z+=pressure*.092+wave*.49;
    float z=-eye.z;
    coc=smoothstep(1.36,4.3,abs(z-(7.58-2.62*umbra)));
    float grain=pow(seed.z,18.);
    float gold=smoothstep(.5,.73,.22*seed.y+.68*seed.z+.13*glow);
    hue=mix(vec3(.33,.78,.74),vec3(.9,.96,.46),gold);
    hue=mix(hue,vec3(.8,1.,.92),.31*glow+min(.31,pressure));
    float pulseLight=.38+.62*glow;
    float focus=exp(-dot(off,off)*.72);
    float beam=pow(abs(sin(5.15*y-time*.55+side*.79)),9.);
    float light=(.08+.52*focus+.21*grain)*(.24+.41*pulseLight+.43*beam);
    opacity=1.67*light*fade*smoothstep(.0,.26,v)*(1.-smoothstep(.81,1.,v));
    opacity*=smoothstep(.51,1.86,z)*(1.-.68*coc)*(.81+.19*sin(time*.81+position.y*47.));
    float pocket=1.-smoothstep(.63,1.11,aspect);
    opacity*=1.-pocket*(.23+.67*(1.-smoothstep(-.72,-.35,screen.y)));
    opacity*=(1.+pressure*.6+pulse+wave*1.37)*(1.-.86*open);
    gl_PointSize=clamp((1.27+seed.z*.91+grain*2.85+7.*coc*coc)*pixels*clamp(7.64/max(z,.2),.63,2.75),1.,23.);
    gl_Position=projectionMatrix*eye;
 }`,fragmentShader:`
 varying vec3 hue;varying float coc,opacity;
 void main(){
   vec2 d=gl_PointCoord*2.-1.;float r=length(d);
   float spot=exp(-12.*dot(d+.16,d+.16));
   float body=.38*exp(-3.6*r*r)+.39*exp(-7.*abs(r-.47))+.7*spot;
   float bokeh=(.21+.49*smoothstep(.41,.85,r))*(1.-smoothstep(.76,1.,r));
   gl_FragColor=vec4(hue+vec3(.34*spot),opacity*mix(body,bokeh,coc));
 }`}));f.frustumCulled=!1,f.renderOrder=4,n.add(f);let p=[];for(let e=0;e<2;e++)for(let t=0;t<3;t++)for(let n=0;n<210;n++)for(let r=0;r<2;r++)p.push((n+r)/210,e*2-1,t);let m=new O;m.setAttribute(`position`,new y(p,3));let h=new l(m,new R({...d,vertexShader:Le+`
   varying vec3 c;
   void main(){
      float y=position.x,side=position.y,fiber=position.z;
      vec3 pt=stem(y,side);
      pt+=fiber*vec3(.037*cos(12.*y+time*.2),-.021,.09*sin(y*9.+time*.24));
      float l=pow(abs(cos(y*6.-time*.32+side)),14.);
      float outer=smoothstep(.0,.21,y)*(1.-smoothstep(.74,1.,y));
      c=mix(vec3(.56,.93,1.),vec3(1.,.81,.49),y)*fade*(.11+.48*l)*(1.-.37*fiber)*outer*(1.-open);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
   }`,fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}`}));return h.frustumCulled=!1,h.renderOrder=3,n.add(h),{root:n,density(e){u.setDrawRange(0,Math.min(r,Math.floor(r*e)))}}}var ze=`
 uniform float umbra,time,open,fade,pulse,pixels,swirl,aspect;
 uniform vec3 trail[4];
 varying vec3 col;
 varying float strength,focus;
 vec4 current(vec4 a,float motes){
   float t=time*.19+swirl*.11+umbra*1.65,u=a.x,s=a.y,family=floor(a.w),seed=fract(a.w);
   float d=u*2.0-1.;
   float x=d*6.4;
   float valley=exp(-.33*x*x);
   float b=s-.5,parity=family<1.?1.:-1.;
   float z=family<1.?1.22:-1.5;
   x+=.52*b*cos(.6*x-.8*t);
   float w=.97*x+.6*sin(2.2*x+.64*t)+1.2*b-t*.77;
   float gate=sin(.71*x-.31*t+family*2.7+1.1*b);
   float ripple=sin(.48*x+.32*t+b*.8+family*.42);
   z+=1.76*ripple-.47*gate-.9*valley+1.12*b*cos(w);
   float curl=cos(2.4*ripple+.81*b+1.38*sin(.6*x-t*.4));
   float y=-.96-.52*valley+gate*.46+.22*cos(1.48*x+t*.45+b*2.)+.19*curl+.39*b;
   if(family>0.)y+=.95*ripple+.37;
   float stream=sin(b*74.+1.9*sin(x*.56+t)+ripple*2.);
   float heat=.5+.5*cos(x*1.3-1.24*t+s*2.13+family);
   float crest=pow(1.-abs(2.*b),9.)+.35*pow(.5+.5*stream,5.);
   float spread=(a.z-.5)*(.034+.91*pow(seed,4.)+.17*abs(b));
   vec3 p=vec3(x,y+.049*sin(w*3.4)+spread,z+spread);
   p.xy+=umbra*vec2(.16*b,.29*sin(2.6*a.x+seed*.17));
   p.y+=sin(w*1.3+t+seed)*spread*.47;
   p.z+=pow(seed,10.)*.69+.53*open;
   p.x*=mix(.55,1.,smoothstep(.53,1.45,aspect));
   vec4 cam=modelViewMatrix*vec4(p,1.);
   vec4 clip=projectionMatrix*cam;
   vec2 flow=vec2(0.);float lift=0.;
   for(int j=0;j<4;j++){
     vec2 q=clip.xy/max(.1,clip.w)-trail[j].xy;q.x*=aspect;
     float force=trail[j].z*exp(-dot(q,q)*11.);
     flow+=vec2(.35*q.x+.64*q.y,q.y-.5*q.x)*force;
     lift+=force;
   }
   cam.xy+=flow*(.86+.42*a.z);
   cam.z+=lift*(.074+seed*.15);
   cam.y+=open*open*seed*.34;
   float nearLens=1.-smoothstep(1.64,4.1,-cam.z);
   focus=nearLens;
   gl_PointSize=clamp(pixels*(1.21+seed*1.46+pow(seed,10.)*2.8)*(1.+nearLens*3.2+lift*.21),.85,19.);
   vec3 marine=mix(vec3(.04,.44,.61),vec3(.41,.9,.98),heat);
   vec3 flame=mix(vec3(.48,.27,.34),vec3(1.,.71,.38),heat);
   vec3 tone=mix(marine,flame,smoothstep(-.5,.72,sin(.75*x+1.01*t+b*2.5+family*1.2)));
   tone=mix(tone,vec3(1.,.52,.31),umbra*(.43+.42*seed));
   col=mix(tone,vec3(.81,.95,1.),.3*heat+.33*pow(seed,4.));
   float intensity=.23+.73*heat+.31*crest;
   strength=fade*(.16+open*.77+lift*.245)*(1.-smoothstep(.7,.99,abs(d)))*smoothstep(.41,1.94,-cam.z)*(.38+.61*intensity);
   strength*=mix(.45,1.,smoothstep(-.5,1.45,y+1.73));
   strength*=motes>.5?(.15+.78*pow(seed,2.)+.65*crest)*(.25+.77*a.z)*(.27+.73*pow(1.-nearLens,2.))*(.68+.31*sin(seed*9.+t*2.+x)+.19*lift):(.24+.49*crest);
   strength*=1.+pulse*.55;
   return projectionMatrix*cam;
 }
`;function Be(e,t){let n=new i,r=K(4242),a=t?63e3:144e3,o=[],s=[],c=[];for(let e=0;e<a;e++){let e=r(),t=r();o.push(r(),t<.29?.5+(r()-.5)*.039:e,r(),+(r()>.55)+r())}let u=t?55:110;for(let e=0;e<u;e++){let t=r(),n=e%2+r()*.54;for(let r=0;r<=180;r++){c.push(r/180,t,.5,n);let i=e*181+r;r>0&&s.push(i-1,i)}}function d(t,r){let i=new O;i.setAttribute(`seed`,new y(t,4)),i.setAttribute(`position`,new V(new Float32Array(3*t.length/4),3)),r&&i.setIndex(s);let a=new R({transparent:!0,depthWrite:!1,blending:2,uniforms:e,vertexShader:ze+`attribute vec4 seed;void main(){gl_Position=current(seed,`+(r?`0.`:`1.`)+`);}`,fragmentShader:`varying vec3 col;varying float strength,focus;
    void main(){`+(r?`gl_FragColor=vec4(col,.23*strength);`:`float r=2.*length(gl_PointCoord-.5);float light=mix(exp(-4.5*r*r),(.44+.56*smoothstep(.61,.87,r))*(1.-smoothstep(.8,.99,r)),focus);gl_FragColor=vec4(col,light*strength);`)+`}`}),o=r?new l(i,a):new z(i,a);return n.add(o),o.frustumCulled=!1,o.renderOrder=r?2:3,i}let f=d(o,!1);return d(c,!0),{root:n,density(e){f.setDrawRange(0,Math.floor(a*e))}}}function Ve(e,t){let n=K(70451),r=t?102400:244e3,a=()=>n()+n()+n()-1.5,o=new Float32Array(r*4),s=new Float32Array(r*3);for(let e=0;e<r;e++){let t=n(),r=n()*X,i=n(),c=n();if(t<.37){let t=1.25+i*i*2.98+.013*a(),l=.36+.64*Math.cos(t*38)**2;s.set([t,r,a()*(.012+.025*i+.032*n()**6)],e*3),o.set([0,c,l*(.18+.82*n()),n()],e*4)}else t<.986?(s.set([(n()-.5)*15,a()*.075,(n()-.58)*9.4],e*3),o.set([1,c,n(),n()],e*4)):(s.set([(n()-.5)*12,(n()-.5)*7.4,n()*7.3-2.5],e*3),o.set([2,c,n(),n()],e*4))}let c=new O;c.setAttribute(`position`,new V(s,3)),c.setAttribute(`seed`,new V(o,4));let l=Array.from({length:4},()=>new I(10,10,0)),u=q(new I(0,0,-80)),d={time:e,strike:u,umbra:q(0),trail:q(l),pixels:q(1),open:q(0),fade:q(1),pulse:q(0),slant:q(-.29),bend:q(.24),aspect:q(1),swirl:q(0)},f=new R({transparent:!0,blending:2,depthWrite:!1,uniforms:d,vertexShader:`attribute vec4 seed;uniform vec3 trail[4];uniform vec3 strike;
  uniform float umbra,time,open,pixels,pulse,fade,aspect,slant,bend,swirl;
  varying vec3 tint;varying float opacity,blur;
  mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    float t=time*.206;vec3 p=position;float k=seed.x,heat=seed.z;
    float light=.35,size=1.1;
    float rare=pow(seed.y,12.);
    float cold=seed.w;
    if(k<.5){
      float radius=p.x,phase=p.y+t*.66/pow(radius,1.5)+swirl*.4;
      radius+=.034*sin(phase*2.+radius*4.+t*.16);
      p=vec3(radius*cos(phase),p.z+.023*sin(phase*3.+radius*2.+t*.2),radius*sin(phase));
      p.yz=rotate(bend)*p.yz;
      p.xy=rotate(slant)*p.xy;
      size=1.+1.8*rare+.34*seed.w;
      light=(.097+.56*rare)*(.18+heat)*(.83+.26*sin(phase*4.+radius*14.))*(1.12-smoothstep(1.66,4.56,radius)*.93);
      cold=clamp(.47+.22*sin(phase*2.+t*.18)+.47*seed.w,0.,1.);
    }else if(k<1.5){
      float a=.73*p.x+.65*p.z;
      float b=-.57*p.x+.83*p.z;
      float z0=p.z;
      float wave=.43*sin(a*1.36+.63*sin(b*1.51+t)+t)+.17*cos(a*2.18+b*1.24-t*.68)+.15*sin(b*2.65+.86*cos(a+t));
      float eddy=sin(.95*a+wave*2.9+t*1.1);
      p.x+=.19*eddy;
      p.y+=wave+.18*eddy+.04*cos(b*7.+sin(a*3.)*3.+t*2.)-.015*p.z*p.z;
      p.y+=.49*sin(p.x*.58-.9)+.34*cos(.31*p.z+.48)-1.54;
      float crest=pow(max(0.,.52+.47*cos(5.4*wave+a*1.67+t*.44)),5.);
      p.y+=rare*seed.w*.58;
      size=.85+1.3*rare+.71*heat;
      float bright=.51+.47*sin(a*.83-b*.53+t*.42);
      light=(.088+.5*crest+.64*rare)*(.17+heat*heat)*(.14+bright)*(.97-.54*smoothstep(.5,3.,z0));
      cold=clamp(.43+.36*cos(a*1.43+t*.16)+.44*seed.w,0.,1.);
    }else{
      p.xy+=.13*vec2(sin(p.x+t*1.28),cos(p.y+t*.95+seed.y*6.28));
      size=1.+rare*3.6; light=.12+.53*heat*heat;
    }
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec4 clip=projectionMatrix*eye;
    vec2 response=vec2(0.);
    float pressure=0.;
    for(int j=0;j<4;j++){
     vec2 dv=clip.xy/max(.1,clip.w)-trail[j].xy;dv.x*=aspect;
     float h=trail[j].z*exp(-dot(dv,dv)*15.);
     response+=h*vec2(dv.x-.33*dv.y,dv.y+.33*dv.x);
     pressure+=h;
    }
    // The pressure wave and the optical displacement share screen coordinates.
    float age=max(0.,time-strike.z);
    if(age<1.6){
      vec2 v=(clip.xy/max(clip.w,.1)-strike.xy)*vec2(aspect,1.);
      float d=length(v),r=(1.-exp(-age*3.4))*.87;
      float impulse=exp(-abs(d-r)*16.)*smoothstep(0.,.045,age)*exp(-age*2.9);
      float draw=exp(-d*d*8.)*sin(age*11.)*exp(-age*4.);
      response+=((v+.3*vec2(-v.y,v.x))/(d+.035))*(.44*impulse-.051*draw);
      pressure+=1.33*impulse;
    }
    eye.xy+=response*.91;
    eye.z+=pressure*(.058+heat*.12);
    // Tidal acceleration peels particles off the plane as the camera crosses it.
    float field=open*open;
    eye.xy=rotate(umbra*.13*heat)*eye.xy;
    eye.xy=rotate(field*(heat-.28)*.82)*eye.xy;
    eye.z+=field*seed.w*1.41;
    float distanceToLens=-eye.z;
    float coc=abs(distanceToLens-5.15);
    blur=smoothstep(1.85,4.14,coc)*(.38+.62*seed.w);
    float twinkle=.77+.23*sin(t*4.+seed.y*62.);
    size*=pixels*clamp(5.51/max(.1,distanceToLens),.42,4.6);
    gl_PointSize=clamp(size*(1.+blur*1.45+pressure*.18),.82,19.);
    gl_Position=projectionMatrix*eye;
    tint=mix(vec3(.98,.59,.32),vec3(.31,.75,.91),smoothstep(.17,.7,cold));
    tint=mix(tint,vec3(.84,.92,1.),seed.y*.43);tint=mix(tint,vec3(.99,.61,.32),umbra*.7);
    if(k>1.5&&seed.z<.5)tint=vec3(.76,.74,.99);
    opacity=light*(.127+.73*open+min(.40,pressure*.39))*(k<.5?1.56:k>1.5?1.2:.79)*twinkle*(1.-.68*blur)*fade*(1.+pulse*.7+pressure*.48);
    opacity*=smoothstep(.46,1.84,distanceToLens)*(1.-smoothstep(8.,13.,distanceToLens));
  }`,fragmentShader:`varying vec3 tint;varying float opacity,blur;
 void main(){
   vec2 uv=(gl_PointCoord-.5)*2.;float d=length(uv);
   float c=1.26*exp(-4.5*d*d);
   float ring=(1.-smoothstep(.75,1.,d))*(.54+.33*smoothstep(.4,.84,d));
   gl_FragColor=vec4(tint,opacity*mix(c,ring,blur));
 }`}),p=new z(c,f);p.frustumCulled=!1,p.renderOrder=3;let m=new i,h=Be(d,t),g=Re(d,t);m.add(p,h.root,g.root);let _=Ie(l);return{u:d,particles:m,strike(e,t,n){u.value.set(e,t,n)},wake:_.target,reset:_.reset,step(e){_.advance(e,d.aspect.value)},setDensity(e){c.setDrawRange(0,Math.floor(r*e)),h.density(e),g.density(e)}}}var He=`
 varying vec3 ray;
 uniform sampler2D mist;
 uniform float clock,shadow,approach,inspection;
 void main(){
   vec3 sky=normalize(ray);
   vec2 p=vec2(sky.x+.31*sky.z,sky.y-.56*sky.z);
   vec3 a=texture2D(mist,p*.56+.3+clock*.00019).xyz-.5;
   vec3 b=texture2D(mist,mat2(.8,.6,-.6,.8)*p*1.18+.47*a.zy).xyz-.5;
   vec3 c=texture2D(mist,p*4.5+.15*b.xz+.2).xyz-.5;
   float layer=dot(sky,normalize(vec3(-.23,1.,-.45)))+.25*a.y+.13*b.z+.05*c.x;
   float horizon=exp(-9.*abs(layer));
   float cut=exp(-45.*abs(layer-.045+.25*b.x));
   float pearl=clamp(.31+.95*a.z+.74*b.x+1.3*c.r,0.,1.3);
   vec3 tint=mix(vec3(.16,.26,.38),vec3(.37,.29,.24),.5+.43*sin(6.*sky.y+1.3*a.x));
   vec3 fog=tint*(.069+.046*approach)*(.46+pearl)*(.38+.88*horizon);
   fog+=tint*horizon*pearl*(.058+.11*approach)*(1.-cut*.95);
   fog+=vec3(.012,.021,.038)*(.61+2.*a.x*a.x);
   gl_FragColor=vec4(fog*inspection*(1.+.23*shadow),1.);
 }
`,Ue={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function We(){let e=K(14905),t=J(),n=J(),r=J(),i=27300,a=new Float32Array(i*3),o=new Float32Array(i*4),s=()=>e()+e()+e()-1.5,c=J(),l=new N;for(let i=0;i<28;i++){let u=-.57+.93*s(),d=i*2.399963,f=16+16*e();t.set(f*Math.cos(u)*Math.sin(d),f*Math.sin(u),-f*Math.cos(u)*Math.cos(d)),n.copy(t).normalize(),r.set(e()-.5,e()-.5,e()-.5).normalize(),l.setFromUnitVectors(J(0,1,0),n.applyAxisAngle(r,1.59*e()));let p=e()*X,m=.87+1.58*e(),h=1.85+1.73*e(),g=e();for(let n=0;n<975;n++){let r=i+n*28,u=e()**1.33,d=p+h*Math.log(u+.09)+n%2*Math.PI+s()*(.32+.058/(u+.03));c.set(Math.cos(d)*u,s()*.043,Math.sin(d)*u).multiplyScalar(n?m:0).applyQuaternion(l).add(t),c.toArray(a,3*r),o.set([g,e(),u,+(n===0)],4*r)}}let u=new O;return u.setAttribute(`position`,new V(a,3)),u.setAttribute(`seed`,new V(o,4)),u}function Ge(){let e=K(9824),t=21500,n=new Float32Array(t*3),r=new Float32Array(t*3);for(let i=0;i<t;i++){let t=e()*X,a=e()*2-1,o=Math.sqrt(1-a*a),s=3+67*e();n.set([o*Math.sin(t)*s,a*s,o*Math.cos(t)*s],i*3),r.set([e(),e(),e()],i*3)}let i=new O;return i.setAttribute(`position`,new V(n,3)),i.setAttribute(`spark`,new V(r,3)),i}function Ke(e,t){let n=new c(new ae(97,40,20),new R({depthWrite:!1,depthTest:!1,side:1,uniforms:t,vertexShader:`varying vec3 ray;
     void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:He}));n.renderOrder=-9,e.add(n);let r=We(),i=Ge(),a=new z(r,new R({...Ue,uniforms:t,vertexShader:`
      attribute vec4 seed;
      uniform float pixels,shadow,approach,fabric,inspection;
      varying vec3 shade;varying float glow;
      void main(){
         vec4 eye=modelViewMatrix*vec4(position,1.);
         float depth=-eye.z;
         float scale=clamp(24./max(.1,depth),.72,2.6);
         glow=seed.w;
         gl_Position=projectionMatrix*eye;
         vec2 screen=gl_Position.xy/max(.13,depth);
         float side=smoothstep(.27,.79,length(screen));
         float fade=smoothstep(2.,11.,depth)*(1.-smoothstep(32.,54.,depth));
         float edge=(1.-smoothstep(.53,.99,seed.z));
         shade=mix(vec3(.54,.75,1.),vec3(.95,.69,.39),seed.x);
         shade*=inspection*side*fade*(.84-.4*shadow)*(.214*seed.y*edge+glow*.81+.079*fabric*edge);
         gl_PointSize=clamp((1.7+seed.y+glow*35.)*scale*pixels,1.,68.);
      }
    `,fragmentShader:`
      varying vec3 shade;varying float glow;
      void main(){
         vec2 p=gl_PointCoord*2.-1.;
         float d=length(p);
         float light=mix(exp(-5.*d*d),exp(-18.*d)+.38*exp(-4.*d),glow);
         gl_FragColor=vec4(shade*light*(1.-smoothstep(.78,1.,d)),1.);
      }
    `})),o=new z(i,new R({...Ue,uniforms:t,vertexShader:`
      attribute vec3 spark;
      uniform float pixels,clock,shadow,approach,inspection;
      varying vec3 shade;varying float flare;
      void main(){
         vec4 eye=modelViewMatrix*vec4(position,1.);
         float z=-eye.z,d=smoothstep(.2,2.,z);
         float luminosity=pow(spark.x,8.);
         flare=pow(spark.x,119.);
         float light=(.11+.48*luminosity+.65*flare)*d*(.83+.17*sin(spark.z*71.+clock));
         shade=mix(vec3(.55,.75,1.),vec3(1.,.87,.73),spark.y)*light*inspection*(.79+.37*approach-.49*shadow);
         gl_PointSize=max(1.,(1.42+luminosity*1.3+19.*flare)*pixels);
         gl_Position=projectionMatrix*eye;
      }
    `,fragmentShader:`
      varying vec3 shade;varying float flare;
      void main(){
         vec2 q=2.*gl_PointCoord-1.;
         float d=length(q);
         float s=exp(-(4.+62.*flare)*d*d)+.2*flare*exp(-3.*d);
         s+=flare*exp(-96.*min(abs(q.x),abs(q.y))-d*3.)*.41;
         gl_FragColor=vec4(s*shade*(1.-smoothstep(.81,1.,d)),1.);
      }
    `}));return a.renderOrder=-8,o.renderOrder=-7,e.add(a,o),{update(e,s){n.visible=a.visible=o.visible=t.inspection.value>1e-5,n.position.copy(e.position),r.setDrawRange(0,s?11900:r.attributes.position.count),i.setDrawRange(0,s?10700:i.attributes.position.count)}}}var qe={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function Je(){let e=K(7237),t=[J(0,0,0)];for(let[n,r,i]of[[10,2.4,2.7],[30,5.3,4.8],[54,11,7.8],[56,20,12]]){let a=e()*X;for(let o=0;o<n;o++){let s=a+o*2.39996+(e()-.5)*.42,c=2*(o+.5)/n-1,l=Math.sqrt(1-c*c),u=r+i*e();t.push(J(u*l*Math.cos(s),u*c*.79,u*l*Math.sin(s)))}}let n=[],r=new Set;function i(e,i){let a=Math.min(e,i)*t.length+Math.max(e,i);r.has(a)||(n.push([e,i]),r.add(a))}for(let n=1;n<t.length;n++){let r=t[n],a=r.lengthSq(),o=e()<.68?3:2,s=[-1,-1,-1],c=[1/0,1/0,1/0],l=0,u=1/0;for(let e=0;e<t.length;e++){if(n===e)continue;let i=r.distanceToSquared(t[e]);if(e<n&&i<u&&t[e].lengthSq()<a&&(l=e,u=i),i>=c[o-1])continue;let d=o-1;for(;d>0&&i<c[d-1];)c[d]=c[d-1],s[d]=s[d-1],d--;s[d]=e,c[d]=i}for(let e=0;e<o;e++)i(n,s[e]);i(n,n<=10?0:l)}let a=n.length*90+t.length*21,o=n.length*4*24*2,s=new Float32Array(3*a),c=new Float32Array(4*a),l=new Float32Array(3*o),u=new Float32Array(2*o),d=0,f=0,p=J(),m=J();for(let[r,i]of n){let n=t[r],a=t[i].clone().sub(n),o=a.length(),h=a.clone().normalize(),g=J(e()-.5,e()-.5,e()-.5).cross(h).normalize(),_=g.clone().cross(h),v=(e()-.5)*.51,y=(e()-.5)*.37,b=e()*X,x=e(),S=.34+.66*e(),C=(e,t,r,i)=>{let s=Math.sin(Math.PI*e),c=s*s,l=5.4*e+b,u=(v+.047*Math.sin(l)+.039*t*Math.cos(l*2.4)+i)*o*c,d=(y+.042*Math.cos(l*1.7)+.072*t*Math.sin(l)+r)*o*s,f=n.x+e*a.x+u*g.x+d*_.x,m=n.y+e*a.y+u*g.y+d*_.y,h=n.z+e*a.z+u*g.z+d*_.z;return p.set(f,m,h)};for(let e=0;e<4;e++){let t=e===0?0:(e%2?.2:-.4)*e;for(let n=0;n<=24;n++){let r=C(n/24,t,0,0);if(n){m.toArray(l,3*f),r.toArray(l,3*f+3);let t=S*[.84,.41,.23,.14][e];u[2*f]=u[2*f+2]=t,u[2*f+1]=u[2*f+3]=x,f+=2}m.copy(r)}}for(let t=0;t<90;t++){let t=e(),n=.017+.045*e()**2;C(t,(e()-.5)*1.4,(e()+e()-1)*n,(e()+e()-1)*n).toArray(s,3*d),c[4*d]=S*(.21+e()),c[4*d+1]=x,c[4*d+2]=e(),d++}}for(let[n,r]of t.entries()){let t=.58+.41*e();for(let n=0;n<21;n++){let i=n===0?0:e()**2*(.26+.022*r.length());p.set(r.x+(e()-.5)*i,r.y+(e()-.5)*i,r.z+(e()-.5)*i).toArray(s,3*d),c[4*d]=t,c[4*d+1]=e(),c[4*d+2]=e(),c[4*d+3]=+(n===0),d++}}function h(e,t,n){let r=new O;return r.setAttribute(`position`,new V(e,3)),r.setAttribute(`ribbon`,new V(t,n)),r}return{lines:h(l,u,2),sparks:h(s,c,4)}}var Ye=`
 uniform float clock,shadow,approach,inspection,fabric,pixels;
 varying vec3 color;
 vec4 project(vec3 p,float strength,float seed,float node){
   float radius=length(p);
   vec3 q=p+vec3(.18,.32,.11)*sin(p.zxy*.53+clock*.21)*smoothstep(.0,3.,radius);
   vec4 view=modelViewMatrix*vec4(q,1.);
   float z=-view.z;
   float depth=smoothstep(.5,3.,z)*(1.-smoothstep(13.,47.,z));
   float phase=radius*.089-clock*.147;
   float front=cos(6.283185*phase);
   float pulse=pow(.5+.5*front,17.);
   float sub=.72+.28*cos(9.42*seed+clock*.61);
   vec3 ice=mix(vec3(.32,.63,.81),vec3(.79,.91,1.),seed);
   color=mix(ice,vec3(1.,.79,.52),pulse*.72);
   color*=strength*(.235+1.24*pulse+.16*sub)*depth;
   color*=mix(.035+.026*fabric,1.,shadow)*(1.-.79*approach);
   color+=node*vec3(.11,.14,.16)*depth*(.43+.83*shadow)*(1.-approach*.65);
   color*=inspection;
   return projectionMatrix*view;
 }
`;function Z(e,t){let{lines:n,sparks:r}=Je(),i=new l(n,new R({...qe,uniforms:t,vertexShader:Ye+`attribute vec2 ribbon;void main(){
     gl_Position=project(position,ribbon.x,ribbon.y,0.);
     color*=.55;
   }`,fragmentShader:`varying vec3 color;void main(){gl_FragColor=vec4(color,1.);}`})),a=new z(r,new R({...qe,uniforms:t,vertexShader:Ye+`
   attribute vec4 ribbon;varying float core;
   void main(){
     core=ribbon.w;
     gl_Position=project(position,ribbon.x,ribbon.y,core);
     float near=clamp(12./max(gl_Position.w,.5),.72,2.);
     gl_PointSize=(1.17+2.21*ribbon.z+core*(29.+17.*shadow))*pixels*near;
     color*=.34+core*4.7;
   }`,fragmentShader:`
   varying vec3 color;varying float core;
   void main(){
     vec2 p=2.*gl_PointCoord-1.;
     float d=length(p);
     float beam=.78*exp(-46.*d)+.21*exp(-10.*d)+.047*exp(-3.*d);
     beam+=.065*exp(-98.*abs(p.y)-4.*abs(p.x));
     float light=mix(exp(-4.6*d*d),beam,core);
     gl_FragColor=vec4(color*light*(1.-smoothstep(.7,1.,d)),1.);
   }`}));return e.add(i,a),{update(e){let n=t.shadow.value>.003;i.visible=t.inspection.value>1e-5&&(n||!e&&t.approach.value<.98),a.visible=t.inspection.value>1e-5&&(n||!e),i.rotation.y=a.rotation.y=t.clock.value*.008}}}var Xe={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function Ze(){let e=K(3381),t=document.createElement(`canvas`);t.width=1024,t.height=2048;let n=t.getContext(`2d`,{alpha:!1});n.fillStyle=`black`,n.fillRect(0,0,t.width,t.height),n.textAlign=`center`,n.textBaseline=`middle`,n.font=`500 25px Consolas, monospace`,n.fillStyle=`#fff`;for(let t=0;t<32;t++)for(let r=0;r<64;r++){let i=t*32+16,a=r*32+16;if(!(e()<.12)){if(e()<.13){let t=2+Math.floor(e()*4);for(let r=0;r<t;r++)n.fillRect(i-5+e()*3,a-7+r*4.1,3+e()*9,1.45)}else n.fillText(`0123456789010101980713+=<>:±÷×`[Math.floor(e()*30)],i,a)}}let r=new W(t);return r.wrapS=r.wrapT=ie,r}function Qe(e,n){let r=Ze(),i=K(800),a=new Float32Array(1240),o=new Float32Array(930);for(let e=0;e<310;e++){let t=X*i(),n=5.2+19*i(),r=n*Math.cos(t),s=n*Math.sin(t);o.set([r,(i()-.5)*21,s],e*3),a.set([i(),i(),i(),i()],e*4)}let s=new P,l=new U(1,1,1,16);s.index=l.index,s.attributes=l.attributes,s.setAttribute(`origin`,new t(o,3)),s.setAttribute(`seed`,new t(a,4));let u=new R({...Xe,side:2,uniforms:{...n,types:q(r)},vertexShader:`
      uniform float clock,fabric,shadow,approach,inspection;
      attribute vec3 origin;
      attribute vec4 seed;
      varying vec2 glyph;
      varying vec3 mask;
      void main(){
        vec3 p=origin;
        float t=clock*(.26+.74*seed.y);
        float stepSize=.145+.17*seed.z;
        float shift=position.y*24.*stepSize;
        p.y+=shift+.23*sin(.24*t+61.*seed.z);
        vec2 radial=normalize(p.xz);
        float fall=exp(-.13*abs(p.y));
        p.xz-=radial*fall*(1.2+1.7*seed.z);
        p.xz+=vec2(-radial.y,radial.x)*(.53*sin(p.y*.41+t*.13+seed.z)+.38*fall);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        vec2 right=normalize(vec2(viewMatrix[1].y,-viewMatrix[1].x));
        eye.xy+=right*position.x*stepSize;
        gl_Position=projectionMatrix*eye;
        float z=-eye.z;
        vec2 ndc=gl_Position.xy/max(.1,z);
        float peripheral=smoothstep(.18,.77,length(ndc));
        float vis=smoothstep(.86,4.2,z)*(1.-smoothstep(24.,46.,z));
        float lum=(.44+.56*pow(seed.w,3.))*(.079+.94*peripheral);
        float wave=.5+.5*cos(6.283185*(uv.y*.67+.26*t+seed.x));
        float pulse=exp(-wave*9.6)+.58*exp(-wave*54.);
        float edge=smoothstep(.0,.16,uv.y)*(1.-smoothstep(.76,1.,uv.y));
        float gain=1.49-.22*fabric-.79*shadow+.18*(1.-inspection);
        float near=1.-smoothstep(2.,6.8,z);
        mask=vec3(vis*lum*edge*max(.18,gain)*(1.-approach*.63),pulse,near);
        glyph=vec2((floor(seed.x*32.)+uv.x)/32.,uv.y*.375+seed.y+clock*(.023+.083*seed.w));
      }
    `,fragmentShader:`
      uniform sampler2D types;
      varying vec2 glyph;
      varying vec3 mask;
      void main(){
        float digit=texture2D(types,glyph,mask.z*1.5).r;
        float pulse=.29+.93*mask.y;
        vec3 tint=mix(vec3(.63,.76,.82),vec3(1.,.93,.78),.67*mask.y);
        gl_FragColor=vec4(tint*digit*mask.x*pulse,1.);
      }
    `});u.forceSinglePass=!0;let d=new c(s,u);return d.frustumCulled=!1,d.renderOrder=4,e.add(d),{pattern:r,update(e){s.instanceCount=e?185:310},dispose(){r.dispose()}}}function $e(e,t){let n=new U(91,91,110,110),r=new R({...Xe,uniforms:t,side:2,vertexShader:`
     uniform float clock,shadow;
     varying vec2 chart;varying vec3 world;
     void main(){
       chart=position.xy;
       float r=length(chart);
       float a=atan(chart.y,chart.x);
       float curve=sin(chart.x*.36+clock*.072)*cos(chart.y*.28-clock*.068);
       float dip=6.7/(.42+r*.44);
       float y=-.7-dip+curve*(.72+.44*shadow)+.38*sin(2.*a+.77*r-.21*clock);
       vec2 p=chart*mat2(cos(y*.052),sin(y*.052),-sin(y*.052),cos(y*.052));
       world=vec3(p.x,y,p.y);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
     }
   `,fragmentShader:`
     varying vec2 chart;varying vec3 world;
     uniform float clock,fabric,shadow,approach;
     float strands(vec2 st,float width){
        vec2 footprint=max(fwidth(st),vec2(.0001));
        vec2 d=abs(fract(st+.5)-.5)/footprint;
        vec2 h=(1.-smoothstep(vec2(.0),vec2(width),d))*(1.-smoothstep(vec2(.096),vec2(.88),footprint));
        return max(h.x,h.y);
     }
     void main(){
        float d=length(chart);
        float grid=strands(chart*2.,.89)*.32+strands(chart*.5,1.1)*.68;
        float turn=fract(.064*d-.056*clock+.5)-.5;
        float hot=exp(-59.*turn*turn)*.55+.58;
        float iso=exp(-1.18*abs(d-7.6));
        float val=hot*grid*(.139+.108*iso)*smoothstep(2.8,6.7,d)*(1.-smoothstep(15.,37.,d));
        val*=.92*(1.-.53*fabric)*(1.-.55*shadow)*(1.-.91*approach);
        gl_FragColor=vec4(vec3(.60,.77,.83)*val,1.);
     }
   `});r.forceSinglePass=!0;let i=new c(n,r);i.renderOrder=-5,e.add(i)}function et(e,t){let n=[],r=[];function i(e,t,i,a,o,s=0){r.push(e*Math.cos(t),s,e*Math.sin(t),a*Math.cos(i),s,a*Math.sin(i)),n.push(o,t,o,i)}for(let[e,t]of[[5.71,.59],[5.78,.27],[5.94,.31],[6.28,.43],[8.45,.095]])for(let n=0;n<750;n++){let r=X*n/750,a=X*(n+1)/750;e===5.94&&n%4>1||e===6.28&&Math.cos(r*5)<-.48||i(e,r,a,e,t)}for(let e=0;e<360;e++){let t=e/360*X,n=e%30==0,r=e%5==0;i(5.81,t,t,5.81+(n?.34:r?.144:.047),n?.99:r?.82:.48),n&&(i(5.58,t,t,2.95,.074),i(6.23,t-.018,t+.018,6.23,.7),i(6.23,t-.018,t,6.35,.7),i(6.23,t+.018,t,6.35,.7))}let a=new O;a.setAttribute(`position`,new y(r,3)),a.setAttribute(`lumen`,new y(n,2));let o=new R({...Xe,uniforms:t,vertexShader:`
      attribute vec2 lumen;
      uniform float clock,fabric,approach,shadow;
      varying vec3 light;
      void main(){
        float blaze=pow(max(0.,cos(lumen.y*3.+clock*.27)),8.);
        light=mix(vec3(.54,.69,.77),vec3(1.,.92,.68),blaze);
        light*=lumen.x*(.53+.74*blaze)*(1.-.53*fabric)*(1.-smoothstep(.0,.62,approach))*(1.-.92*shadow);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`varying vec3 light;void main(){gl_FragColor=vec4(light,1.);}`}),s=new l(a,o);return s.renderOrder=2,e.add(s),()=>{s.visible=t.approach.value<.63,s.rotation.y=-.034*t.clock.value}}function tt(e,t){let n=Qe(e,t);$e(e,t);let r=et(e,t);return{digits:n.pattern,update(e){n.update(e),r()},dispose:n.dispose}}var nt=6.7,rt=e=>3.94*Math.log(.165+e)+.18*Math.sin(10*e+1)-.4,it=`
 uniform sampler2D mist;
 uniform float approach,clock,shadow,inspection;
 varying vec2 p;
 void main(){
   float r=length(p);
   if(r>1.)discard;
   float theta=atan(p.y,p.x);
   float bend=theta-(3.94*log(.165+r)+.18*sin(10.*r+1.)-.4);
   vec3 a=texture2D(mist,p*.83+.57).rgb-.5;
   vec3 b=texture2D(mist,mat2(.76,.65,-.65,.76)*p*2.36+.32*a.yz+.32).rgb-.5;
   vec3 c=texture2D(mist,mat2(.44,.90,-.90,.44)*p*6.17+.21*b.xy+.007*sin(clock*.11)).rgb-.5;
   vec3 d=texture2D(mist,mat2(.89,.46,-.46,.89)*p*21.52+.29*c.yz).rgb-.5;
   float fine=texture2D(mist,mat2(.81,-.586,.586,.81)*p*65.+d.xy*.38).b-.5;
   
   float warp=bend+.69*b.x+.94*c.y+.4*d.x+.12*fine;
   float dust=clamp(.51+.74*a.z+1.42*b.z+.98*c.x+1.33*d.z+.78*fine,0.,1.28);
   float knots=clamp(.33+1.8*b.y+1.07*d.y+1.1*fine,0.,1.);
   float ridge=pow(.5+.5*cos(2.*warp),8.);
   float cloud=pow(.5+.5*cos(2.*bend-.24),4.);
   float wake=pow(.5+.5*cos(4.*warp+.11-1.07*a.z),7.);
   float lane=pow(.5+.5*cos(2.*warp+.46+c.z*1.7),42.);
   float gully=pow(.5+.5*cos(4.*warp-1.1+d.z*.75),65.);
   float veil=1.-.94*lane-.24*gully;
   float arms=(ridge*.56+cloud*.24+wake*.21+.16)*clamp(veil,.034,1.);
   float envelope=smoothstep(.019,.21,r)*(1.-smoothstep(.48,.95,r+.13*b.x+.11*d.x));
   vec3 tint=mix(vec3(.95,.8,.61),vec3(.59,.78,.94),smoothstep(.08,.64,r+a.r+b.b));
   tint+=vec3(.34,.075,.15)*knots*knots;
   vec3 light=tint*arms*envelope*(.21+1.55*dust*dust)*(.93+.54*d.y);
   vec3 pearl=vec3(1.,.89,.69);
   light+=pearl*(.42+.48*b.z)*exp(-5.3*r)*(1.-.57*lane);
   light+=mix(pearl,vec3(1.),.26)*(.79*exp(-18.*r)+1.3*exp(-47.*r));
   light*=1.-smoothstep(.84,.99,r);
   gl_FragColor=vec4(light*(1.-.81*shadow)*(.99-.19*approach)*inspection,1.);
 }
`;function at(e){let t=K(15870),n=new Float32Array(e*3),r=new Float32Array(e*4),i=()=>t()+t()+t()-1.5,a=[];for(let e=0;e<171;e++){let n=.127+.64*t();a.push({r:n,off:e%2*Math.PI+i()*.38,color:t()})}for(let o=0;o<e;o++){let s=t(),c=t(),l,u,d,f=t();if(s<.114)l=.22*t()**.86,u=X*t(),d=i()*(.104-l*.32),f=t()*.46;else if(s<.42)l=.032+.89*t()**.69,u=X*t(),d=i()*(.023+.031*l);else if(s<.83)l=.037+.87*t()**.83,u=rt(l)+o%2*Math.PI+i()*(.22+.078/(l+.08))+.061,d=i()*(.013+.04*l),f=.42+.58*t();else{let e=a[o%a.length];l=e.r+i()*.043,u=rt(l)+e.off+.081*i(),d=i()*.022,f=e.color}let p=l*Math.cos(u),m=l*Math.sin(u);n[3*o]=nt*p,n[3*o+1]=nt*(d+.022*l*l*Math.sin(3*u)),n[3*o+2]=nt*m,r[4*o]=c,r[4*o+1]=f,r[4*o+2]=t(),r[4*o+3]=o/e}let o=new O;return o.setAttribute(`position`,new V(n,3)),o.setAttribute(`seed`,new V(r,4)),o}var ot={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function st(e,t){let n=new i;e.add(n);let r=new c(new U(nt*2,nt*2),new R({...ot,uniforms:t,vertexShader:`
    varying vec2 p;
    void main(){p=vec2(uv.x,1.-uv.y)*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `,fragmentShader:it}));r.rotation.x=-Math.PI/2,r.renderOrder=-3,n.add(r);let a=93500,o=new z(at(a),new R({...ot,uniforms:t,vertexShader:`
    attribute vec4 seed;
    uniform float pixels,approach,shadow,clock,inspection;
    varying vec3 chroma;
    varying float near,flare;
    void main(){
      vec4 view=modelViewMatrix*vec4(position,1.);
      float r=length(position.xz)/6.7;
      float z=-view.z;
      float rare=pow(seed.x,19.);
      float grand=pow(seed.x,195.);
      float visibility=(1.-smoothstep(.64,.96,r))*smoothstep(.014,.084,r)*smoothstep(.08,.73,z);
      float fades=1.-smoothstep(.49+.5*approach,.665+.45*approach,seed.w);
      vec3 c=mix(vec3(1.,.73,.52),vec3(.59,.83,1.),seed.y);
      c=mix(c,vec3(.86,.91,.98),.41-.21*approach);
      float shimmer=.89+.11*sin(43.3*seed.z+clock*(.8+seed.z));
      chroma=c*(.061+.27*seed.z*seed.z+.68*rare+.56*grand)*visibility*fades*shimmer*(1.-.74*shadow);
      chroma*=inspection*(.94-.51*smoothstep(.44,1.,seed.w));
      near=clamp(10./max(.3,z),.67,6.);
      flare=grand;
      gl_PointSize=max(1.,pixels*(1.26+.78*rare+6.1*grand)*sqrt(near));
      gl_Position=projectionMatrix*view;
    }
   `,fragmentShader:`
    varying vec3 chroma;varying float near,flare;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float d=dot(q,q),r=sqrt(d);
      float sun=exp(-d*(4.+flare*16.));
      float bloom=flare*(.45*exp(-2.9*r)+.22*exp(-22.*min(abs(q.x),abs(q.y))));
      gl_FragColor=vec4(chroma*(sun+bloom)*(1.-smoothstep(.82,1.,r)),1.);
    }
   `}));o.renderOrder=-2,n.add(o);let s=new c(new U(1,1),new R({...ot,uniforms:t,vertexShader:`
   varying vec2 p;uniform float approach;
   void main(){
      vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);
      p=uv-.5;c.xy+=p*vec2(6.,3.)*(1.-.69*approach);
      gl_Position=projectionMatrix*c;
   }`,fragmentShader:`
   varying vec2 p;uniform float shadow,inspection;
   void main(){
      vec2 a=abs(p);float r=length(p*vec2(2.,1.));
      float light=.8*exp(-r*12.)+.36*exp(-a.y*541.-a.x*6.)+1.36*exp(-r*74.);
      gl_FragColor=vec4(mix(vec3(1.,.91,.74),vec3(.67,.85,1.),shadow)*light*inspection*(1.-smoothstep(.25,.49,r)),1.);
   }`}));return s.renderOrder=-1,n.add(s),{update(e){n.visible=t.inspection.value>1e-5,n.rotation.y=.14+t.clock.value*.011,o.geometry.setDrawRange(0,Math.min(a,Math.ceil(a*(e?.42:.681+t.approach.value*.34))))}}}function ct(t={}){let n=new ne,i=new e(49,1,.035,155);n.background=new M(0);let a={mist:q(Ee()),pixels:q(1),clock:q(0),inspection:q(0),fabric:q(0),approach:q(0),shadow:q(0)},o=st(n,a),s=tt(n,a),c=Z(n,a),l=Ke(n,a),u=e=>r.clamp(e,0,1),d=!1;n.onBeforeRender=e=>{let t=e.getRenderTarget()?.height||e.domElement.height;a.pixels.value=r.clamp(t/820,.7,1.85)};function f({time:e=0,aspect:n=1,px:f=0,py:p=0,peel:m=0,depth:h=0,dark:g=0,travel:_=0,focus:v=0,low:y=!1}={}){if(d)return;let b=i.aspect=Math.max(.16,n),x=u(v),S=u(h),C=u(g),w=X*(_-Math.floor(_)),T=t.reduced?0:e,E=y||t.quality===`performance`||t.fx===`low`;a.clock.value=T,a.approach.value=x,a.shadow.value=C,a.fabric.value=S,a.inspection.value=r.smoothstep(Math.max(m,C,S,x),0,.19);let D=w+.12*f+.052*Math.sin(T*.14)+.64*S+x*.69,O=.66-.12*S+.08*p+.18*Math.sin(w)+.021*Math.sin(T*.18),k=r.lerp(O,.135+.032*p+.047*Math.sin(w),x),A=Math.max(1,1.12/b**.86),j=r.lerp((13.7-2.1*S+1.05*C)*A,3.16,x),M=j*Math.cos(k);i.position.set(Math.sin(D)*M,Math.sin(k)*j,Math.cos(D)*M),i.up.set(0,1,0),i.lookAt(0,-.22*x,0),i.rotateZ(-.28+.13*C-.19*S+.17*x+.038*f),i.fov=49+x*20+C*4,i.updateProjectionMatrix(),i.updateMatrixWorld(),o.update(E),s.update(E),c.update(E),l.update(i,E)}return f(),{scene:n,camera:i,digits:s.digits,update:f,dispose(){d||(d=!0,n.onBeforeRender=()=>{},s.dispose(),a.mist.value.dispose(),ye(n),n.clear())}}}var lt=`
uniform sampler2D gas;
uniform float epoch,turns,latitude,spinAngle;
const float TAU_B=6.2831853;

vec2 advanceRay(vec2 ray,float angle){
  float dt=angle/12.;
  vec2 cs=vec2(cos(dt),sin(dt));
  for(int i=0;i<12;i++){
    ray.y+=.75*dt*ray.x*ray.x;
    ray=vec2(dot(cs,ray),ray.y*cs.x-ray.x*cs.y);
    ray.x=min(ray.x,2.);
    ray.y=min(3.,ray.y+.75*dt*ray.x*ray.x);
  }
  return ray;
}
float cloud(vec2 st){return texture2D(gas,st).r;}
float filamentMap(vec2 st){
  // The disk wraps at ±pi. Estimate gradients before sampling so that
  // the mip level remains continuous at the polar seam.
  vec2 dx=dFdx(st),dy=dFdy(st);
  dx.x-=round(dx.x);dy.x-=round(dy.x);
  return textureGrad(gas,st,dx,dy).r;
}
vec3 dustSky(vec2 p){
  vec2 drift=vec2(.03*turns,.0);
  p+=drift;
  vec2 n=texture2D(gas,p*.14+.13).gb-.5;
  vec2 st=p+vec2(.14,-.18)*n;
  float dust=cloud(.28*st+.07)*.51+cloud(st*.61)*.28+cloud(st*1.38)*.145+cloud(st*3.9)*.065;
  float band=exp(-abs(p.y-.12*p.x-.26*n.x+.21)*3.3);
  vec3 nebula=mix(vec3(.098,.157,.237),vec3(.47,.206,.122),smoothstep(.35,.95,dust));
  nebula*=max(0.,dust-.31)*(band*1.38+.29);
  float stars=0.;
  for(int i=0;i<3;i++){
    vec2 q=p*(73.+float(i)*87.)+27.15*float(i);
    vec2 h=fract(sin(mod(vec2(dot(floor(q),vec2(13.5,1.38)),dot(floor(q),vec2(9.43,44.7))),337.))*1837.392);
    vec2 d=fract(q)-.16-h*.68;
    float light=pow(max(.0,h.x),28.);
    stars+=light*(.27-.067*float(i))*exp(-dot(d,d)*134.);
  }
  return vec3(.009,.013,.019)+nebula+stars*vec3(.87,.94,1.);
}

vec4 radiance(float r,vec2 dir,float side,float level){
  float inner=smoothstep(2.58,3.38,r);
  float outer=1.-smoothstep(4.,20.,r);
  float radius=max(r,2.);
  vec2 uv=normalize(vec2(dir.x,dir.y/max(.044,latitude)))*side;
  float phi=atan(uv.y,uv.x)/TAU_B;
  float speed=turns*.093*pow(3./radius,1.44);
  // Crossing the angular seam is continuous because every texture has
  // repeating integer harmonics in its first coordinate.
  float a=phi-speed;
  float u=log(radius)*.57;
  vec2 st=vec2(a,u);
  float draft=filamentMap(st*vec2(1.,2.15))-.5;
  float v=u+.012*draft+.002*sin(18.85*a+2.*u);
  float gran=filamentMap(vec2(a,v*1.7));
  float filament=filamentMap(vec2(2.*a,v*5.3));
  float lace=filamentMap(vec2(5.*a,v*13.7));
  float density=.28+.49*gran+.34*filament+.25*lace;
  float threads=.64+.36*sin(v*561.+9.*gran+3.*lace)*(1.-smoothstep(.002,.006,fwidth(v)));
  float drift=.80+.37*threads+.24*filamentMap(vec2(a*3.,v*7.));
  float radial=inner*outer*pow(3.65/radius,1.62);
  float hotSide=clamp(.48-.51*dir.x,.0,1.);
  float doppler=.54+1.15*hotSide*hotSide;
  float intensity=radial*drift*density*density*doppler;
  float heat=clamp(pow(3.5/radius,.68)*(.76+.23*hotSide)+.24*(density-.9),0.,1.);
  vec3 rgb=mix(vec3(.69,.23,.104),vec3(1.,.59,.298),smoothstep(.11,.76,heat));
  rgb=mix(rgb,vec3(1.,.96,.835),smoothstep(.62,1.05,heat));
  vec3 light=rgb*intensity*level;
  return vec4(light,inner*outer*(.56+.35*heat));
}
vec3 hole(vec2 q,vec2 sourceUV,vec2 centre,float radius,vec2 axis,float distant){
  vec2 p=mat2(cos(spinAngle),-sin(spinAngle),sin(spinAngle),cos(spinAngle))*q;
  float rr=max(length(p),.0005);
  vec2 dir=p/rr;
  float b=rr*2.59808;
  float deflect=.78/max(.16,rr)-.8*log(max(.0002,1.-1./rr));
  vec2 st=vec2(sin(deflect),cos(deflect));
  vec2 source=q*radius*2.35+q/rr*(st.x*.368+.055*deflect);
  vec3 bg=dustSky(source+vec2(.022*turns,.035*latitude));
  if(distant>.0){
    vec2 bent=sourceUV+q/rr*radius*(.38*st.x+.1*deflect)/axis;
    bg=mix(bg,texture2D(starscape,clamp(bent,.001,.999)).rgb,distant);
  }
  float shadow=smoothstep(1.001,1.017,rr);
  vec3 light=bg*shadow;
  if(rr>.16){
    float theta=atan(latitude,-dir.y);
    vec2 first=advanceRay(vec2(0.,1./b),theta);
    if(first.x>.045&&first.x<.52){
      vec4 layer=radiance(1./first.x,dir,1.,1.64);
      light=light*(1.-layer.w)+layer.rgb;
    }
    if(rr>.97&&rr<2.26){
      vec2 second=advanceRay(first,3.141593);
      if(second.x>.045&&second.x<.49&&rr>1.){
         vec4 layer=radiance(1./second.x,dir,-1.,1.14);
         light+=layer.rgb*.86;
      }
    }
  }
  float rr1=abs(rr-1.015);
  float front=exp(-abs(p.y+.22)*2.3);
  float arc=pow(max(0.,1.-.5*(dir.x+1.)),1.65);
  float ring=(exp(-rr1*164.)*.83+exp(-rr1*27.)*.26+exp(-rr1*5.)*.080);
  light+=vec3(1.,.68,.408)*ring*(.41+arc+front*.27);
  float halo=exp(-abs(rr-1.24)*1.8)*(.079+.14*arc)*smoothstep(.84,1.38,rr);
  light+=vec3(1.,.5,.259)*halo;
  light+=vec3(.35,.144,.054)*exp(-abs(p.y+.35)*2.2-abs(p.x+.96)*.45)*smoothstep(.71,1.04,rr+front*.28);
  vec3 outputLight=1.-exp(-light*1.32);
  return outputLight;
}
`;function ut(){let e=new Uint8Array(1048576),t=931742,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=new Float32Array(262144),i=[.4,.25,.155,.104,.06,.031];for(let e=0;e<6;e++){let t=8<<e,a=t-1,o=Float32Array.from({length:t**2},n);for(let n=0;n<512;n++){let s=n*t/512,c=s|0,l=s-c,u=l*l*(3-2*l),d=c*t,f=(c+1&a)*t;for(let s=0;s<512;s++){let c=s*t/512,l=c|0,p=l+1&a,m=c-l,h=m*m*(3-2*m),g=o[d+l]*(1-h)+o[d+p]*h,_=o[f+l]*(1-h)+o[f+p]*h;r[s+n*512]+=i[e]*(g+(_-g)*u)}}}for(let t=0;t<262144;t++)e[4*t]=Math.max(0,Math.min(255,Math.round(127.5+(r[t]-.5)*367))),e[4*t+1]=255*r[(t+111333)%262144],e[4*t+2]=255*r[(t+82476)%262144],e[4*t+3]=255*n();return e}var dt=`
varying vec2 v;
uniform sampler2D starscape,structure;
uniform vec2 diskCentre,hand;
uniform vec4 chrono;
uniform sampler2D inscriptions;
uniform float horizon,ratio,diskSize,portal,folding,exterior,peel,veilLevel,echo;
`+Se+lt+`
float scratch(vec2 p){
  vec2 k=floor(p);
  float d=1.,e=1.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 cell=k+vec2(i,j);
    vec2 jitter=texture2D(gas,(cell+.5)/512.).ga;
    vec2 rel=cell+.12+.78*jitter-p;
    float dist=dot(rel,rel);
    e=min(e,max(d,dist));d=min(d,dist);
  }
  return sqrt(e)-sqrt(d);
}
// Re-use the physical Matrix's mipmapped typesheet. Polar projection lets each
// strand accelerate outwards along the light cone without a screen-space wipe.
float sequence(float angle,float depth,float lanes,float drift,float seed){
  float col=(angle/TAU_B+.5)*lanes;
  float id=floor(col);
  vec3 salt=texture2D(gas,(vec2(id,seed)+.5)/512.).rgb;
  float speed=.4+.8*salt.z;
  float wall=depth*lanes*.123-drift*speed;
  float line=wall+salt.y*124.;
  float digit=texture2D(inscriptions,vec2((floor(salt.x*32.)+fract(col))/32.,line/64.)).r;
  float head=fract(.047*line);
  float trail=smoothstep(.09,.58,head)*(1.-smoothstep(.95,1.,head));
  return digit*trail*(.32+.81*smoothstep(.82,.96,head))*smoothstep(.36,.84,salt.y);
}
void main(){
  vec2 axis=vec2(ratio,1.);
  vec2 c=v-.5;
  vec2 warp=vec2(.0),split=vec2(0.);
  if(exterior>.001||portal>.001)waterBend(v,warp,split);
  vec2 uv=v+.5*warp;
  vec2 rel=(uv-diskCentre)*axis;
  float r=length(rel);
  float tunnel=folding;
  float sweep=portal;
  vec2 q=(uv-.5)*axis;
  float rho=max(.0005,length(q));
  float angle=atan(q.y,q.x);
  if(tunnel>.001){
    float theta=tunnel*(.46+.74*exp(-rho*3.));
    q=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*q;
  }
  vec2 inner=.5+q/axis*(1.-tunnel*(.31+.76*exp(-rho*2.2)));
  vec2 fieldUV=inner;
  float signalLight=0.;
  if(echo>0.&&echo<4.8){
    float s=echo/4.8;
    float wave=rho-1.18*(1.-exp(-2.35*s));
    float amp=(1.-s)*smoothstep(.0,.08,s);
    signalLight=amp*(exp(-31.*abs(wave))+.34*exp(-48.*abs(wave+.061)));
    fieldUV-=q*signalLight*.105;
    uv-=q*signalLight*.017;
  }
  vec2 cut=(v-hand)*axis;
  float cutRadius=length(cut);
  float mask=0.,filament=0.,fissure=0.,heat=0.;
  vec2 normal=vec2(0.);
  if(peel>.0005){
    vec2 ink=cut*mat2(.74,.25,-.51,1.21);
    float a=atan(ink.y,ink.x);
    float dist=length(ink);
    vec2 turbulence=texture2D(gas,ink*.51+.022*epoch).gb-.5;
    float grain=cloud(ink*.81+.12*turbulence-.015*epoch)-.5;
    float ray=cloud(vec2(a/TAU_B+epoch*.014,dist*.15))-.5;
    float size=peel*(.45+.13*min(2.,ratio));
    float wound=dist-size*(1.+.8*ray+.39*grain+.078*sin(a*5.+epoch*.62));
    float lip=exp(-abs(wound)*31.);
    float life=smoothstep(.0,.27,peel);
    mask=(1.-smoothstep(-.018,.017,wound))*life;
    normal=(cut/max(.02,cutRadius)+turbulence*.64)*life;
    float edge=1.-smoothstep(.0,.265,abs(wound));
    if(edge>.001){
      float shard=scratch(ink*7.5+turbulence*.22);
      float sharp=1.-smoothstep(.001,.019,shard);
      fissure=sharp*edge*life*(.4+.6*grain);
      mask=max(mask,fissure);
      uv+=normal*(.019*edge+lip*.051+.021*fissure);
      fieldUV-=normal*(.013+.029*edge);
    }
    heat=lip*life;
    filament=exp(-abs(wound+.009)*220.)*life;
  }
  float drive=chrono.x;
  float rim=smoothstep(.075,.625,length(c));
  float pulse=0.;
  if(drive>.001){
     // Expand and twist actual starlight. Pin the centre and limit displacement
     // at the outer border so the panorama never samples beyond its edge.
     float bell=sin(chrono.y*3.6-rho*8.);
     pulse=exp(-19.*abs(rho-.18-.54*chrono.z))*chrono.z;
     float twist=drive*(.024*bell+.01*chrono.z)*rim;
     mat2 wind=mat2(cos(twist),sin(twist),-sin(twist),cos(twist));
     uv=.5+(wind*(uv-.5))*(1.-drive*(.076*rim+.038*pulse+.015*bell*rim));
  }
  vec3 outside=vec3(0.);
  if(portal<.999||peel>.001){
    if(exterior<.999)outside=texture2D(starscape,uv).rgb;
    if(diskSize>.0002){
      vec2 p=(uv-diskCentre)*axis/max(.0001,diskSize);
      float k=max(exterior,1.-smoothstep(3.38,5.45,length(p)));
      if(k>.001){
         vec3 bh=hole(p,uv,diskCentre,diskSize,axis,1.-exterior);
         outside=mix(outside,bh,k);
      }
    }
  }
  if(drive>.001||chrono.w>.005){
    float logR=log(rho+.018);
    float wave=sin(logR*2.3-chrono.y*.63+angle*3.);
    float helix=angle+.097*logR+.018*wave;
    if(drive>.001){
      vec2 d=(uv-.5)*drive*rim;
      vec3 trail=texture2D(starscape,uv-d*.025).rgb*.39+
                 texture2D(starscape,uv-d*.059).rgb*.28+
                 texture2D(starscape,uv-d*.101).rgb*.2+
                 texture2D(starscape,uv-d*.155).rgb*.13;
      vec3 glass=outside;
      glass.r=texture2D(starscape,uv-d*.0065).r;
      glass.b=texture2D(starscape,uv+d*.005).b;
      float skin=drive*rim*(1.-exterior);
      outside=mix(outside,glass,skin)+skin*(trail*.64-outside*.16);
      float a=helix/TAU_B;
      float level=logR*.075-chrono.y*.14;
      float beam=texture2D(gas,vec2(a,level)).a;
      float bank=cloud(vec2(7.*a,level));
      float flash=pow(max(0.,beam),5.)*smoothstep(.37,.73,bank);
      vec3 ice=mix(vec3(.31,.68,.96),vec3(.99,.7,.43),.5+.5*wave);
      outside+=ice*drive*(rim*(.026+.58*flash)+pulse*.095);
    }
    if(chrono.w>.005){
      float edge=smoothstep(.18,.44,length(c*vec2(1.12,.88)));
      float codes=sequence(helix,logR,236.,chrono.y*9.+epoch*1.65,28.);
      codes+=.46*sequence(helix-.19*logR,logR,408.,chrono.y*7.+epoch*1.1,302.);
      outside+=vec3(.81,.90,.96)*codes*edge*chrono.w*(.64+.61*rim);
    }
  }
  if(tunnel>.001){
    float spin=angle/TAU_B+.062*cos(5.*rho+epoch)+epoch*.026;
    float phase=log(rho+.035)*.335-epoch*1.12;
    float strand=cloud(vec2(spin*12.,phase*.22));
    float thread=texture2D(gas,vec2(spin,phase*.031)).a;
    float fleck=smoothstep(.54,.91,strand)*smoothstep(.43,.72,cloud(vec2(spin*8.,phase*2.)));
    float blaze=(.042+.30*fleck+.26*thread*thread*strand)*(1.-exp(-rho*11.));
    vec3 plasma=mix(vec3(1.,.54,.32),vec3(.65,.86,1.),sweep);
    outside+=plasma*tunnel*blaze;
    outside+=plasma*tunnel*.65*exp(-abs(rho-.29)*19.);
    outside+=vec3(.49,.61,.75)*tunnel*exp(-rho*6.);
  }
  vec3 grid=texture2D(structure,clamp(fieldUV,.001,.999)).rgb;
  if(peel>.005||tunnel>.01){
     vec2 shift=(.006*heat*normal+.01*q*tunnel)/axis;
     grid.r=texture2D(structure,fieldUV+shift).r;
     grid.b=texture2D(structure,fieldUV-shift).b;
  }
  // An optical fold at the antipode. Equal and opposite radial
  // projections return progressively smaller images of the same sky.
  if(horizon>.001){
    float scale=min(1.,ratio*1.14);
    vec2 n=q/scale;
    float d=max(.001,length(n));
    float rim=.317+.044*(1.-horizon);
    float distanceToRim=d-rim;
    float side=smoothstep(-.015,.051,distanceToRim);
    vec2 radial=n/d;
    float shadow=exp(-27.*abs(distanceToRim));
    vec2 inward=.5+n*(1.+.52*shadow)*scale/axis;
    float turn=log(1.+abs(distanceToRim)*7.)*.37;
    mat2 sw=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
    vec2 outward=.5-sw*radial*scale*rim*rim/(axis*d);
    vec3 mirrored=texture2D(structure,outward).rgb;
    float a=angle/TAU_B;
    vec2 arcAxis=vec2(fract(a+.5),log(1.+abs(distanceToRim)*81.));
    float strands=cloud(vec2(arcAxis.x*8.+.014*epoch,arcAxis.y*.23-.017*epoch));
    vec3 light=vec3(.83,.91,1.)*strands;
    vec3 folded=mix(texture2D(structure,inward).rgb,mirrored*.86,side);
    folded*=1.-.52*shadow;
    folded+=light*(.32*shadow+.5*exp(-420.*abs(distanceToRim))+.21*exp(-530.*abs(distanceToRim-.011)));
    grid=mix(grid,folded,horizon);
  }
  float edgeMask=smoothstep(.013,.283,dot(c,c));
  float hint=veilLevel*(.032+.32*edgeMask+.40*signalLight);
  if(diskSize>.001)hint*=smoothstep(.9,2.9,r/diskSize);
  outside+=grid*(hint+.43*chrono.w*rim);
  float inside=smoothstep(-.23,.17,sweep*1.57-.204-rho*.85);
  inside=max(inside,smoothstep(.72,1.,sweep));
  vec3 composite=mix(outside,grid,inside);
  if(peel>.001){
     vec3 other=inside>.5?outside:grid;
     composite=mix(composite,other,mask);
     composite+=vec3(.36,.59,.75)*heat*.32+vec3(.89,.95,.99)*filament*.74;
     composite+=fissure*vec3(.85,.94,1.);
  }
  composite+=signalLight*(vec3(.04,.063,.081)+grid*.85);
  composite+=tunnel*(1.-inside*.71)*vec3(.18,.24,.28)*exp(-rho*6.);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  composite+=max(exterior,inside)*(.022*(grain-.5));
  gl_FragColor=vec4(max(vec3(0.),composite),1.);
}
`,ft=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Q=e=>(e=ft(e),e*e*(3-2*e)),$=e=>({value:e}),pt=e=>e===`singularity`||e===`matrix`,mt={fall:5.9,escape:3.8,return:3.1,approach:2.9};function ht(e,t,r){let i=e.domElement,a=Ce(i),o=new se(ut(),512,512,E);o.magFilter=u,o.minFilter=_,o.generateMipmaps=!0,o.wrapS=o.wrapT=ie,o.needsUpdate=!0;let s=ct(t),l=new O,d=new se(new Uint8Array([0,0,0,255]),1,1,E);d.needsUpdate=!0,l.setAttribute(`position`,new y([-1,-1,0,3,-1,0,-1,3,0],3));let p={...a.uniforms,gas:$(o),starscape:$(d),structure:$(d),inscriptions:$(s.digits),chrono:$(new n),horizon:$(0),echo:$(-10),epoch:$(0),turns:$(0),latitude:$(.16),spinAngle:$(-.16),ratio:$(1),diskCentre:$(new m),diskSize:$(.25),hand:$(new m(.5,.5)),portal:$(0),folding:$(0),exterior:$(1),peel:$(0),veilLevel:$(1)},h=new R({uniforms:p,vertexShader:`varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:dt,depthWrite:!1,depthTest:!1,blending:0}),g=new c(l,h),v=new te;g.frustumCulled=!1;let b,x,S=``,C=``,w=0,T=0,D=0,k=!1,A=``,j=0,M=!1,ee=!1,N=0,P=0,F=0,I=0,L=0,z=.5,B=.5,ne=0,V=0,H=0,re=0,U=0,W=0,G=0,ae=0,oe=0,ce=0,le=0,ue=!0,de=!1,fe=-1,pe=0,me=!1,he=!1,ge=-1,_e=1,ve=!1,ye=()=>t.reduced||t.fx===`off`,be=()=>ye()||t.fast,K=-100,xe=()=>{M=!1,ee=!1,N=0};function q(e){let[t,n=``]=e.split(`/`),i=S;S=t,C=n,(i!==t||S===`singularity`)&&(ne=V=H=re=0,P=F=0),xe(),k=ye(),ge=-1,ve=pt(S),w=0,j=0,fe=-1,ue=!k,de=!1,ae=0,(C===`edge`||i!==`matrix`)&&(oe=ce=le=0),C===`galaxy`&&(ae=.89),A=be()?``:i===`singularity`&&S===`matrix`?`fall`:i===`matrix`&&S===`singularity`?`return`:i===`singularity`&&S===`system`?`escape`:i===`system`&&S===`singularity`?`approach`:``,k&&(W=+(C===`matter`),G=ae),A&&r.warp?.(mt[A],!1),r.liminal?.({mode:S,section:C,journey:A,progress:j,peel:0,travel:0,done:!1,running:ue,focus:G,signal:-1})}function J(){A&&(r.endWarp?.(),r.arrive?.()),A=``,j=1,w=Math.max(8,w)}function Se(e,t,n){e&&Number.isFinite(t)&&(z=.5+.5*t,B=.5+.5*n,N<.015&&p.hand.value.set(z,B)),M=e}function Y(e,t){U=Math.max(U,Math.min(1,Math.hypot(e-P,t-F)*8)),P=e,F=t,M&&(z=.5+.5*e,B=.5+.5*t)}function X(e,t){M||(S===`singularity`&&(V+=e*.0046,ne=ft(ne-t*.0023,-.123,.43)),S===`matrix`&&(C===`edge`?(ce=ft(ce-e/Math.max(250,innerWidth*.7)),ue=!1,de=!1):V-=e*46e-5,C===`galaxy`&&(ae=ft(ae-t*.002)),re=ft(re+t*.005,-1.2,1.2)))}function we(e){C===`edge`?(ce=ft(e),ue=!1,de=!1):C===`galaxy`?ae=ft(e):S===`singularity`&&(ae=ft(e,-.35,.94))}function Te(e){C===`edge`?we(ce+e*47e-5):S===`singularity`||C===`galaxy`?we(ae-e*75e-5):V+=e*67e-6}function Ee(e){e===`pin`&&(ee=!ee,z=.5,B=.5,p.hand.value.set(.5,.5)),e===`play`&&(de||ce>=.999?(ce=oe=0,de=!1,ue=!0):ue=!ue,k&&ue&&we(1)),e===`leave`&&(ee=!1,M=!1),e===`skip`&&J(),e===`ask`&&ge>=0&&(K=T,r.transmission?.(ge))}function De(e,n,{target:i,hit:a,motion:o,scaled:s,background:c,tempo:l}){k=ye(),be()&&A&&J();let u=Math.min(.063,e),d=(e,t,n)=>k?t:e+(t-e)*-Math.expm1(-n*u);w+=u,T+=u,A&&(j=ft(w/mt[A]),j>=1&&(A=``,w=Math.max(4.21,w),r.arrive?.(),r.endWarp?.()));let f=Q(j),m=A?Math.sin(j*Math.PI):0,h=+(S===`matrix`),g=+!!ve,_=0;A===`fall`?(h=Q((j-.46)/.45),_=Q(j/.68)*4.1):A===`return`?(h=1-Q(j/.71),_=(1-Q((j-.13)/.87))*3.3):A===`approach`?g=f:A===`escape`&&(g=1-f);let v=(M||ee)&&!A;N=d(N,+v,v?3.4:5.8),N<8e-4&&(N=0),p.hand.value.x=d(p.hand.value.x,z,19),p.hand.value.y=d(p.hand.value.y,B,19),U*=Math.exp(-u*6),I=d(I,P,4.4),L=d(L,F,4.4),H=d(H,V,5.3),W=d(W,+(C===`matter`),2.4);let y=A===`fall`?Q((j-.66)/.34):1;G=d(G,C===`galaxy`?ae*y:0,1.65),C===`edge`?(ue&&!k&&!A&&(ce=Math.min(1,ce+u/14),ce>=1&&(ue=!1)),oe=d(oe,ce,6.2),ce>=1&&oe>.996&&(oe=1,de=!0)):oe=d(oe,S===`matrix`?H:0,3.7),le=d(le,S===`singularity`?ae:0,4.1);let b=n<.82,x=l&&!k&&!A&&!c&&S===`system`,E=x?l.force:0,O=x&&l.matrix!==`off`?l.matrix===`on`?1:E:0;x&&(pe+=u*Math.tanh((l.velocity||0)/54));let te=A===`approach`?m*m:0;p.chrono.value.set(E+.88*te,pe,l?Math.sin(Math.PI*l.phase):0,x?d(p.chrono.value.w,O,6):te);let R=(.244+.02*U*.055)*Math.min(1,n*1.16),re=S===`singularity`&&!A&&!be()?1-Q(w/4.2):0,ie=R*(1+_+.87*re+le*.66),se=(b?.51:.567)+.019*I,fe=(b?.57:.543)+L*.018;p.diskCentre.value.set(.5+(se-.5)*g,.5+(fe-.5)*g),p.diskSize.value=ie*g,p.exterior.value=Q(g),p.portal.value=h,p.peel.value=N,p.folding.value=A===`fall`||A===`return`?m*m:0,_e=A===`fall`?1-1.87*Q(j/.62):1-.65*N,D+=u*_e,p.horizon.value=S===`matrix`&&C===`edge`?Math.sin(Math.PI*oe)**2:0,p.epoch.value=T,p.turns.value=D,p.ratio.value=n,p.spinAngle.value=-.123+.066*I+.037*Math.sin(T*.138)+.076*re+H*+(S===`singularity`)+m*m*.48,p.latitude.value=ft(.154+ne+.074*L+.026*Math.sin(T*.19)+re*.085,.047,.71),p.veilLevel.value=k||c?0:1,he=s<.85||t.quality===`balanced`||t.quality===`performance`||t.fx===`low`||innerWidth<650,me=ve||!!A||N>.001||!k&&!c;let xe=ft(g*(1-h)*(.62+.24*le)+E*.21+m*.64),q=A?-1:S===`singularity`?0:S===`matrix`?C===`edge`?2:1:N>.54?0:-1;return q!==ge&&(ge=q,ge>=0&&(K=T,r.transmission?.(ge))),p.echo.value=k?-10:T-K,r.spatial?.({world:i,hover:a,x:I,y:L,speed:Math.min(1,U+o+m*.57),gravity:xe,peel:N,depth:h,rate:ft(_e),quiet:k}),r.liminal?.({mode:S,section:C,journey:A,progress:j,peel:N,pin:ee,travel:oe,done:de,running:ue,focus:G,signal:ge}),ve}function Oe(e,t,n,r){return e?((e.width!==t||e.height!==n)&&e.setSize(t,n),e):new f(t,n,{depthBuffer:r})}function ke(){return me?(b=Oe(b,i.width,i.height,!1),b):null}function Ae(){let t=i.width,n=i.height,r=S===`matrix`||N>.001||!!A;if(r||T-fe>.042||fe<0){let i=Math.min(1,Math.sqrt((r?he?73e4:194e4:37e4)/(t*n)));x=Oe(x,Math.max(2,Math.round(t*i)),Math.max(2,Math.round(n*i)),!0),s.update({time:T,dt:Math.max(0,T-fe),aspect:p.ratio.value,px:I,py:L+re,peel:N,depth:p.portal.value,dark:W,travel:oe,focus:G,low:he||!r}),e.setRenderTarget(x),e.render(s.scene,s.camera),fe=T}a.update(),p.starscape.value=ve&&A!==`approach`?d:b?.texture||d,p.structure.value=x.texture,e.setRenderTarget(null),e.render(g,v)}return{view:q,update:De,begin:ke,draw:Ae,drag:X,point:Y,setPeel:Se,skip:J,act:Ee,wheel:Te,seek:we,get exclusive(){return ve},get active(){return me},get moving(){return!!A},get open(){return ee||M},get pinned(){return ee},reset:xe,dispose(){a.dispose(),x?.dispose(),b?.dispose(),s.dispose(),h.dispose(),l.dispose(),o.dispose(),d.dispose()}}}var gt=`
uniform vec4 bridge;
uniform vec3 fromTint,toTint;
uniform float foldSeed;
float hotLine(float x,float spread){return spread/(spread+x*x);}
vec3 foldLight(inout vec2 uv,inout vec2 fringe,vec2 aperture,vec2 scale,out float shadow){
   float t=bridge.y,m=bridge.x;
   vec2 ax=bridge.zw,up=vec2(-ax.y,ax.x);
   vec2 p=vec2(dot(aperture,ax),dot(aperture,up));
   p.y-=.037*sin(t*6.283185);
   float r=length(p),a=atan(p.y,p.x+.00001);
   float rad=(.068+.062*min(1.,scale.x))*(.24+.76*m);
   float s=r/rad;
   vec2 normal=p/max(r,.0001);
   float twist=m*.48*exp(-s*.92);
   float y=sin(twist),x=cos(twist);
   vec2 pulled=mat2(x,y,-y,x)*p-normal*m*rad*1.04/(.28+s);
   vec2 offset=pulled-p;
   uv+=(ax*offset.x+up*offset.y)/scale;
   float limb=abs(s-1.);
   float beam=hotLine(limb,.002);
   float flare=pow(max(0.,cos(a-.7+7.4*t)),8.)+.71*pow(max(0.,sin(a+5.5*t)),12.);
   fringe+=m*(ax*normal.x+up*normal.y)*(.0019*beam+.00038)/(scale*(.3+s));
   float l=abs(p.x);
   // Faint bridge across the pupil and split images of the disk above it.
   float phase=foldSeed-t*12.;
   float u=dot(p,p)+.0006;
   float caustic=p.y*(1.-rad*rad/u);
   float bend=.21*sin(t*6.283185)+.05;
   float bias=rad*bend*(1.+.28*sin(3.*a+phase));
   float q=abs(caustic-bias);
   float strands=sin(164.*q+phase+sin(8.*p.x+phase*.32)*1.32);
   float grain=.56+.22*strands+.14*sin(391.*q+phase*2.3)+.083*cos(q*1164.+phase*4.32);
   float veil=exp(-q*29.)*(.21+.79*grain)*smoothstep(.6,1.,s);
   float light=exp(-q*235.)*.65+hotLine(q,.000003)*.65+veil*.66;
   float plane=p.y-.013*sin(p.x*7.+t*4.3)*(.24+abs(p.x));
   float hairs=hotLine(plane,.0000012)+hotLine(plane+.006,.0000014)*.33;
   float streak=hairs+.17*exp(-70.*abs(plane))+.074*exp(-22.*abs(plane));
   float weight=exp(-l*(1.96+.66*(1.-m)));
   float hot=.36+.84*flare;
   float grid=sin(a*6.+phase*1.5+limb*32.);
   float sheet=beam*(.24+.73*hot)+exp(-limb*4.8)*(.092+.16*grain+.064*grid)*hot;
   vec3 front=mix(vec3(.78,.91,1.),fromTint,.61);
   vec3 tail=mix(vec3(.86,.95,.88),toTint,.73);
   vec3 glint=mix(front,tail,smoothstep(-.21,.21,p.x+.075*cos(a+phase)));
   vec3 c=glint*(sheet*.92+weight*light*.88*smoothstep(.55,.95,s));
   c+=mix(glint,vec3(1.,.974,.88),.4)*streak*weight*(.71+.19*grain);
   c+=vec3(.74,.93,1.)*(beam*flare*1.04+hotLine(limb-.094,.00024)*.22*hot);
   c+=vec3(.87,.56,.29)*hotLine(limb-.048,.00022)*hot*.33;
   shadow=m*(1.-smoothstep(.82,1.085,s));
   return c*m;
}
`;function _t(e,t,r){let i=Ce(e.domElement),o=e.extensions.has(`EXT_color_buffer_float`),s=new ne,l=new g(-1,1,1,-1,0,1),u=new c(new U(2,2));u.frustumCulled=!1,s.add(u);let d=(e,t)=>new R({vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;
`+e,uniforms:t,depthTest:!1,depthWrite:!1}),h=e=>({value:e}),_=h(new m),v=h(null),y=h(0),b=d(`
   uniform sampler2D image; uniform vec2 px;uniform float first;
   vec3 readLight(vec2 p){
     vec3 c=max(texture2D(image,p).rgb,0.);
     float y=max(c.r,max(c.g,c.b));
     return c*mix(1.,smoothstep(.23,.93,y),first);
   }
   void main(){
     vec2 d=px*.85; vec3 c=readLight(v)*.28;
     c+=.18*(readLight(v+d)+readLight(v-d)+readLight(v+vec2(-d.x,d.y))+readLight(v+vec2(d.x,-d.y)));
     gl_FragColor=vec4(min(c,vec3(5.)),1.);
   }`,{image:v,px:_,first:y}),x=h(null),S=h(1),C=h(1),w=h(new I(0,0,-99)),T=h(null),E=h(0),D=h(1),O=h(0),k=h(0),A=h(1080),j=h(new n(0,0,1,0)),ee=h(new M),N=h(new M),P=h(0),F=Array.from({length:4},()=>h(null)),te=d(Se+gt+`
   uniform sampler2D frame,l0,l1,l2,l3,previous;
   uniform float reveal,aspect;uniform vec3 impact;
   uniform float age,amount,speed,opening,h;
   void main(){
     vec2 d=v-.5;
     float rr=dot(d,d);
     vec2 scale=vec2(aspect,1.);
     vec2 centre=d*scale;
     float dist=length(centre);
     float pull=speed*speed;
     float theta=.145*pull*exp(-dist*1.95);
     vec2 lensed=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*centre;
     lensed*=1.-.15*pull*dist/(.26+dist);
     vec2 offset=(lensed-centre)/scale;
     vec2 fringe=d*(rr*.0038+.0036*speed+.00034);
     vec2 q0=v+offset;
     vec2 struck=v-impact.xy;
     float len=length(struck*scale);
     float dt=age-impact.z;
     float front=.232*(1.-exp(-dt*4.8));
     float pulse=exp(-abs(len-front)*64.)*exp(-5.8*dt)*smoothstep(.0,.034,dt);
     vec2 impulse=struck/(len+.003)*pulse;
     q0+=impulse*.008;
     fringe+=impulse*.0014;
     fringe+=d*min(.007,.008*pull*dist);

     vec2 delta=vec2(0.);
     waterBend(v,delta,fringe);
     q0+=delta;
     float obscure=0.;vec3 refracted=vec3(0.);
     if(bridge.x>.0001)refracted=foldLight(q0,fringe,centre,scale,obscure);
     vec3 centreLight=texture2D(frame,q0).rgb;
     vec3 dispersed=vec3(texture2D(frame,q0+fringe).r,centreLight.g,texture2D(frame,q0-fringe).b);
     // Preserve a white core in fine glints. Very bright particles should
     // not break into independent red and green pixels during a gesture.
     vec3 c=mix(centreLight,dispersed,.55+.30*smoothstep(.17,.42,rr));
     c+=pulse*vec3(.018,.024,.026);
     if(speed>.065){
        vec2 travel=d*(.068*pull)*smoothstep(.0,.73,dist);
        vec3 smear=vec3(0.);
        for(int i=1;i<=5;i++)smear+=texture2D(frame,q0-travel*float(i)*.2).rgb*.2;
        c=mix(c,smear,min(.53,.58*pull));
     }
     vec3 a=texture2D(l0,q0).rgb*.16+texture2D(l1,q0).rgb*.28+texture2D(l2,q0).rgb*.45+texture2D(l3,q0).rgb*.78;
     vec3 streak=vec3(0.);
     for(int i=-1;i<=1;i++){
       float t=float(i);
       streak+=texture2D(l1,v+vec2(t*.024,0.)).rgb/(1.+abs(t));
     }
     c+=(a+streak*vec3(.026,.04,.055))*amount;
     if(bridge.x>.0001)c=c*(1.-.984*obscure)+refracted;
     // Keep black detail and let only the strongest highlights roll off.
     c=max(vec3(0.),c);
     vec3 toe=min(c,.68);
     c=toe+.32*(1.-exp(-max(c-.68,0.)*3.125));
     float y=dot(c,vec3(.23,.66,.11));
     c=mix(vec3(y),c,.855-.017*opening);
     c*=mix(vec3(.86,.99,1.08),vec3(1.03,1.,.98),smoothstep(.06,.6,y));
     c*=1.-(.44-.18*opening)*smoothstep(.10,.49,rr);
     float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
     c+=(grain-.5)*(.017+.004*opening)*min(1.,h/650.);
     if(reveal<1.){
       float s=reveal;
       float w=smoothstep(.02,.96,s);
       float ring=smoothstep(-.25,.32,w*1.83-.28-length(d)*1.23);
       // Pull the outgoing view into the tunnel before the new scene opens.
       ring=max(ring,smoothstep(.22,.5,s));
       vec2 q=.5+(q0-.5)*(1.-.69*smoothstep(.04,.53,s));
       vec3 old=texture2D(previous,q).rgb;
       c=mix(old,c,ring);
       c+=vec3(.025,.072,.091)*sin(3.14159*ring);
     }
     gl_FragColor=vec4(c,1.);
   }`,{...i.uniforms,bridge:j,fromTint:ee,toTint:N,foldSeed:P,impact:w,aspect:C,previous:x,reveal:S,frame:T,l0:F[0],l1:F[1],l2:F[2],l3:F[3],age:E,amount:D,speed:O,opening:k,h:A}),L=null,z=null,B=[],V=``;function H(){L&&(z||=new f(L.width,L.height,{depthBuffer:!1}),x.value=null,S.value=1,u.material=te,e.setRenderTarget(z),e.render(s,l),e.setRenderTarget(null),x.value=z.texture)}let re=new m;function W(){L?.dispose(),L=null,z?.dispose(),z=null,x.value=null,B.forEach(e=>e.dispose()),B=[],V=``}function ie(){e.getDrawingBufferSize(re);let n=re.x,r=re.y,i=t.quality===`cinematic`||t.quality===`high`?2:0,s=[n,r,i].join(`/`);if(s===V)return;W(),V=s;let c=o?p:a;L=new f(n,r,{depthBuffer:!0,type:c,samples:i}),A.value=r,B=[3,6,12,24].map((e,t)=>{let i=new f(Math.max(2,Math.ceil(n/e)),Math.max(2,Math.ceil(r/e)),{depthBuffer:!1,type:c});return F[t].value=i.texture,i}),T.value=L.texture}return{hold:H,strike(e,t,n){w.value.set(.5+e*.5,.5+t*.5,n)},draw(n,a,o,c,d,f,p,m,h){i.update(Math.max(d,h?.bend.value||0)),j.value.x=0,h&&(j.value.set(h.bend.value,h.epoch.value,h.foldAxis.value.x,h.foldAxis.value.y),ee.value.copy(h.outgoing.value),N.value.copy(h.incoming.value),P.value=h.seedAngle.value);let g=r.begin();if(t.fx===`off`||t.quality===`performance`){L&&W(),e.setRenderTarget(g),p?p(a):e.render(n,a),g&&r.draw();return}ie(),e.setRenderTarget(L),p?p(a):e.render(n,a);let w=L;if(u.material=b,m){let t=B[0];_.value.set(1/L.width,1/L.height),v.value=L.texture,y.value=0,e.setRenderTarget(t),e.render(s,l),m.plate.value=t.texture,m.size.value.set(L.width,L.height),m.hasPlate.value=1;let r=a.layers.mask,i=e.autoClear;try{a.layers.set(6),e.autoClear=!1,e.setRenderTarget(L),e.render(n,a)}finally{a.layers.mask=r,e.autoClear=i,m.plate.value=null}}for(let t of B)_.value.set(1/w.width,1/w.height),v.value=w.texture,y.value=+(w===L),e.setRenderTarget(t),e.render(s,l),w=t;E.value=o,C.value=a.aspect,S.value=x.value?f:1,k.value=+!!c,O.value=d,D.value=(c?.535:.385)*(t.fx===`low`?.48:t.fx===`high`?1.24:1),u.material=te,e.setRenderTarget(g),e.render(s,l),g&&r.draw(),i.present(e)},dispose(){i.dispose(),W(),u.geometry.dispose(),b.dispose(),te.dispose()}}}var vt=`
 uniform vec3 pulseOrigin, pulseTint;
 uniform vec4 pulseState;
 float seamHash(vec3 p){
    p=fract(p*.1031);
    p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
 }
 vec4 openCrust(vec4 pigment,vec3 point){
   float energy=pulseState.x;
   if(energy<=.001)return pigment;
   float age=pulseState.y;
   float depth=pulseState.z;
   float span=pulseState.w;
   float r=length(point-pulseOrigin);
   if(r>1.65)return pigment;
   float aperture=.286*depth;
   float width=max(.0028,fwidth(r));
   float ridge=r-aperture;
   // The visible edge is a bed of mineral grains. Feather its subpixel
   // detail on the map, where the entire planet may be under 20 pixels.
   float grit=seamHash(floor(point*166.+.81*sin(point.yzx*221.)));
   float chip=(grit-.5)*.035*depth*(1.-smoothstep(.008,.045,width));
   chip+=.0045*sin(point.x*117.+point.z*58.)*cos(point.y*93.-point.x*22.)*depth;
   if(ridge+chip<-.003)discard;
   float radius=(1.-exp(-age*1.87))*1.59;
   float wav=abs(r-radius);
   float ripple=exp(-wav/(.024+width))*exp(-age*1.16);
   float echo=exp(-abs(r-radius*.68)/(.017+width))*exp(-age*1.42);
   float molten=exp(-max(.0,ridge+chip)/(.009+width))*depth;
   float penumbra=exp(-max(.0,ridge)*10.)*depth;
   float meshFade=1.-smoothstep(.02,.29,ridge);
   float fleck=grit*grit*meshFade;
   pigment.rgb*=1.-energy*(.52*penumbra+.23*fleck);
   pigment.rgb+=energy*pulseTint*(ripple*.43+echo*.16+molten*(.72+.48*grit)+fleck*.116*span);
   return pigment;
 }
`,yt=`
 uniform vec3 pulseOrigin;
 uniform vec4 pulseState;
 float surfaceWave(vec3 point){
    if(pulseState.x<=.001)return 0.;
    float distanceFromHand=length(point-pulseOrigin);
    float front=1.59*(1.-exp(-pulseState.y*1.87));
    float a=distanceFromHand-front;
    return pulseState.x*(.025*exp(-a*a*98.)*exp(-pulseState.y*1.5)
      +.011*exp(-abs(distanceFromHand-.286*pulseState.z)*14.)*pulseState.z);
 }
`;function bt(e,t){let r={pulseState:{value:new n},pulseOrigin:{value:new I(0,0,1)},pulseTint:{value:new I}};Object.assign(e.uniforms,r);let i=e.vertexShader;e.vertexShader=yt+(t?i.replace(`vec4(position,1.)`,`vec4(position*(1.+surfaceWave(normal)),1.)`):i.replace(`p.y*=flatten;`,`p*=1.+surfaceWave(normal); p.y*=flatten;`));let a=e.fragmentShader,o=a.lastIndexOf(`}`);return e.fragmentShader=vt+a.slice(0,o)+`
 gl_FragColor=openCrust(gl_FragColor,normalize(`+(t?`pos`:`surf`)+`));
}`,r}var xt=`
 varying vec3 point;
 void main(){
   point=position;
   vec4 p=modelViewMatrix*vec4(position*.954,1.);
   gl_Position=projectionMatrix*p;
 }
`,St=`
 uniform vec3 centre,basisX,basisY,accent,metal;
 uniform float age,openDepth;
 varying vec3 point;
 float etched(float x,float px){return 1.-smoothstep(.0,px,abs(x));}
 void main(){
   vec3 sphere=normalize(point);
   vec2 p=vec2(dot(sphere,basisX),dot(sphere,basisY));
   float r=length(p);
   float u=r/(.286*max(.05,openDepth));
   float phi=atan(p.y,p.x);
   float w=max(fwidth(u),.005);
   // Curved leaves sweep across each other. The inner vanes turn
   // independently of the ceramic rim and its finely pitched grooves.
   float rotor=phi-age*.24+.88*u;
   float teeth=fract(rotor*2.22817);
   float vane=smoothstep(.09,.31,teeth)*(1.-smoothstep(.7,1.,teeth));
   float side=.5+.5*sin(phi*2.-age*.35);
   float detail=1.-smoothstep(.016,.078,w);
   float highlight=pow(.5+.5*cos(phi*3.+age*.53-u*1.45),5.);
   float glint=etched(teeth-.12,w*2.)*detail;
   float annulus=smoothstep(.36,.51,u)*(1.-smoothstep(.78,.98,u));
   float rings=etched(u-.78,w*1.15)+etched(u-.855,w*1.27)+.64*etched(u-.418,w*1.98);
   float rib=pow(max(.0,cos(phi*52.+age*.5-u*8.)),3.)*detail;
   float wire=pow(max(.0,cos(phi*6.-age*.42+8.*u)),12.);
   float circuitry=wire*annulus*(.21+.72*vane);
   float halo=exp(-16.*abs(u-.35));
   vec3 dark=vec3(.002,.007,.013);
   vec3 colour=dark+metal*(.034+.17*side+.21*highlight)*(.33+.94*vane)*annulus;
   colour+=metal*(.26*glint+rib*.082)*annulus;
   colour+=accent*(rings*(.20+.51*highlight)+circuitry*.34+halo*.14+.081*exp(-u*u*5.));
   float waveguide=(.22+.53*side)*etched(u-.91,w*1.8);
   float crown=.5+.5*cos(11.*phi+1.1*age);
   colour+=accent*(waveguide+pow(crown,6.)*etched(u-.89,.028)*.33);
   float edge=1.-smoothstep(.79,1.18,u);
   gl_FragColor=vec4(mix(dark,colour,edge),1.);
 }
`,Ct=`
 attribute vec4 seed;
 uniform sampler2D chart;
 uniform float amount,age,openDepth,speed,overview,ring,hasMap,detail,symbol,phase,style,zoom,chartLift;
 uniform vec3 centre,basisX,basisY,accent,metal;
 varying vec3 colour;
 varying vec2 axis;
 varying float brightness,stretch,facet;
 const float tau=6.28318530718;
 vec2 figure(float i,float t){
   float a=tau*t;
   if(symbol<.5){
     // Eight beat positions with one rest. The Sun rises melodically,
     // Jupiter forms counter-rotating phrases and Saturn keeps its gap.
     float col=floor(i*8.);
     if(style==5.&&col==4.)col=3.;
     float amp=style==11.?.19+.74*col/7.:.17+.56*pow(.5+.5*sin(col*2.167+phase),2.);
     if(style==4.)return vec2((i-.5)*1.55,.29*sin(i*tau*1.9+phase)*(t<.5?-1.:1.));
     return vec2((col-3.5)*.183,(t-.5)*amp*1.52);
   }else if(symbol<1.5){
     // A camera aperture with six interleaved blades.
     float k=floor(i*6.)*tau/6.;
     vec2 d=vec2(cos(k),sin(k));
     return (.55-.31*t)*d+(t-.25)*.68*vec2(-d.y,d.x);
   }else if(symbol<2.5){
     float off=floor(i*3.)*tau/3.+1.5708;
     return vec2(cos(a),sin(a))*.36+vec2(cos(off),sin(off))*.294;
   }else if(symbol<3.5){
     // An unbroken, doubled strand for a change of perspective.
     return vec2(.736*cos(a),.435*sin(2.*a));
   }
   float k=floor(i*4.)*tau*.25;
   vec2 v=vec2(cos(k),sin(k));
   float side=fract(4.*i)>.5?1.:-1.;
   return mix(v*.818,v*.182+vec2(-v.y,v.x)*.182*side,t);
 }
 void main(){
   float t=seed.x,spin=seed.y,heat=seed.z,depth=seed.w;
   float rare=pow(heat,9.);
   float k=position.z;
   float a=t*tau;
   float working=smoothstep(.08,.59,amount);
   float glyph=smoothstep(.84,1.,openDepth)*smoothstep(1.38,2.48,age);
   float reach=mix(.67,1.46,overview)*mix(1.,.74,ring);
   float iris=smoothstep(.02,.97,depth);
   float breath=.5+.5*sin(age*.97+spin*tau);
   float time=age*(.57+.26*speed);
   float drag=sin(a*3.+time*.31+depth*3.22);
   float radius=.072+(.178+.153*spin)*iris+.12*rare;
   float turn=a+.44*sin(a*3.+.84*depth+time*.72)+.15*drag;
   float shear=(.33+.56*spin)*age*.53;
   float scatter=.5+.5*cos(spin*12.+a*4.-time*1.76);
   float plume=working*(.24+.82*scatter)*(.14+.91*depth*depth)*(.48+breath*.55);
   plume+=.24*working*(.6+.4*drag)*exp(-pow(abs(age-.59)*1.48,2.));
   // A separate material flow for each world. Topology and seed identity
   // are constant through the opening and collapse of the aperture.
   float plumeAngle=turn+.91*plume+shear;
   float height=.03+plume*.48;
   float lateral=plume;
   if(style==11.){
     // Photospheric loops fall back onto the sphere in pairs.
     float loop=sin(depth*3.14159);
     plumeAngle=a*.08+floor(t*6.)*1.0472+.63*depth+.14*sin(time+spin*8.);
     lateral=(.24+.56*depth)*working;height=.68*loop*(.33+.67*spin)*working;
   }else if(style==3.){
     plumeAngle=turn-.42*depth+time*.37;
     height*=.54;lateral*=1.17;
   }else if(style==4.||style==7.){
     plumeAngle=turn+(style==4.?1.:-1.)*(shear+plume*2.05);
     height*=.45; lateral*=1.15;
   }else if(style==5.||style==9.||style==6.){
     plumeAngle=turn+.44*plume+.72*shear;
     height*=.75;
   }else if(style==8.){height*=1.45;lateral*=.58;}
   vec2 base=vec2(cos(turn),sin(turn))*radius;
   vec2 radial=vec2(cos(plumeAngle),sin(plumeAngle));
   vec2 uv=base+reach*lateral*radial;
   if(style==3.||style==10.)uv.x+=plume*.23;
   if(style==5.)uv.y*=mix(.99,.59,working);
   if(style==4.)uv.y*=.69;
   vec3 p;
   vec3 anchor=normalize(centre+basisX*base.x+basisY*base.y);
   if(ring>.5){
     p=centre+basisX*uv.x+basisY*uv.y;
     p.y+=(.12+.25*spin)*plume*(heat<.5?-1.:1.);
   }else{
     vec3 outward=normalize(centre+basisX*uv.x+basisY*uv.y);
     p=outward*(1.004+height*amount*(1.+.88*overview));
   }
   // A few grains condense into a mission-specific sign above the
   // physical inner iris. Keep drifting dust outside its silhouette.
   float bound=step(.78,k)*glyph;
   float sz=overview>.5?.83:.243;
   vec2 emblem=figure(t,depth)*sz+(position.xy-.5)*sz*.035;
   vec3 mark=centre*(1.009+.009*spin)+basisX*emblem.x+basisY*emblem.y;
   if(overview>.5){
     // At map scale, let the same material drift in the tangent plane.
     // Even the smallest moon can throw a few grains beyond its limb.
     float throwAngle=turn+plume*1.7+.68*shear;
     float arc=working*(.44+1.55*plume+.23*rare)*chartLift;
     p+=arc*(cos(throwAngle)*basisX+sin(throwAngle)*basisY);
   }
   p=mix(p,mark,bound*(1.-ring));
   vec2 tc=vec2(atan(-anchor.z,anchor.x)/tau+.5,asin(clamp(anchor.y,-1.,1.))/3.1415927+.5);
   vec3 pigment=texture2D(chart,tc).rgb;
   pigment=mix(metal,pigment,hasMap);
   vec3 dust=mix(mix(pigment,accent,.69),metal,heat*heat*.66);
   colour=mix(dust,mix(metal,accent,.26),bound);
   if(symbol==2.)colour=mix(colour,t<.333?vec3(.98,.68,.38):t<.667?vec3(.4,.9,.93):vec3(.7,.57,.93),.71*bound);
   float focus=.51+.49*cos(phase+spin+depth*3.+age*(.73+.17*t));
   float size=1.39+rare*1.85+.81*position.x;
   float energy=(.122+.54*rare+.185*depth)*(.49+.51*focus);
   facet=0.;
   if(style==5.||style==6.||style==9.||style==0.){
     facet=smoothstep(.76,1.,heat);
     size+=facet*(style==5.?2.45:1.8);
     energy*=.39+.19*breath+.33*facet*focus;
   }
   if(style==1.||style==10.){size+=1.51;energy*=.44;}
   if(style==11.||style==8.){size*=1.27;energy*=2.15;}
   float outline=1.-smoothstep(.25,.62,length(uv));
   energy*=1.-.71*glyph*outline;
   brightness=mix(energy,.171+heat*.262,bound*(1.-ring))*amount*detail;
   brightness*=mix(1.,.65,step(.1,facet)*bound);
   brightness*=mix(1.,.56,overview);
   if(overview>.5)size*=.91;
   if(overview>.5&&position.x>.37)brightness=0.;
   vec4 eye=modelViewMatrix*vec4(p,1.);
   vec4 projected=projectionMatrix*eye;
   gl_Position=projected;
   axis=vec2(cos(a+.67*time),sin(a+.67*time));
   stretch=1.+(style==11.?1.7:style==3.?.85:.45)*working*depth+.66*speed;
   gl_PointSize=clamp(size*zoom*stretch,1.,9.);
   if(brightness<.002)gl_Position.x=3.*projected.w;
 }
`,wt=`
 varying vec3 colour;
 varying vec2 axis;
 varying float brightness,stretch,facet;
 void main(){
   vec2 p=(gl_PointCoord-.5)*2.;
   vec2 q=vec2(dot(p,axis),dot(p,vec2(axis.y,-axis.x))*stretch);
   float d=dot(q,q);
   float shape=exp(-d*5.3);
   float cut=abs(q.x)*.79+abs(q.y);
   shape=mix(shape,(1.-smoothstep(.44,.82,cut))*(q.x<0.?.46:1.),facet*.89);
   gl_FragColor=vec4(colour,brightness*shape);
 }
`,Tt={mercury:[0,1,13941667,15853278],venus:[1,2,15438940,16769724],moon:[2,1,12833250,16051677],mars:[3,4,14904648,16762503],jupiter:[4,0,15505781,16245958],saturn:[5,0,10935279,16770750],uranus:[6,2,4503243,12841965],neptune:[7,4,4752101,10938367],io:[8,2,16743722,16372850],europa:[9,3,9749738,16772559],titan:[10,1,16689994,11852271],sun:[11,0,16745273,16768142],earth:[12,3,4375764,12709838]},Et=r.clamp,Dt=r.smoothstep,Ot=e=>({value:e}),kt=(e,t)=>e.set((t>>16)/255,(t>>8&255)/255,(t&255)/255),At=()=>new I,jt=new T(new I,1.001),Mt=new j(new I(0,1,0),0);function Nt(e){let t=18300,n=K(581127),r=new Float32Array(3*t),i=new Float32Array(4*t);for(let e=0;e<t;e++)r[3*e]=n(),r[3*e+1]=n(),r[3*e+2]=n(),i[4*e]=n(),i[4*e+1]=n(),i[4*e+2]=n(),i[4*e+3]=n();let a=new O;a.setAttribute(`position`,new V(r,3)),a.setAttribute(`seed`,new V(i,4));let o=new z(a,new R({uniforms:e,vertexShader:Ct,fragmentShader:wt,depthWrite:!1,transparent:!0,blending:2,toneMapped:!1}));o.name=`Mineral suspension`,o.renderOrder=5,o.frustumCulled=!1;let s=new c(new ae(1,72,48),new R({uniforms:e,vertexShader:xt,fragmentShader:St,toneMapped:!1}));return s.name=`Nested iris`,s.renderOrder=1,{cloud:o,iris:s,count:t}}function Pt(e,t,n){let r=new i;r.name=`Surface contact`,r.visible=!1,e.add(r);let a={age:Ot(0),phase:Ot(0),openDepth:Ot(0),amount:Ot(0),speed:Ot(0),overview:Ot(0),zoom:Ot(1),centre:Ot(At()),basisX:Ot(At()),basisY:Ot(At()),metal:Ot(At()),accent:Ot(At()),style:Ot(0),symbol:Ot(0),detail:Ot(1),chartLift:Ot(1),ring:Ot(0),chart:Ot(null),hasMap:Ot(0)},o={id:``,strength:0,depth:0,motion:0},s=new k,c=new m,l=new H,u=new N,d=new N,f=At(),p=At(),h=At(),g=At(),_=At(),v=At(),y=At(),b=``,x=!1,S=``,C=!1,w=0,T=0,E=0,D;function O(e,n){let r=t[e];r.skin=n,r.pulse=bt(n.ball.material,e===`earth`)}function A(e,t,n,r=!1){!e&&w>0||(!e&&S?T||=.093:T=0,(e||!S)&&(S=e,C=Number.isFinite(t)&&Number.isFinite(n),C&&c.set(t,n),w=e&&r?2.87:0))}function j(){if(b){let e=t[b];e.pulse.pulseState.value.setScalar(0),e.skin.u.ringResponse?.value.setScalar(0)}a.chart.value=null,a.openDepth.value=a.age.value=a.amount.value=a.speed.value=0,r.visible=!1,b=o.id=``,E=o.motion=o.strength=o.depth=0}function M(e,t,n){let{flatten:r,spin:i,tilt:a}=e.skin;a?d.copy(a.quaternion).multiply(i.quaternion):d.copy(i.quaternion),u.copy(d).invert();let o=e.root.scale.x;if(l.origin.copy(t.position).sub(e.pos).applyQuaternion(u).multiplyScalar(1/o),l.origin.y/=r,!C)return f.copy(l.origin).normalize(),`surface`;if(s.setFromCamera(c,t),l.direction.copy(s.ray.direction).applyQuaternion(u),l.direction.y/=r,l.direction.normalize(),l.intersectSphere(jt,p))return f.copy(p).normalize(),`surface`;let m=e.b.id;if((m===`saturn`||m===`uranus`)&&l.intersectPlane(Mt,g)){let e=g.length();if(e>(m===`saturn`?1.12:1.4)&&e<(m===`saturn`?2.38:2.09))return f.copy(g),`belt`}return n?(f.copy(l.origin).normalize(),`surface`):``}function ee(e,n){D||(D=Nt(a),r.add(D.iris,D.cloud)),b=e,x=n===`belt`,r.visible=!0;let[i,o,s,c]=Tt[e]||Tt.earth;a.style.value=i,a.symbol.value=o,a.phase.value=i*2.727,kt(a.accent.value,s),kt(a.metal.value,c),a.centre.value.copy(f),_.copy(f),a.ring.value=+!!x,t[e].pulse.pulseTint.value.copy(a.accent.value)}function P(e,i,s,c,l){if(n.fx===`off`||n.reduced||l||n.clean&&(s===`earth`||S===`earth`)){b&&j(),S=``,T=w=0;return}!c&&b&&b!==s&&j(),e=Et(e,0,.06),w>0&&(w=Math.max(0,w-e),w||(S=``)),T>0&&(T=Math.max(0,T-e),T||(S=``));let d=t[S],p=d?.skin&&(c||S===s)&&d.root.visible?M(d,i,c):``;if(!p&&!b)return;let m=p&&b&&(b!==S||x!==(p===`belt`));m&&a.amount.value<.12&&j(),p&&!b&&ee(S,p);let g=t[b];if(!g)return;let C=p&&S===b&&x===(p===`belt`),O=+!!C;if(a.amount.value+=(O-a.amount.value)*-Math.expm1(-e*(C?7.8:m?21:5.8)),!C&&a.amount.value<.008){j();return}let{spin:k,tilt:A,flatten:N,u:P}=g.skin;A?r.quaternion.copy(A.quaternion).multiply(k.quaternion):r.quaternion.copy(k.quaternion);let F=g.root.scale.x;if(r.scale.set(F,F*N,F),r.position.copy(g.pos),u.copy(r.quaternion).invert(),C){let t=_.distanceTo(f),n=Math.min(1,t/Math.max(1e-4,e)*.162);E+=(n-E)*-Math.expm1(-e*8.9),_.copy(f);let r=-Math.expm1(-e*15);a.centre.value.lerp(f,r),x||a.centre.value.normalize()}else E*=Math.exp(-7*e);a.speed.value=E,a.age.value+=e,a.overview.value=+!!c;let I=Dt(a.age.value,.38,1.66)*Dt(a.amount.value,.07,.96)*(1-.28*E);a.openDepth.value=I,h.copy(a.centre.value).normalize(),x?(a.basisX.value.set(h.z,0,-h.x),a.basisY.value.copy(h)):(v.set(1,0,0).applyQuaternion(i.quaternion).applyQuaternion(u),a.basisY.value.crossVectors(h,v),a.basisY.value.lengthSq()<.001&&a.basisY.value.set(0,1,0),a.basisY.value.normalize(),a.basisX.value.crossVectors(a.basisY.value,h).normalize());let te=P.chart?.value||P.day?.value;a.chart.value=te||null,a.hasMap.value=+!!te;let L=n.quality===`performance`||n.fx===`low`,R=n.quality===`cinematic`||n.quality===`high`,z=L?.27:R?1:innerWidth<670?.48:.75,B=innerHeight*F*i.projectionMatrix.elements[5]/(2*Math.max(F,i.position.distanceTo(g.pos)));a.zoom.value=Et(Math.sqrt(B/235),c?.84:.78,1.35)*(L?.86:1),a.chartLift.value=c?Et(32/Math.max(1,B),.62,5.7):0,a.detail.value=(L?.95:n.fx===`high`?1.27:1.04)*Math.sqrt(.75/z),D.cloud.geometry.setDrawRange(0,Math.floor(D.count*z*(c?.43:1))),D.iris.visible=!x&&I>.006,x?(y.copy(a.centre.value).applyQuaternion(k.quaternion),P.ringResponse?.value.set(y.x,y.y,y.z,a.amount.value)):(g.pulse.pulseOrigin.value.copy(a.centre.value),g.pulse.pulseState.value.set(a.amount.value,a.age.value,I,.65+.35*E)),o.id=b,o.depth=I,o.motion=E,o.strength=a.amount.value}return{bind:O,hover:A,update:P,resonance:o,dispose(){if(j(),r.removeFromParent(),D)for(let e of[D.iris,D.cloud])e.geometry.dispose(),e.material.dispose()}}}var Ft={performance:3,balanced:4,auto:5,high:6,cinematic:7};function It(e){let t=new Map;function n(){let n=Ft[e.quality]||Ft.auto;for(;t.size>n;){let e=t.keys().next().value,n=t.get(e);t.delete(e),n()}}return{visit(e,r){t.delete(e),t.set(e,r),n()},trim:n,clear(){t.clear()},get size(){return t.size}}}var Lt=86,Rt=e=>3.49*Math.log(.068+e)+.27*Math.sin(8.2*e+.24)-.15;function zt(){let e=K(57611),t=()=>e()+e()+e()-1.5,n=54500,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*2),o=[1,.76,.48],s=[1,.91,.82],c=[.42,.71,1],l=[1,.32,.46],u=[];for(let n=0;n<134;n++){let r=.186+.63*e();u.push([r,Rt(r)+n%2*Math.PI+t()*.44,e()<.19?l:c])}for(let l=0;l<n;l++){let n=e(),d=l*3,f=e()**6,p,m,h,g,_,v;if(n<.165)p=.205*e()**1.08,m=X*e(),h=t()*(.108-.33*p),g=e()<.68?o:s,_=f*.78,v=.44;else if(n<.51)p=.03+e()**.68*.93,m=X*e(),h=t()*(.016+.056*(p-.52)**2),g=e()<.62?s:c,_=f*.52,v=.25;else if(n<.87)p=.08+e()**.81*.84,m=Rt(p)+l%2*Math.PI+t()*(.25+.12/(p+.06))+(e()<.22?1.26:0),h=t()*(.014+.03*p),g=e()<.58?c:e()<.79?s:o,_=f,v=.46;else{let e=u[l%u.length];p=e[0]+t()*.03,m=e[1]+(Rt(p)-Rt(e[0]))*.78+t()*.063,h=t()*.029,g=e[2],_=f,v=.55}let y=1-Math.max(0,p-.62)*2.44;r[d]=Lt*p*Math.cos(m),r[d+1]=Lt*(h+.024*p*p*Math.sin(2*m+.48)),r[d+2]=Lt*p*Math.sin(m)*(n<.165?.66:1);let b=(.38+f*1.41)*v*y;i[d]=b*g[0],i[d+1]=b*g[1],i[d+2]=b*g[2],a[2*l]=_,a[2*l+1]=p}let d=new O;return d.setAttribute(`position`,new V(r,3)),d.setAttribute(`color`,new V(i,3)),d.setAttribute(`seed`,new V(a,2)),d}var Bt=`
 varying vec2 p;
 uniform sampler2D veil;
 uniform float weight;
 void main(){
    float r=length(p);
    float angle=atan(p.y,p.x);
    float arms=angle-(3.49*log(.068+r)+.27*sin(8.2*r+.24)-.15);
    vec3 current=texture2D(veil,p*1.24+.63).rgb-.5;
    vec3 fog=texture2D(veil,p*2.98+current.gr*.61).rgb-.5;
    vec3 grains=texture2D(veil,p*9.78+fog.br*.18).rgb-.5;
    vec3 dust=texture2D(veil,p*28.12+grains.gb*.33).rgb-.5;
    float gas=clamp(.55+current.b+fog.b*1.38+grains.r*1.31+dust.g*1.11,.01,1.3);
    float knotted=arms+.94*fog.r+.85*grains.b+.26*dust.r;
    float strand=pow(.5+.5*cos(knotted*2.),8.);
    float spine=pow(.5+.5*cos(knotted*2.+.34+grains.r*1.3),55.);
    float wisps=pow(.5+.5*cos(4.*knotted-.53),6.);
    float stream=pow(.5+.5*cos(2.*knotted-2.41+dust.r*2.6),11.);
    float spiral=pow(.5+.5*cos(arms*2.-.24),4.);
    float edge=1.-smoothstep(.53,.99,r+.37*current.g+.21*grains.r);
    float middle=smoothstep(.05,.29,r)*edge;
    float lane=clamp(1.-.87*spine*max(.3,.94-fog.r*2.5),.15,1.);
    vec3 gasTint=mix(vec3(.96,.71,.38),vec3(.33,.65,1.),smoothstep(.03,.56,r+current.r+grains.r));
    float ribbons=.44*strand+.19*wisps+.25*spiral+.265*stream;
    vec3 glow=gasTint*(ribbons*(.22+gas*gas*1.4)+.15*gas)*middle;
    float pink=smoothstep(.18,.42,current.r+grains.r+fog.g*1.7);
    glow+=vec3(1.,.20,.30)*pink*middle*ribbons*gas;
    vec3 warm=vec3(.97,.76,.55),core=vec3(1.22,1.1,.96);
    glow+=warm*(.23+gas*.32)*exp(-r*4.);
    glow+=mix(vec3(1.,.78,.56),vec3(.36,.67,1.),smoothstep(.16,.71,r))*.26*pow(.5+.5*cos(6.*arms+.18+.54*dust.r),7.)*middle*gas;
    glow*=mix(1.,lane,smoothstep(.033,.22,r));
    glow+=vec3(.74,.36,.11)*.48*exp(-length(p*vec2(1.,1.38))*10.);
    glow+=warm*.66*exp(-r*28.)+core*1.55*exp(-r*59.);
    float cover=1.-smoothstep(.45,1.,r);
    gl_FragColor=vec4(glow,weight*cover);
 }
`;function Vt(e,t){let n=Ee(),i=new z(zt(),new R({vertexColors:!0,depthWrite:!1,blending:2,transparent:!0,uniforms:{density:{value:1},weight:{value:0}},vertexShader:`attribute vec2 seed; uniform float density,weight;varying vec3 hue;varying float size;
    void main(){
       float framing=clamp(1.48*projectionMatrix[1][1]/projectionMatrix[0][0],.54,1.);
       vec4 eye=modelViewMatrix*vec4(position*framing,1.);
       gl_Position=projectionMatrix*eye;
       float k=pow(seed.x,9.);
       size=density*(1.46+1.46*seed.x+5.*k)*clamp(158./max(1.,-eye.z),.93,2.);
       gl_PointSize=size;
       hue=color*weight*(.69+k*.55)*framing;
    }`,fragmentShader:`varying vec3 hue;varying float size;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float r=dot(p,p);
      float flux=exp(-r*min(68.,size*5.+7.))+.19*exp(-r*17.);
      gl_FragColor=vec4(hue,flux);
    }`}));i.renderOrder=-6,i.onBeforeRender=e=>{let n=t.fx===`low`||t.quality===`performance`||t.fx===`off`,a=i.material.uniforms;i.geometry.setDrawRange(0,n?26500:54500),a.weight.value=i.material.opacity,a.density.value=r.clamp(e.domElement.height/960,.84,1.42)};let a=new R({side:2,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:{weight:{value:0},veil:{value:n}},vertexShader:`varying vec2 p;
    void main(){
      float framing=clamp(1.48*projectionMatrix[1][1]/projectionMatrix[0][0],.54,1.);
      p=(uv-.5)*vec2(2.,-2.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position*framing,1.);
    }`,fragmentShader:Bt});a.addEventListener(`dispose`,()=>n.dispose());let o=new c(new U(172,172),a);return o.rotation.x=-Math.PI/2,o.renderOrder=-7,o.onBeforeRender=()=>{a.uniforms.weight.value=a.opacity},e.add(i,o),i}function Ht(e,t){let n=94e3,r=K(23342),i=new Float32Array(n*3),a=new Float32Array(n*2);for(let e=0;e<n;e++){let t=r(),n=t<.55?3.06+r()**1.45*19:t<.78?14.9+(r()+r()-1)*2.1:14+r()*28;i.set([n,r()*X,(r()+r()+r()-1.5)*(.16+.054*n)],e*3),a.set([r(),r()],e*2)}let o=new O;o.setAttribute(`position`,new V(i,3)),o.setAttribute(`seed`,new V(a,2));let s=q(1),c=q(-4),l=q(J(0,0,0)),u=q(0),d=new z(o,new R({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:t,gain:s,radius:c,focusPoint:l,impulse:u},vertexShader:`
   attribute vec2 seed;uniform float time,gain,radius,impulse;uniform vec3 focusPoint;
   varying float intensity; varying vec3 col;
   void main(){
     float r=position.x,a=position.y+time*(.16/sqrt(r)+seed.y*.003);
     float settling=1.-smoothstep(9.,41.,r);
     float arc=.5+.5*cos(r*1.63-a*3.+.35*sin(a*4.+.84*r)+time*.077);
     float cold=smoothstep(3.,22.,r);
     float contour=exp(-abs(radius-r)*4.2);
     float h=position.z*(1.+.2*sin(6.*a-.13*time));
     vec3 pos=vec3(r*cos(a),h,r*sin(a));
     pos.y+=.5*cos(2.*a+r*.26)*cold;
     float pulse=exp(-abs(length(pos-focusPoint)-mod(time*5.,8.))*.71)*impulse;
     vec4 eye=modelViewMatrix*vec4(pos,1.);
     gl_Position=projectionMatrix*eye;
     float rare=seed.x*seed.x*seed.x*seed.x;
     gl_PointSize=clamp((.95+rare*1.91+contour*1.88)*62./max(1.,-eye.z),.84,8.);
     col=mix(vec3(1.,.62,.37),vec3(.37,.68,.96),cold);
     col=mix(col,vec3(.87,.96,1.),seed.y*.47);
     intensity=gain*settling*(.18+.8*rare)*(.092+.26*arc*arc+contour+pulse*.6);
     intensity*=.83+.17*sin(a*5.+seed.y*17.+time);
   }`,fragmentShader:`varying float intensity; varying vec3 col;
    void main(){vec2 s=gl_PointCoord-.5;gl_FragColor=vec4(col,intensity*exp(-dot(s,s)*13.));}`}));d.frustumCulled=!1,e.add(d);let f=Y(`#ff9055`,44,19,.18),p=Y(`#d2edf9`,60,.46,.36);e.add(f,p),f.position.set(0,0,-.21),p.position.set(0,.11,-.31);let m=Y(`#90d6ff`,8,8,.34);return e.add(m),{update({overview:e,flight:r,settings:i,node:a,dt:o}){if(d.visible=f.visible=p.visible=(e||r)&&i.fx!==`off`,!d.visible){m.visible=!1;return}let h=a?.b.track||-1,g=o?1-Math.exp(-o*6):1;c.value=h,u.value+=(Number(!!a)-u.value)*g,a&&l.value.copy(a.pos),s.value=(e?.88:.24)*(i.fx===`low`?.61:1),d.geometry.setDrawRange(0,i.quality===`performance`?24e3:innerWidth<750?45e3:n),f.material.opacity=.25*s.value,p.material.opacity=s.value*(.39+.1*Math.cos(t.value*.74)),m.visible=!!a&&e,m.visible&&(m.position.copy(a.pos),m.scale.setScalar(a.b.r*9),m.material.opacity=u.value*.67)}}}var Ut=`
 uniform vec3 earth;
 uniform vec2 px;
 uniform float head;
 vec3 pointOnPath(vec3 start, float u) {
   vec3 chord=earth-start;
   float span=length(chord);
   if(span<.01){
     float a=u*6.2831853;
     return earth+vec3(2.16*cos(a),1.22*sin(a)+.43*cos(a),-1.72*sin(a));
   }
   vec3 rise=vec3(.08*chord.z, 2.18+.216*span, -.08*chord.x);
   return mix(start,earth,u)+4.*u*(1.-u)*rise;
 }`;function Wt(e,r,a){let o=new i;o.name=`Mission returns`,o.visible=!1,e.add(o);let s={earth:{value:r.earth.pos},origin:{value:new I},px:{value:new m},head:{value:.5},reveal:{value:1},density:{value:1}},l={uniforms:s,transparent:!0,depthTest:!0,depthWrite:!1,blending:2},u=new P().copy(new U(1,2,96)),d=new t(new Float32Array(4*Object.keys(r).length),4);d.setUsage(v),u.setAttribute(`originKind`,d),u.instanceCount=0;let f=new c(u,new R({...l,side:2,forceSinglePass:!0,vertexShader:Ut+`
     attribute vec4 originKind;
     varying vec3 coord;
     void main(){
       float u=position.x+.5;
       vec4 here=projectionMatrix*modelViewMatrix*vec4(pointOnPath(originKind.xyz,u),1.);
       vec4 nextP=projectionMatrix*modelViewMatrix*vec4(pointOnPath(originKind.xyz,u+.001),1.);
       vec2 chord=(nextP.xy*here.w-here.xy*nextP.w)/px;
       vec2 across=vec2(-chord.y,chord.x)/max(.00001,length(chord));
       float side=position.y*3.;
       here.xy+=across*side*px*here.w;
       coord=vec3(u,side,originKind.w);
       gl_Position=here;
     }`,fragmentShader:`
     varying vec3 coord;
     uniform float head,reveal;
     void main(){
       float d=abs(coord.y);
       float selected=step(1.5,coord.z);
       float finished=step(.5,coord.z)*(1.-selected);
       float wake=smoothstep(-.01,.02,head-coord.x)*(1.-smoothstep(.02,.24,head-coord.x));
       vec3 pearl=mix(vec3(1.,.63,.28),vec3(.86,.96,1.),smoothstep(.48,1.,coord.x));
       vec3 color=mix(mix(vec3(.45,.68,.86),vec3(.51,.93,.86),finished),pearl,selected);
       float stroke=exp(-d*d*2.21);
       float light=selected*(.45+.38*wake);
       float ink=stroke*(.16+.07*finished+light)+exp(-d*d*.46)*light*.15;
       float lift=mix(1.,1.-smoothstep(reveal-.08,reveal+.01,coord.x),selected);
       float dart=selected*exp(-abs(coord.x-reveal)*32.)*exp(-d*d*.41);
       gl_FragColor=vec4(color,ink*lift+dart*.39);
     }`}));f.frustumCulled=!1;let p=new n;f.onBeforeRender=e=>{e.getCurrentViewport(p);let t=s.density.value=e.getPixelRatio();s.px.value.set(2*t/p.z,2*t/p.w)};let h=K(708),g=new Float32Array(120);for(let e=1;e<40;++e)g[e*3]=.01+.19*h(),g[e*3+1]=h()+h()-1,g[e*3+2]=h()+h()-1;let _=new O;_.setAttribute(`position`,new V(g,3));let y=new z(_,new R({...l,vertexShader:Ut+`
     uniform vec3 origin;
     uniform float density;
     varying float beacon,signalStrength;
     void main(){
       float u=head-position.x;
       beacon=1.-step(.001,position.x);
       vec4 p=projectionMatrix*modelViewMatrix*vec4(pointOnPath(origin,max(0.,u)),1.);
       p.xy+=px*position.yz*(2.+38.*position.x)*p.w;
       gl_Position=p;
       gl_PointSize=density*mix(2.2,19.,beacon);
       signalStrength=smoothstep(.0,.12,u)*(1.-smoothstep(.87,1.,u))*(1.-smoothstep(.0,.21,position.x));
     }`,fragmentShader:`
     varying float beacon,signalStrength;
     void main(){
       vec2 pos=gl_PointCoord-.5;
       float r=dot(pos,pos);
       float glow=exp(-r*29.)*.32+exp(-r*380.)*1.39;
       float alpha=mix(.72*exp(-r*12.),glow,beacon)*signalStrength;
       gl_FragColor=vec4(mix(vec3(1.,.63,.29),vec3(1.,.986,.91),exp(-r*140.)),alpha);
     }`}));y.frustumCulled=!1,y.renderOrder=1,o.add(f,y);let b=[],x=null,S=.3,C=!0;function w(e){let t=new Set(Array.isArray(e?.saved)?e.saved:[]),n=new Set(Array.isArray(e?.done)?e.done:[]),i=Object.hasOwn(r,e?.active)?r[e.active]:null;i!==x&&(S=.06,s.reveal.value=0),x=i,b=[];for(let e of Object.values(r)){let r=e.b.id;(e===x||t.has(r)||n.has(r))&&b.push({node:e,kind:e===x?2:+!!n.has(r)})}u.instanceCount=b.length,y.visible=!!x,C=!0}let T=e=>w(e.detail);return w(window.atlasPaths),window.addEventListener(`atlas:paths`,T),{update(e,t,n){if(o.visible=!!(e&&b.length),!o.visible){C=!0;return}if(C||n){for(let e=0;e<b.length;e++){let{node:t,kind:n}=b[e],r=t.pos;d.setXYZW(e,r.x,r.y,r.z,n)}d.needsUpdate=!0,C=!1}if(!x)return;s.origin.value.copy(x.pos);let r=a.reduced||a.fx===`off`;r||(S=(S+t*.192)%1),s.reveal.value=r?1.12:Math.min(1.12,s.reveal.value+t*1.52),s.head.value=r?.56:S,_.setDrawRange(0,r?1:a.fx===`low`?15:40)},dispose(){window.removeEventListener(`atlas:paths`,T),ye(o)}}}function Gt(e,t,n){let a=new i;e.add(a);let l=It(n),u={},f=[],p=[],m=K(153),g=()=>m()+m()+m()-1.5,_=null,v=!1,y=!1,b=new i;a.add(b);let S=Ht(b,t),T=new c(new A(1.1,1.108,112),new x({color:12124159,transparent:!0,opacity:.64,side:2,depthWrite:!1}));a.add(T);for(let e of pe){let t=new i;t.scale.setScalar(e.r),a.add(t);let n=e.angle*Math.PI/180,r=J(e.track*Math.cos(n),0,e.track*Math.sin(n));e.parent&&r.add(u[e.parent].root.position),t.position.copy(r);let s=be(t,new ae(1,36,20),new C({color:e.tint,emissive:e.tint,emissiveIntensity:e.id===`sun`?1:.08}));if(u[e.id]={root:t,bin:null,b:e,pos:t.position,phase:n,placeholder:s},e.track){let t=new o(new O().setFromPoints(Array.from({length:280},(t,n)=>J(e.track*Math.cos(n*X/280),0,e.track*Math.sin(n*X/280)))),new h({color:e.parent?10861243:10928072,opacity:e.parent?.21:.245,transparent:!0,depthWrite:!1}));e.parent&&t.position.copy(u[e.parent].root.position),a.add(t),f.push({line:t,b:e})}let l=new c(new ae(1.03,14,10),xe(`#fff`));l.visible=!1,l.userData.id=e.id,t.add(l),p.push(l)}let E=Pt(a,u,n),k=Wt(a,u,n),j=new D(16773340,2);j.position.set(-6,6,9),a.add(j,new ee(16777215,.12));let P=new d(new F(1,0),new s({roughness:.96,flatShading:!0}),2e3),I=new w;for(let e=0;e<P.count;e++){let t=X*m(),n=15.55+g()*1.23,r=.012+m()**5*.089;I.position.set(n*Math.cos(t),g()*.73,n*Math.sin(t)),I.rotation.set(m()*6,m()*6,m()*6),I.scale.set(r,r*(.52+m()*.6),r*(.51+m()*.82)),I.updateMatrix(),P.setMatrixAt(e,I.matrix),P.setColorAt(e,new M().setHSL(.09+m()*.05,.22,.42+m()*.38))}b.add(P);let te=new i;e.add(te);let L=Vt(te,n);te.visible=!1;let R=Y(`#7cadff`,14,14,.32);u.earth.root.add(R);let z=Y(`#fdb570`,12,9,.64);u.sun.root.add(z);function B(e,t){if(v){t.dispose();return}let n=u[e];if(n.placeholder.visible=!1,n.bin=t,n.root.add(t.group),t.skin&&E.bind(e,t.skin),e===`saturn`||e===`uranus`){let r=e===`saturn`,i=new c(new A(r?1.12:1.4,r?2.38:2.09,84).rotateX(Math.PI*.5),new x({side:2}));i.quaternion.copy(t.skin.tilt.quaternion),i.visible=!1,i.userData.id=e,n.root.add(i),p.push(i)}}async function ne(e,t){if(y)return;y=!0,_=e.saturnPass;for(let r of pe.filter(e=>e.id!==`earth`)){let i=e.createBody(r.id,{quality:n.quality,reduced:n.reduced,onAsset:t,onDetail:l.visit});B(r.id,i)}let r=await De();if(v){r.dispose(),r.earth.material.dispose(),r.earth.geometry.dispose();return}let i=r.earth;i.rotation.set(.35,-1.3,.12,`XYZ`);let a=r.uniforms.sun.value,o=new N;B(`earth`,{group:i,skin:{ball:i,spin:i,flatten:1,u:r.uniforms},mode(){},illuminate(e){a.copy(e).applyQuaternion(o.copy(i.quaternion).invert()).normalize()},umbra(e){e?r.uniforms.umbra.value.copy(e).applyQuaternion(o):r.uniforms.umbra.value.setScalar(0)},update(e,t,n){i.rotation.set(.35,-1.3+e*.019,.12),r.uniforms.drift.value=e*21e-5,a.copy(n).applyQuaternion(o.copy(i.quaternion).invert()).normalize()},dispose(){r.dispose(),i.material.dispose(),i.geometry.dispose()}})}function V(e,t=1){let n=u[e];return n.pos.clone().add(J(.05,.35,t).multiplyScalar(n.b.r))}let H=J(0,0,1),re=J(-.84,.5,-.09).normalize(),U=``,W=0,ie=null,G=!1;function oe(e){if(!(e===ie&&G&&e!==null)){if(e==null)ie=null;else{ie=e,G=!0,W=0;for(let e of Object.values(u)){let t=e.b;if(!t.period)continue;let n=fe(t,ie);e.phase=n,e.pos.set(t.track*Math.cos(n),0,t.track*Math.sin(n)),t.parent&&e.pos.add(u[t.parent].pos)}}}}function se(e,t,i,a,{overview:o=!1,flight:s=!1,peer:c=``,transfer:d=null,eclipse:p=!1,context:m=``,showRing:h=!0,galactic:g=0,spin:_=0,science:v=!1}={}){l.trim();let y=u[i],x=o?1:s?.24:0,C=n.reduced?0:e;_&&(W+=t*_*.42);for(let e of Object.values(u)){let r=e.b,a=y===e||c===e.b.id;if(r.track&&_){let t=e.phase+W*(r.parent?.48:1/Math.sqrt(r.track));e.pos.set(r.track*Math.cos(t),0,r.track*Math.sin(t)),r.parent&&e.pos.add(u[r.parent].pos)}let l=a||!o&&y?.b.parent===r.id;if(!e.restore){let s=o||a||m===`scale`?1:r.parent===i?.62:y?.b.parent===r.id?.55:.027,c=n.reduced||!t||!e.lens||m?1:1-Math.exp(-6*t);e.lens=(e.lens??1)+(s-(e.lens??1))*c,e.root.scale.setScalar(e.lens*r.r)}if(e.root.visible=!g||g<.6,m===`earthrise`&&![`moon`,`earth`].includes(r.id)&&(e.root.visible=!1),p&&(e.root.visible=!1),e.bin&&e.root.visible){if(H.copy(e.pos).negate().normalize(),!v){if(l?(H.copy(re),H.z+=r.id===`saturn`?.105:r.id===`earth`?.04:.295,(m===`surface`||m===`storm`||m===`site`)&&(H.z+=.26)):H.y+=.245,d&&(a||c===r.id)){let{direction:e,k:t,q:n}=d,i=r.id===c?e:-e,a=d.light.set(i,.19*i+.09,-.14).applyQuaternion(n);H.lerp(a,t*.86)}H.normalize()}e.lastLight||=H.clone(),s&&t&&!m&&!v&&!G&&!n.reduced&&H.lerp(e.lastLight,Math.exp(-6.4*t)).normalize(),e.lastLight.copy(H),e.bin.update(C,t,H,+!!l)}}k.update(o&&!s&&!p&&!m&&!g,t,_||G),G=!1,b.visible=!c&&!p&&!m&&(!y||o||s),S.update({overview:o,flight:s,settings:n,node:u[U],dt:t}),P.rotation.y=C*.009;for(let{line:e,b:n}of f){n.parent&&e.position.copy(u[n.parent].pos),e.visible=!c&&h&&x>0&&!p;let i=(U===n.id?.84:n.parent?.11:U?.1:.25)*x;e.material.opacity=t?r.damp(e.material.opacity,i,7,t):i}if(E.update(t,a,i,o,!!(s||m||g||p)),T.visible=!!U&&o&&(n.reduced||n.fx===`off`),T.visible){let e=u[U];T.position.copy(e.pos),T.quaternion.copy(a.quaternion),T.scale.setScalar(e.b.r*1.14)}te.visible=g>0,L.material.opacity=.61*g,te.rotation.y=e*.006,R.visible=o,z.visible=o}return{group:a,nodes:u,objects:p,setDay:oe,setup:ne,update:se,galaxy:te,place:V,resonance:E.resonance,hover(e,t,n,r){U=e,E.hover(e,t,n,r)},pass(e){return _?.(e)},mode(e,t){u[e]?.bin?.mode(t)},dispose(){v=!0,E.dispose(),l.clear(),k.dispose();for(let e of Object.values(u))e.bin?.dispose()}}}var{smoothstep:Kt,lerp:qt}=r,Jt=Math.PI*2,Yt=(e,t,n)=>Kt(e,t,n),Xt=e=>[`saturn`,`uranus`].includes(e.id);function Zt(e,t,n){if(!e||!t||e.id===t.id)return null;let r=(t.index-e.index+n)%n,i=r===n/2?Math.sign(t.index-e.index):r>n/2?-1:1,a=e=>new M(e.tint).convertLinearToSRGB(),o=Math.min(r,n-r)/Math.max(1,n/2);return{a:e,b:t,direction:i,light:new I,source:a(e),target:a(t),duration:2.38+.39*o,tilt:.248+.128*Math.sin((t.index+e.index)*.87),phase:Jt*(.11*e.index+.137*t.index)}}function Qt(e,t,n,r){let{direction:i,tilt:a}=e.fold,o=a+.24*(.5-n)+Yt(1/r,1.02,1.5)*1.02,s=Math.sin(Math.PI*n),c=new S,l=new N,u=new N;l.setFromRotationMatrix(c.lookAt(e.from,e.look,e.up)),u.setFromRotationMatrix(c.lookAt(t.eye,t.center,t.up));let d=l.clone().slerp(u,Yt(n,.12,.88));d.multiply(new N().setFromAxisAngle(new I(0,0,1),i*s*s*-.31));let f=e.from.clone().lerp(t.eye,Yt(n,0,1));return{eye:f,center:new I(0,0,-1).applyQuaternion(d).add(f),up:new I(0,1,0).applyQuaternion(d),fov:qt(e.fov,t.fov,Yt(n,0,1))+s*s*12,a:l,b:u,angle:o,orientation:d,dest:t}}function $t(e,t){let n=new m,i=new I,a=i.clone(),o=new N,s=e=>({value:e}),c={bend:s(0),foldAxis:s(n),epoch:s(0),ratio:s(1),grain:s(1),outgoing:s(new M),incoming:s(new M),seedAngle:s(0)},l=K(321732),u=8192,d=new Float32Array(u*3);for(let e=0;e<d.length;e++)d[e]=l();let f=new O;f.setAttribute(`position`,new V(d,3));let p=new z(f,new R({uniforms:c,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`
   uniform float bend,epoch,ratio,grain,seedAngle;
   uniform vec3 outgoing,incoming;
   uniform vec2 foldAxis;
   varying vec3 light;
   varying float fade;
   void main(){
     float f=position.x,seed=position.z;
     float orbit=position.y*6.283185+seedAngle;
     float age=epoch-.5;
     float radius=.11+.92*f*f;
     float winding=orbit+age*(.76+.91/(radius+.067));
     float angle=winding+.21*sin(orbit*4.+radius*3.);
     vec3 p=vec3(cos(angle)*radius,(seed-.5)*(.025+.23*radius),sin(angle)*radius);
     // Turn the disk through edge-on. An inclined family shears away from it.
     float k=.24*sin(epoch*6.283185)+.062;
     if(seed>.84){p.y=(seed-.92)*.31;k+=.07+1.13*pow(f,2.);}
     float z=p.z*cos(k)-p.y*sin(k);
     float y=p.y*cos(k)+p.z*sin(k);
     vec2 q=vec2(p.x,y);
     float lens=1./(1.21-.78*z);
     q*=lens;
     q.y+=.034*sin(q.x*5.+seedAngle+age*4.)*f;
     q*=.48+.67*bend;
     q=mat2(foldAxis.x,foldAxis.y,-foldAxis.y,foldAxis.x)*q;
     q+=vec2(-foldAxis.y,foldAxis.x)*.037*sin(epoch*6.283185);
     gl_Position=vec4(2.*q/vec2(ratio,1.),0.,1.);
     float rare=pow(fract(seed*38.),19.);
     float spot=pow(.5+.5*sin(winding*3.+seedAngle+4.*age),3.);
     gl_PointSize=clamp(grain*(1.2+rare*3.1)*lens,1.,10.);
     light=mix(outgoing,incoming,smoothstep(-.6,.6,p.x));
     light=mix(light,vec3(.74,.94,1.),.21+rare*.5);
     fade=bend*(.23+.66*spot)*(.18+.72*rare+.18*seed)*smoothstep(-.73,.11,z);
   }`,fragmentShader:`varying vec3 light;varying float fade;
   void main(){vec2 d=gl_PointCoord-.5;gl_FragColor=vec4(light,fade*exp(-16.*dot(d,d)));}`}));p.visible=!1,p.frustumCulled=!1,p.renderOrder=50,e.add(p);let h=[];function g(){for(let e of h)e.root.position.copy(e.pos),e.root.scale.copy(e.scale),e.root.visible=e.visible;h.length=0}function _(e,t,r,s,c,l){let u=t<0,d=u?c:1-c,f=u?r.from:s.dest.eye,p=u?i:a,m=e.b.r;p.subVectors(e.root.position,f).applyQuaternion(o.copy(u?s.a:s.b).invert());let h=Yt(d,0,.68),g=Yt(d,.45,.81),_=(.745-.176*Yt(1/l,1.1,1.64))*h+(.62+l*.66)*g,v=Math.min(1,l*1.44),y=(Xt(e.b)?.267:.384)*v,b=2*Math.tan(s.fov*Math.PI/360),x=m*Math.sqrt(1+1/(y*b)**2),S=t*_*x*b,C=.061*Math.sin(2*Math.PI*c)*x*b,w=Yt(d,.01,.49),T=Math.max(.01,-p.z),E=qt(T,x,w);p.x=(p.x/T*(1-w)+(n.x*S-n.y*C)/x)*E,p.y=(p.y/T*(1-w)+(n.y*S+n.x*C)/x)*E,p.z=-E,e.root.position.copy(p.applyQuaternion(s.orientation)).add(s.eye),e.root.scale.setScalar(m),e.root.visible=d<.82}function v(e,i,a,o,s,l){let{fold:d}=e,m=Yt(o,.05,.48)*(1-Yt(o,.51,.94)),g=t.fx;n.set(Math.cos(i.angle),Math.sin(i.angle)).multiplyScalar(d.direction),c.bend.value=m*(g===`off`?0:g===`low`?.62:1),c.epoch.value=o,c.ratio.value=s,c.grain.value=r.clamp(l/680,.8,2.25),c.outgoing.value.copy(d.source),c.incoming.value.copy(d.target),c.seedAngle.value=d.phase,f.setDrawRange(0,g===`low`||t.quality===`performance`?2380:u),p.visible=c.bend.value>.001;let v=Yt(o,0,.17)*(1-Yt(o,.83,1));for(let t of Object.values(a)){let n=t.root,r=t.foldPose??={root:n,pos:new I,scale:new I};r.visible=n.visible,r.pos.copy(n.position),r.scale.copy(n.scale),h.push(r),t.b.id===d.a.id||t.b.id===d.b.id?_(t,t.b.id===d.a.id?-1:1,e,i,o,s):v>.998?n.visible=!1:n.scale.multiplyScalar(1-v)}return c}return{compose:v,restore:g,reset(){p.visible=!1,c.bend.value=0}}}var en=`
 uniform float elapsed, power, progress, ratio, gate, roll, advance, tint, insertion;
 uniform vec2 bearing;
 const float PI=3.14159265;
 const float TAU=6.2831853;
 mat2 spin2(float a){float x=cos(a),y=sin(a);return mat2(x,y,-y,x);}
 vec2 dir(float a){return vec2(cos(a),sin(a));}
 vec2 drift(float z){
    float t=elapsed*.86;
    return (bearing+gate*vec2(.114*sin(t+z*.22),.13*cos(t*.82+.25*z)))*smoothstep(.1,7.,z);
 }
 vec4 project(vec3 p){
    return vec4((p.xy+drift(p.z)*p.z)/vec2(ratio,1.),.1,p.z);
 }
 float vein(float a,float z){
    return .53*sin(3.*a+.32*z+elapsed*.95)+.31*cos(5.*a-.71*z-elapsed*.37)+.16*cos(8.*a-.45*z+elapsed);
 }
 vec3 iridescence(float w){
    vec3 cool=mix(vec3(.15,.53,.96),vec3(.36,.23,.84),tint);
    return mix(mix(cool,vec3(.67,1.,.94),smoothstep(.1,.67,w)),vec3(1.,.59,.27),smoothstep(.79,1.,w));
 }
`,tn=e=>({value:e}),nn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function rn(e,n){let r=K(6502),a=new i;e.add(a);let o={elapsed:q(),power:q(),ratio:q(1),gate:q(),progress:q(),roll:q(),advance:q(),tint:q(),insertion:q(),bearing:tn(new m)};function s(e,t,n,r,i=2){let s=new R({uniforms:o,vertexShader:en+t,fragmentShader:en+n,transparent:!0,blending:i,depthTest:!1,depthWrite:!1,side:2,forceSinglePass:!0}),l=new c(e,s);return l.renderOrder=r,l.frustumCulled=!1,a.add(l),l}let l=s(new U(2,2),`
 varying vec2 point;
 void main(){
   point=position.xy*vec2(ratio,1.)-drift(17.);
   gl_Position=vec4(position.xy,0.,1.);
 }`,`
 varying vec2 point;
 void main(){
   vec2 p=point;
   float a=atan(p.y,p.x+.00001),d=length(p);
   float arrive=smoothstep(.48,.88,progress);
   float radius=.077+.043*(1.-gate)+arrive*arrive*.65;
   // A real break-through. The rim clears the viewport before the last
   // particles coast to rest, even on an ultrawide display.
   float release=smoothstep(.525,.82,progress);
   radius=mix(radius,.077+release*mix(1.95,1.18*length(vec2(ratio,1.)),release),insertion);
   float x=a+roll-.5*advance;
   float warp=sin(3.*x+advance*.35)*.017+cos(2.*x-.1*advance)*.032;
   float edge=d-radius*(1.+warp);
   float streak=pow(.5+.5*sin(x+.45),3.);
   float heat=.22+.58*streak+.25*(.5+.5*cos(10.*x+72.*edge));
   float horizon=exp(-abs(edge)*175.)*.82+exp(-abs(edge)*37.)*.55;
   float core=exp(-length(vec2(p.x,p.y*3.8))*8.);
   float halo=exp(-abs(edge)*6.5);
   vec3 c=vec3(.002,.005,.016)+vec3(.046,.13,.22)*halo;
   c+=heat*horizon*mix(vec3(.23,.68,1.1),vec3(1.46,.78,.28),streak);
   c+=vec3(.38,.77,.96)*(.22+heat*.8)*exp(-abs(edge)*740.);
   c+=vec3(.6,.73,.96)*core*(.16+.6*arrive);
   c+=vec3(.7,.93,1.)*exp(-abs(p.y+.055*p.x)*540.-abs(p.x)*3.8)*(.15+arrive);
   c+=vec3(.97,.96,.81)*exp(-d*168.)*(.45+1.4*arrive);
   float openness=1.-smoothstep(.5,.79,progress)*(1.-smoothstep(-.11,.05,edge));
   openness=mix(openness,1.-smoothstep(.525,.612,progress)*(1.-smoothstep(-.052,.028,edge)),insertion);
   gl_FragColor=vec4(c,gate*openness);
 }`,81,1),u=s(new U(1,1,248,132),`
 varying vec3 pos;varying vec2 sheet;
 void main(){
   float z=.28+18.*pow(uv.y,1.83);
   float a=uv.x*TAU;
   float n=vein(a,z);
   float angle=a+.142*z+roll+.102*sin(z*.66+elapsed)+.084*n;
   float r=1.27+.27*n+.1*cos(7.*a+z*.76)+.054*cos(18.*a-.75*z+elapsed);
   r+=.11*sin(2.6*z+advance*1.55+2.*a);
   r*=1.+.34*(1.-gate)+.95*smoothstep(.58,.9,progress);
   r+=insertion*z*1.9*smoothstep(.552,.819,progress);
   sheet=vec2(a,z);
   pos=vec3(dir(angle)*r,z);gl_Position=project(pos);
 }`,`
 varying vec3 pos;varying vec2 sheet;
 void main(){
   float a=sheet.x,z=sheet.y,t=elapsed;
   float field=vein(a,z);
   float w=a+field*.108+.063*cos(z*.73+2.*a+t);
   float q=z+advance;
   float sine=sin(w*21.+4.*field+.74*sin(z*.64+3.*a+t));
   float stripe=.5+.5*cos(7.*w+2.*field);
   float rib=pow(.5+.5*sin(q*2.87+3.*a+field*1.17),11.);
   float filament=abs(sine);
   float fibre=exp(-filament*11.)*(1.-smoothstep(.08,.95,fwidth(sine)));
   float marble=.5+.5*cos(47.*w+5.*sin(12.*a+z*.32+t)+z*.74);
   vec3 N=normalize(cross(dFdx(pos),dFdy(pos)));
   float rim=pow(1.-min(1.,abs(dot(normalize(pos),N))),3.);
   float energy=.48+.52*sin(5.*a+field+z*.34+elapsed*.76);
   vec3 dye=iridescence(.45+.37*sin(w*3.-.11*z+elapsed*.34)+.21*field);
   float light=(.045+.17*stripe+.105*marble)*(.46+rim);
   light+=fibre*(.16+.39*stripe)+.21*pow(max(0.,stripe),11.)+.24*rib*stripe;
   float depth=smoothstep(.24,.86,z)*(1.-smoothstep(10.,18.,z));
   gl_FragColor=vec4(dye*light,gate*depth*(.26+.71*energy)*.82);
 }`,82);function d(e,n){let i=new P,a=new U(1,1,1,n);i.index=a.index,i.attributes=a.attributes;let o=new Float32Array(e*4);for(let e=0;e<o.length;e++)o[e]=r();return i.setAttribute(`seed`,new t(o,4)),i.instanceCount=e,i}let f=s(d(520,76),`
 attribute vec4 seed;
 varying vec4 pigment;varying float side;
 void main(){
   float a=TAU*seed.x;
   float z=.3+16.5*pow(uv.y,1.65);
   float n=vein(a,z);
   float angle=a+roll+.14*z+.13*n+.03*sin(z*1.65+5.*a+elapsed);
   float width=(.0012+.009*pow(seed.y,9.))*(1.+z*.17);
   side=uv.x*2.-1.;
   float r=(.96+.24*n+.17*seed.z+.08*cos(z*.71+seed.y*2.))
    *(1.+.44*(1.-gate)+smoothstep(.58,.88,progress));
   r+=insertion*z*1.87*smoothstep(.556,.825,progress);
   vec2 p=dir(angle)*r+dir(angle+1.14)*width*side;
   float bell=.5+.5*cos((z+advance)*(.55+.19*seed.y)+seed.w*21.);
   float light=.017+.25*pow(bell,6.)+.26*pow(seed.w,6.);
   float edge=smoothstep(.38,1.21,z)*(1.-smoothstep(10.,16.,z));
   pigment=vec4(iridescence(seed.z),light*gate*edge*(.6+.4*sin(3.*a+elapsed+z*.33)));
   gl_Position=project(vec3(p,z));
 }`,`
 varying float side;varying vec4 pigment;
 void main(){gl_FragColor=vec4(pigment.rgb,pigment.a*(1.-abs(side)));}
 `,83),p=s(d(5200,5),`
 attribute vec4 seed;varying vec4 pigment;varying vec2 coord;
 void main(){
   float k=seed.w;
   float life=fract(seed.z+advance*(.086+.038*seed.x));
   float z=.075+(1.-life)*8.5;
   float tail=uv.y*power*(.11+.95*pow(k,5.))*(.56+gate*.8);
   float depth=z+tail;
   float a=seed.x*TAU+roll*.65+gate*(depth*.054+.047*sin(depth*.93+seed.y*TAU));
   float r=.16+2.9*pow(seed.y,.73);
   float driftOut=smoothstep(.54,.94,progress)*insertion;
   a+=driftOut*(.52+.45*seed.y)+tail*driftOut*.74;
   r+=driftOut*depth*.39;
   vec2 pos=dir(a)*r;
   float w=(.00041+.00148*pow(k,7.))*(.33+depth*.4)*(1.+1.1*driftOut);
   pos+=dir(a+1.57)*w*(2.*uv.x-1.);
   float density=smoothstep(.01,.18,life)*(1.-smoothstep(.937,1.,life));
   float light=power*power*(.13+.83*pow(k,4.))*(.44+.64*life);
   vec3 col=iridescence(fract(seed.y*10.));
   pigment=vec4(mix(col,vec3(.93,.99,1.),.18+.5*k),density*light);
   coord=uv;gl_Position=project(vec3(pos,depth));
 }`,`
 varying vec4 pigment;varying vec2 coord;
 void main(){
    float v=1.-abs(2.*coord.x-1.);
    gl_FragColor=vec4(pigment.rgb,pigment.a*v*(1.-coord.y)*smoothstep(0.,.055,coord.y)*1.7);
 }`,84),h=s(d(176,32),`
 attribute vec4 seed;varying vec4 dye;varying vec2 coord;
 void main(){
   float p=smoothstep(.51,.987,progress);
   float coast=1.-(1.-p)*(1.-p);
   float span=pow(seed.z,4.);
   float j=uv.y*(.025+.69*span)*(1.-p*.78);
   float phase=seed.x<.5?-.47:2.67;
   float a=phase+coast*1.77-j*1.8+seed.z*.38+(seed.w-.5)*(.11+.6*p);
   float reach=.06+(.39+1.48*seed.y)*coast;
   float radius=reach*exp(-.75*j)*(1.+.06*sin(a*4.+seed.z));
   vec2 axis=dir(a);
   float side=uv.x*2.-1.;
   float thick=(.00125+.0036*pow(seed.w,9.))*(.65+.75*radius);
   vec2 pos=axis*(radius+side*thick)+drift(17.);
   float light=smoothstep(.515,.69,progress)*(1.-smoothstep(.77,.98,progress));
   float gain=(.1+.71*pow(seed.w,3.))*(1.-smoothstep(.02,.96,uv.y));
   dye=vec4(mix(vec3(.54,.85,1.),vec3(1.,.78,.48),step(.5,seed.x)),light*gain);
   coord=uv;
   gl_Position=vec4(pos/vec2(ratio,1.),.1,1.);
 }`,`
 varying vec4 dye;varying vec2 coord;
 void main(){
   float flank=1.-abs(2.*coord.x-1.);
   float gain=(.33*flank+1.15*pow(max(0.,flank),3.))*smoothstep(0.,.073,coord.y);
   gl_FragColor=vec4(dye.rgb,dye.a*gain);
 }`,85);return a.visible=!1,(e,t,r,i,s,c,d=!1)=>{let m=i>0&&!n.reduced&&n.fx!==`off`;if(a.visible=!!m&&e>.01&&e<.99,!a.visible)return;let g=n.quality===`performance`||n.fx===`low`,_=(g?.69:1)*i,v=nn(.12,.435,e)*(1-nn(d?.644:.582,d?.83:.91,e))*Math.min(1,i*1.55);o.insertion.value=+!!d,h.visible=d&&e>.5&&e<.98,h.geometry.instanceCount=g?66:176;let y=nn(0,1,e),b=i>.85?5.9:2.45;if(o.elapsed.value=t,o.power.value=Math.sin(Math.PI*e)**1.48*_,o.ratio.value=r,o.progress.value=e,o.gate.value=v,o.tint.value=s,o.roll.value=.19*s+.63*y+Math.sin(4*e)*.09,o.advance.value=(1.1*e+y*2.34)*b,d&&e>.52){let t=.52,n=(e-t)/.48,r=1.1*t+2.34*nn(0,1,t);o.advance.value=b*(r+4.604384*.48*n*(1-n*.5)),o.power.value=Math.max(o.power.value,_*.81*(1-nn(.535,.977,e))),o.roll.value+=.53*nn(.52,.967,e)}o.bearing.value.set(c.x*.114,c.y*.089),p.geometry.instanceCount=g?1450:n.fx===`high`?5200:3500,f.geometry.instanceCount=g?144:n.fx===`high`?520:360,l.visible=u.visible=f.visible=v>.002}}function an(e,t){let n=new i;e.add(n);let r=q(0);for(let e=0;e<5;e++){let i=new U(1,1,660,18),a=new R({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{time:t,phase:r,band:q(e)},vertexShader:`varying vec2 q;uniform float band,time,phase;varying float amp;
     void main(){
       float a=uv.x*6.28318530718;
       float t=time*.16+phase*3.;
       float u=sin(a*7.+cos(a*5.+t)*1.8+.33*band+t);
       float f=sin(a*15.+u+t*.7)*.018+.041*u;
       float p=.33+band*.038+f+.18*sin(a*2.+t*.6)+.017*uv.y*cos(25.*a);
       float h=1.012+uv.y*(.068+.031*abs(u)+.011*cos(a*17.+t));
       vec3 ray=vec3(sin(p)*cos(a),cos(p),sin(p)*sin(a));
       amp=.55+.45*sin(4.*a+band*.3+t);q=uv;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(ray*h,1.);
     }`,fragmentShader:`varying vec2 q;uniform float band,time,phase;varying float amp;
      void main(){
       float a=q.x*6.2831853,t=time*.51+phase;
       float hair=.58+.21*sin(a*193.+cos(a*23.+t)*3.+t)+.21*sin(a*131.-t);
       float glow=smoothstep(.0,.14,q.y)*pow(clamp(1.-q.y,0.,1.),1.74);
       vec3 col=mix(vec3(.1,1.,.68),vec3(.3,.3,1.),smoothstep(.1,.72,q.y));
       col+=vec3(.92,.2,.59)*pow(max(q.y,0.),3.);
       gl_FragColor=vec4(col,glow*hair*(.26+.74*amp)*.92);
      }`}),o=new c(i,a);o.frustumCulled=!1,n.add(o)}return{hide(){n.visible=!1},draw(e,t,i){n.visible=!0,n.position.copy(e),n.rotation.set(.35,.12+.41*i,.1),n.scale.setScalar(t),r.value=i;let a=-.88+1.83*i,o=1.23+.12*Math.cos(X*i);return{eye:e.clone().add(J(Math.sin(a)*.75,o,Math.cos(a)*.75).multiplyScalar(t)),center:e.clone().add(J(-.16,.91,-.06).multiplyScalar(t)),up:J(0,1,0),fov:59}}}}var on=e=>Math.min(1,Math.max(0,e)),sn=e=>on(e)**2*(3-2*on(e)),cn=r.lerp,ln=J(0,1,0),un=(e,t,n=45,r=ln)=>({eye:e,center:t,fov:n,up:r});function dn(e,t,n,r,a){let o=new i;e.add(o);let s={aurora:16,rings:15,eclipse:17,shadow:17,scale:24,earthrise:12,skim:14,sound:999999,flare:7,storm:13,pole:14,surface:9},c=be(o,new b(.014,9e-4,8,60),xe(16767634)),l=Y(`#ffe0aa`,.11,.11,.7);c.add(l);let u=new ne,d=new i,f=J(568,1.12,538);u.background=new M(529700),u.add(d),d.position.copy(f),d.scale.setScalar(100);let p,m=!1,h,g;async function _(){if(m)return;m=!0,h=Oe(d,{suit:{value:J(.18,.86,1)},time:n}),h.root.scale.setScalar(.01),h.root.visible=!0,h.root.rotation.y=-1.1;let e=be(d,new B(.019,64),new R({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;void main(){float r=length(q-.5);gl_FragColor=vec4(.19,.83,1.,.44*exp(-r*8.)+.3*exp(-220.*abs(r-.28)));}`}));e.rotation.x=-Math.PI/2;for(let e=1;e<=4;e++){let t=be(d,new A(.01*e,.01008*e,128),xe(4757141,.32/e));t.rotation.x=-Math.PI/2,t.position.y=-16e-5}let t=be(d,new A(.009,.00925,40),xe(7068609));t.rotation.x=-Math.PI/2;let i=be(d,new G(.012,.014,.012,64),we(n,.52,.14));i.position.y=-.006;try{let[{makeDistrict:e},t,n]=await Promise.all([ce(()=>import(`./london-district-zW_ExfZF.js`),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url),fetch(`./geo/london-osm.json`).then(e=>e.json()),fetch(`./terrestrial/streets.json`).then(e=>e.json()).catch(()=>({roads:[]}))]);if(x)return;p=e(a,u,t,n.roads,f,innerWidth<750,{night:1,levels:[1,1,1,1,1,1],chart:1,activity:1}),r.invalidate()}catch{r.hint(`The city model could not load. The rest of the journey is available.`)}}function v(){let e=[],t=K(471),r=[];for(let n=0;n<65e3;n++){let i=t()*X,a=n<3e4?t()*X:Math.floor(t()*18)*X/18+.004*t()+i*1.8,o=n<3e4?.48+.08*t():.58;e.push(i,a,o),r.push(t(),t(),t())}let i=new O;i.setAttribute(`position`,new y(e,3)),i.setAttribute(`seed`,new y(r,3));let a={value:0},s={value:0},c=new R({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:n,level:a,band:s},vertexShader:`attribute vec3 seed;uniform float time,level,band;varying vec3 hue;
       void main(){
       float a=position.x,b=position.y,r=position.z;
       float beat=level*.65+.12*band;
       float R=1.48+sin(4.*a+time*.6)*(.22+beat)+cos(3.*a-2.*b-time*.26)*.14;
       vec3 p=vec3(cos(a)*(R+r*cos(b)),r*sin(b)+(.7+beat)*cos(a*3.+time*.52),sin(a)*(R+r*cos(b)));
       p+=normalize(p)*sin(a*24.+b*8.+time)*band*.25;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
       gl_PointSize=1.3+seed.y*1.65+2.8*beat;
       hue=.56+.43*cos(a+b*.22+vec3(.0,2.,4.)+time*.26);
       }`,fragmentShader:`varying vec3 hue;void main(){gl_FragColor=vec4(hue,.89*exp(-12.*pow(length(gl_PointCoord-.5),2.)));}`}),l=new z(i,c);return o.add(l),l.frustumCulled=!1,{points:l,level:a,band:s}}let x=!1,S;function C(){o.visible=!1,S?.hide(),d.visible=!1,c.visible=!1;let{earth:e,moon:n,sun:i}=t.nodes;for(let t of[e,n,i])t.root.scale.setScalar(t.b.r),t.restore&&(t.pos.copy(t.restore),delete t.restore);t.nodes.earth.bin?.umbra(null),t.group.visible=!0,t.galaxy.visible=!1,g&&(g.points.visible=!1),r.hint(``),r.shutter(0)}function w(e){for(let n of Object.values(t.nodes))n.root.visible=e.includes(n.b.id)}function T(e,n,r){let i=t.nodes[e];i.restore||=i.pos.clone(),i.pos.copy(n),i.root.scale.setScalar(r)}function E(e,i,a,s,l,u,p){let m=t.nodes[s],y=m.b.r,b=m.pos,x=n.value,C=innerWidth<innerHeight,E=C?1.6:1;if(o.visible=!0,e===`aurora`)return w([`earth`]),S??=an(o,n),m.bin?.update(x,u,J(-.43,-.98,.06).normalize(),1),S.draw(b,y,i);if(e===`rings`){let e=t.pass(i);if(e)return w([`saturn`,`titan`]),un(e.position.clone().multiplyScalar(y).add(b),e.target.clone().multiplyScalar(y).add(b),58,e.up)}if(e===`sound`)return w([]),g??=v(),g.points.visible=!0,g.points.rotation.set(.54+p.y*.34,x*.17+p.x,.18),g.level.value=l.reduced?0:r.energy(),g.band.value=l.reduced?0:r.energy(!0),un(J(0,0,6.2*E),J(0,0,0),48);if(e===`eclipse`||e===`shadow`){if(w([`earth`,`sun`,`moon`]),T(`sun`,J(0,0,-18),2.42),T(`moon`,J((i-.5)*4.78,.015,-3),.55),T(`earth`,J(0,0,1.9),.9),e===`shadow`){let e=t.nodes.earth.bin;e?.update(x,u,J(0,0,-1),1);let n=(i-.5)*2.86;return e?.umbra(J(Math.sin(n),.12,-Math.cos(n)).normalize()),un(J(.36+.6*i,.59,-.94),J(0,.03,1.9),44)}return t.nodes.earth.root.visible=!1,t.nodes.moon.bin?.update(x,u,J(0,0,-1),1),un(J(0,0,.98),J(0,0,-18),C?43:30)}if(e===`earthrise`){w([`earth`,`moon`]),T(`earth`,J(.31,1.67,-11),1.35),T(`moon`,J(0,-2.6,0),3.07),m.bin?.update(x,u,J(-.78,.21,.32).normalize(),1);let e=3.62+i*.59;return un(J(-.72+i*1.15,-.45+2.13*sn(i),e),J(0,1.14,-5),C?50:33)}if(e===`scale`){if(_(),h?.pose(0,0,x),i<.45){w([]),d.visible=!0;let e=on(i/.45),t=4.2*1040**sn(e),n=.074+1.1*e,a=2.15+1.94*sn(e*1.15);r.hint(e<.32?`01 / Human scale`:e<.65?`02 / The riverbank`:`03 / Central London · © OpenStreetMap contributors`),r.shutter(sn((i-.407)/.043));let o=f.clone().add(J(0,.89,0));return{...un(o.clone().add(J(Math.sin(a)*t*Math.cos(n),Math.sin(n)*t,Math.cos(a)*t*Math.cos(n))),o,49),city:!0}}d.visible=!1,r.shutter(1-sn((i-.45)/.04));let e=1.78+sn((i-.45)/.365)**2*57,n=t.nodes.earth.bin;if(n&&i<.68){let e=sn((i-.515)/.165);n.group.rotation.set(cn(.898,.35,e),cn(-Math.PI/2,-1.3+x*.019,e),.12*e),n.illuminate(J(-.3,.66,.78).normalize())}let a=t.nodes.earth.pos.clone();if(i<.65&&w([`earth`,`moon`]),i>.77){let e=sn((i-.77)/.23);return t.galaxy.visible=!0,t.galaxy.children[0].material.opacity=.7*e,t.galaxy.children[1].material.opacity=e,t.group.scale.setScalar(1-e*.999),un(J(0,28+e*117,50+e*95),J(0,0,0),52)}r.hint(i<.549?`04 / Across a continent`:i<.69?`05 / Earth and Moon`:`06 / Solar neighbourhood`);let o=a.multiplyScalar(1-sn((i-.56)/.225));return un(o.clone().add(J(0,e*.48*sn((i-.51)/.15),e)),o,50)}if(me[e]&&m.bin?.pointAt){let n=me[e];t.mode(s,`site`);let r=m.bin.pointAt(n[1],n[2],1).normalize(),a=b.clone().addScaledVector(r,y*1.013),o=ln.clone().addScaledVector(r,-r.y).normalize(),l=J().crossVectors(r,o),d=a.clone().addScaledVector(r,y*(.86-.65*sn(i))).addScaledVector(l,y*(1-sn(i))*.4).addScaledVector(o,-y*.09);return c.position.copy(a),c.visible=!0,c.quaternion.setFromUnitVectors(J(0,0,1),r),c.scale.setScalar(y*(.74+.1*Math.cos(2*x))),m.bin.update(x,u,r.clone().addScaledVector(o,.92).normalize(),1),un(d,a,44,o)}if(e===`storm`&&m.bin?.pointAt){let e=m.bin.pointAt(...s===`jupiter`?[-21,-47]:[-19,14],1).normalize(),t=ln.clone().addScaledVector(e,-e.y).normalize(),n=J().crossVectors(e,t),r=sn(i),a=Math.sin(r*Math.PI),o=b.clone().addScaledVector(e,y*(3.1-1.8*a)).addScaledVector(n,y*(.61-1.22*r));return m.bin.update(x,u,e.clone().addScaledVector(t,.5).normalize(),1),un(o,b.clone().addScaledVector(e,y*.9),45,t)}if([`skim`,`flare`,`storm`,`surface`,`pole`].includes(e)){let t=sn(i),n=e===`skim`||e===`storm`,r=e===`pole`?t*2.18:Math.sin(t*Math.PI)*.17-.13,a=(e===`storm`?-.76:-.92)+t*(e===`pole`?.56:1.92),o=(3.66-(3.66-(e===`flare`?1.74:n?1.19:1.64))*Math.max(0,Math.sin(i*3.14159))**.76)*y,s=J(Math.sin(a)*Math.cos(r),Math.sin(r),Math.cos(a)*Math.cos(r)),c=J(-Math.sin(r)*Math.sin(a),Math.cos(r),-Math.sin(r)*Math.cos(a));return un(b.clone().addScaledVector(s,o),b.clone().addScaledVector(c,y*(e===`storm`?-.24:.75)*Math.sin(i*3.14)),47,c)}return a}return{reset(){C(),t.group.scale.setScalar(1)},draw(e,n,...i){return e===`scale`&&(t.group.scale.setScalar(1),n>.77&&r.hint(`07 / A spiral galaxy · artistic view`)),E(e,n,...i)},length:e=>s[e]||10,renderCity(e){p?p.draw(e,n.value,!0,performance.now()):a.render(u,e)},dispose(){x=!0,p?.dispose(),ye(u),ye(o)}}}var fn=new I(0,1,0),{clamp:pn,smoothstep:mn,lerp:hn}=r;function gn(e,t,n,r,{reverse:i=!1,pitch:a,yaw:o}={}){let s=t.nodes.earth;if(!s||n>=1)return e;let c=pn((n-.52)/.48,0,1),l=mn(c,0,1),{eye:u,center:d,up:f,fov:p}=e,m=1-mn(r,.5,1.25),h=s.b.r,g=s.pos,_=u.length(),v=Math.atan2(u.x,u.z),y=Math.asin(pn(u.y/_,-1,1)),b=i?-1:1,x=(a??y)<0?-1:1,S=g.clone().normalize(),C=g.clone().addScaledVector(S,h*(2.01+m*.89)).addScaledVector(S.clone().cross(fn),-b*h*(.81-.58*m));C.y+=x*h*(1.04+.18*m);let w=Math.atan2(C.x,C.z),T=Math.asin(C.y/C.length()),E=o??v,D=Math.atan2(Math.sin(E-w),Math.cos(E-w))+Math.atan2(Math.sin(v-E),Math.cos(v-E)),O=1-(1-c)**2*(1+1.57*c),k=mn(c,.03,.98),A=C.length()*(_/C.length())**O,j=Math.sin(Math.PI*l),M=1-mn(Math.abs(y),.08,.31),ee=.144*j+.178*M*mn(c,.18,.69)*(1-mn(c,.76,1)),N=pn(hn(T,y,k)+x*ee,-1.55,1.55),P=w+D*mn(c,.08,.94)+b*.23*j,F=new I().setFromSphericalCoords(A,Math.PI*.5-N,P);F.lerp(u,mn(c,.934,1));let te=g.clone().multiplyScalar(.888).lerp(d,mn(c,.01,.68)),L=fn.clone().lerp(f,mn(c,.37,1)).normalize();return L.applyAxisAngle(F.clone().sub(te).normalize(),b*(-.23*(1-l)+.36*j)),{eye:F,center:te,up:L,fov:hn(62+m*4,p,l)+4*j}}var _n=`
uniform vec4 paths[3]; // current angle, radius, body size, signed angle to end
uniform float echo, anchor, clock, bend, show;
attribute float rank;
varying vec2 uvTrace;
varying vec4 light;
varying float kind;
void main(){
  int key=int(position.z+.5);
  vec4 track=paths[key];
  bool pin=key==2;
  bool line=rank<0.;
  float t=line?position.x:rank;
  float angle=track.x+track.w*t;
  vec2 horizontal=vec2(cos(angle),sin(angle));
  vec3 p=vec3(horizontal.x,0.,horizontal.y)*track.y;
  vec4 eye=modelViewMatrix*vec4(p,1.);
  vec3 hue=key==0?vec3(.32,.87,1.):key==1?vec3(1.,.78,.51):vec3(1.,.85,.48);
  float energy=(pin?anchor:echo)*show;
  if(line){
    // Expand projected splines across the screen-normal of their tangent.
    // This retains thread weight as the camera crosses the orbital plane.
    vec2 d=normalize((modelViewMatrix*vec4(-horizontal.y,0.,horizontal.x,0.)).xy+vec2(.00001));
    eye.xy+=vec2(d.y,-d.x)*(.177*position.y);
    energy*=pin?.56:(1.-t)*.67;
    uvTrace=position.xy;
    kind=-1.;
  }else{
    float radius=pin?1.72:1.04-.24*t;
    eye.xy+=position.xy*track.z*radius;
    if(!pin)energy*=.84-.52*t;
    uvTrace=position.xy;
    kind=pin?1.:0.;
  }
  light=vec4(hue,energy);
  gl_Position=projectionMatrix*eye;
}`,vn=`
uniform float clock,bend;
varying vec2 uvTrace;
varying vec4 light;
varying float kind;
float bell(float x){return exp(-x*x);}
void main(){
  float ink;
  if(kind<-.5){
    float y=abs(uvTrace.y);
    float t=uvTrace.x;
    float core=bell(7.*y);
    float current=bell(12.*(fract(t+.19*clock)-.5));
    ink=(core+.24*bell(1.9*y))*(.69+current*(.84+.48*bend));
  }else{
    float r=length(uvTrace);
    float a=atan(uvTrace.y,uvTrace.x);
    float rim=bell((r-.65)*19.);
    float shine=.56+.44*cos(a-.58);
    ink=rim*shine+.17*bell((r-.61)*5.)+.24*bell(r*8.);
    if(kind>.5){
      float tick=pow(abs(cos(a*2.)),164.);
      float orbit=bell((r-.81)*37.);
      float pulse=.5+.5*sin(clock*2.1);
      ink=.42*rim+bell((r-.65)*47.)+.18*bell((r-.64)*6.);
      ink+=tick*smoothstep(.71,.77,r)*(1.-smoothstep(.84,.93,r));
      ink+=orbit*(.4+.6*pulse)*smoothstep(-.46,.9,cos(a*4.+clock*.56));
      ink+=.32*shine*bell((r-.56)*28.);
    }
  }
  gl_FragColor=vec4(light.rgb*ink*light.a,1.);
}`;function yn(e,t){let r=Array.from({length:3},()=>new n),i={paths:q(r),clock:t.clock,bend:t.bend,anchor:q(),echo:q(),show:q()},a=[],o=[],s=[];for(let e=0;e<3;e++){for(let t=0;t<=128;t++){let n=s.length;a.push(t/128,-1,e,t/128,1,e),s.push(-1,-1),t<128&&o.push(n,n+1,n+2,n+2,n+1,n+3)}for(let t=e===2?4:1;t<=4;t++){let n=s.length;a.push(-1,-1,e,-1,1,e,1,-1,e,1,1,e),s.push(t/4,t/4,t/4,t/4),o.push(n,n+1,n+2,n+2,n+1,n+3)}}let l=new O;l.setAttribute(`position`,new y(a,3)),l.setAttribute(`rank`,new y(s,1)),l.setIndex(o);let u=e(`Orbit memories`,c,l,_n,vn,i);u.renderOrder=1;let d=1,f=null,p;return function(e,t,n,a,o,s,c,l){let m=e.earth.b,h=e[n]?.b,g=a?Math.sign(a):d,_=Number.isFinite(o),v=g!==d||p!==h,y=_&&f!==o;v&&(i.echo.value<=.001||l===1)&&(d=g,p=h,v=!1),y&&(i.anchor.value<=.001||l===1)&&(f=o,y=!1),i.show.value=c;let b=i.echo,x=i.anchor;if(b.value=v?Math.max(0,b.value-l*1.21):b.value+(+!!s-b.value)*l,x.value=y?Math.max(0,x.value-l*1.21):x.value+(+!!_-x.value)*l,u.visible=i.anchor.value>.002||i.echo.value>.002,!u.visible)return;let S=fe(m,t);r[0].set(S,m.track,m.r,d*X/4),p?.period&&p!==m&&!p.parent?r[1].set(fe(p,t),p.track,p.r,d*X/4):r[1].set(0,0,0,0);let C=(t-(f??t))/ge(m);r[2].set(S,m.track,m.r,C%1*X)}}var bn=`
uniform float clock,drift,bend,polarity,crest,visibility,style,glow;
uniform vec4 wells[MASS_COUNT],discs[MASS_COUNT];
// Preserve the projected limb of each planet even where a transparent
// fold or a loose fibre passes between that body and the camera.
float clearance(vec3 view){
  vec2 direction=view.xy/max(.001,-view.z);
  float closest=6.;
  for(int i=0;i<MASS_COUNT;i++){
    vec4 b=discs[i];
    vec2 delta=b.xy+b.z*direction;
    if(b.z<0.)closest=min(closest,dot(delta,delta)/(b.w*b.w));
  }
  return .07+.93*smoothstep(.73,3.8,closest);
}
const float tau=6.283185307;
float sq(float x){return x*x;}
float hash(float x){return fract(sin(x*191.341)*8724.54);}
mat2 rotor(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 lapse(vec2 sheet,float loft,out float pressure){
  float radius=length(sheet);
  float sun=1./(1.+sq(radius*.12));
  pressure=sun;
  float pulse=radius*.40-clock*.43+drift*1.36;
  float wave=sin(pulse)*(.8+sin(radius*.135+clock*.59)*.55);
  float swell=exp(-sq((radius-crest*48.)*.18))*bend*sin(3.14159265*crest);
  sheet=rotor(sun*(.70+.44*bend)+wave*.01+polarity*bend*.20+swell*.17)*sheet;
  vec2 shear=vec2(0.);
  for(int i=0;i<MASS_COUNT;i++){
     vec4 b=wells[i];
     vec2 d=b.xy-sheet;
     float field=b.w/(1.+dot(d,d)*b.z);
     pressure+=field;
     shear+=d*field*.41;
  }
  sheet+=shear;
  float y=-2.25-sun*(3.7+5.4*bend)-(pressure-sun)*(2.7+1.23*bend)+wave*(.16+.72*bend)+swell*2.4;
  return vec3(sheet.x,y+loft,sheet.y);
}
vec3 lace(vec3 uv,out float pressure){
  float t=uv.x,u=uv.y,k=uv.z;
  float a=tau*.25*k-1.52;
  float r=2.3+pow(max(.00001,t),1.29)*64.;
  float wave=.13*clock+1.2*k;
  float turn=.168*clock+drift*.15+1.92*k;
  float curl=sin(t*11.81+1.7*u+wave)+.34*cos(t*19.+2.9*u-turn);
  float theta=a+2.44*log(r*.189+.075)+.49*u+.093*curl+.115*cos(t*5.7-wave)+.10*sin(turn);
  float seam=sin(12.*t-2.9*u+turn);
  float rise=.46*cos(t*10.+k*2.+turn*.32)+.52*curl+.31*seam+.41*u;
  float edge=.5-.5*sin(theta);
  float loft=smoothstep(2.,32.,r)*mix(5.2,15.9,edge)*rise;
  loft+=u*(1.25+2.6*cos(t*9.+wave))*smoothstep(3.,24.,r);
  vec2 sheet=vec2(cos(theta),sin(theta))*r;
  return lapse(sheet,loft,pressure);
}
vec3 spectrum(float warm){
  vec3 cyan=mix(vec3(.22,.56,1.),vec3(.31,.77,.86),warm);
  vec3 amber=vec3(1.,.69,.37);
  float hue=smoothstep(.22,1.33,warm+.39*polarity);
  vec3 col=mix(cyan,amber,hue);
  return mix(col,vec3(.81,.935,1.),.14+smoothstep(.42,.71,warm)*(1.-smoothstep(.72,.89,warm))*.42);
}
`,xn=`
float thread(float f,float width){
  float g= max(.0002,fwidth(f));
  float d= abs(fract(f-.5)-.5);
  return (1.-smoothstep(.0,width+g*.6,d))*min(1.,width*2./g)*(1.-smoothstep(.52,.98,g));
}
float beat(float x){
  float r=abs(fract(x)-.5);
  return exp(-r*r*175.)+.8*exp(-r*r*2350.);
}
`,Sn=bn+`
varying vec3 weave,view;
varying float lift;
varying float pressure;
void main(){
  weave=position;
  vec3 q=lace(position,pressure);
  vec4 s=modelViewMatrix*vec4(q,1.);
  view=s.xyz;
  lift=clearance(view);
  gl_Position=projectionMatrix*s;
}`,Cn=bn+xn+`
varying vec3 weave,view;
varying float lift;
varying float pressure;
void main(){
  float t=weave.x,u=weave.y,k=weave.z;
  float a=u*.5+.5;
  float seed=k*1.484;
  float fade=smoothstep(.095,.285,t)*(1.-smoothstep(.65,1.,t))*smoothstep(4.,26.,-view.z);
  fade*=smoothstep(0.,.14,a)*(1.-smoothstep(.67,1.,a));
  vec3 n=normalize(cross(dFdx(view),dFdy(view)));
  float facing=max(.02,abs(dot(n,normalize(view))));
  float sheen=pow(1.-facing,3.);
  float crosslight=sin(13.*t+seed+1.4*a+clock*.18);
  float grain=a+.012*sin(15.*t+seed+clock*.23)+.004*cos(22.*t+13.*a-clock*.29);
  float pulse=beat(t*2.4-.04*clock+.11*drift+.09*a+seed);
  float dye=.54+.33*cos(grain*15.+t*7.+k)+.12*crosslight;
  vec3 col=spectrum(dye);
  float fine=thread(grain*74.,.092),broad=thread(grain*9.,.023);
  float tracer=thread(grain*117.+t*.84,.09);
  float under=thread(t*95.+a*.88,.036);
  float flare=.36+.64*sq(sin(grain*17.+3.7*t+.12*clock));
  float crossing=thread(grain*11.,.058)*thread(t*53.,.09);
  float flux=.25+.28*crosslight*crosslight+.29*pulse+.17*bend+min(pressure,1.)*.24;
  float body= (.058+.092*sheen+.14*fine+.075*tracer+.035*under)*flare;
  body+=.12*broad*(.27+flare)+.45*crossing;
  body+=.28*thread(grain*3.+.51,.008)*(.3+flare);
  body+=.12*exp(-sq((a-.55)*24.))*flare;
  float mercury=.5+hash(floor(a*79.)+k*41.)*.46;
  vec3 radiance=mix(col,vec3(.8,.95,1.),.31*sheen+.15*pulse)*flux*body*mercury;
  radiance+=col*sheen*.072;
  gl_FragColor=vec4(radiance*visibility*fade*glow*lift,1.);
}`,wn=bn+`
attribute float phase;
varying vec3 light;
void main(){
 float u=position.y,t=fract(position.x-.064*drift-.002*clock);
 float k=position.z;
 float press;
 float gauss=(hash(phase*1223.)-.5)*(hash(phase*291.)-.5);
 float taper=min(1.,t*5.);
 vec3 q=lace(vec3(t,u,k),press);
 float d=pow(phase,6.);
 q+=vec3(gauss,sin(phase*882.)*.7,cos(phase*1839.))*(.1+3.5*d)*taper;
 vec4 p=modelViewMatrix*vec4(q,1.);
 gl_Position=projectionMatrix*p;
 float size=clamp(76./max(8.,-p.z),.4,2.2);
 float flicker=.54+.46*sin(clock*.74+48.*u+phase*71.);
 float fade=smoothstep(.12,.32,t)*(1.-smoothstep(.66,.97,t))*smoothstep(4.,20.,-p.z);
 fade*=clearance(p.xyz);
 float beacon=pow(phase,112.);
 light=spectrum(.54+.42*cos(u*7.+k+t*7.7)+.15*phase)*visibility*fade*(.12+flicker*.44+beacon*.98)*(.41+.26*bend);
 gl_PointSize=(1.5+1.3*d+5.1*beacon)*size;
}`,Tn=`
varying vec3 light;
void main(){
 vec2 p=gl_PointCoord-.5;
 float d=dot(p,p);
 gl_FragColor=vec4(light*(.8*exp(-d*23.)+.48*exp(-d*6.7))*(1.-smoothstep(.14,.25,d)),1.);
}`,En=bn+`
varying vec2 base;
varying vec3 view;
varying float pressure;
void main(){
 base=position.xy;
 vec3 p=lapse(base,.0,pressure);
 vec4 s=modelViewMatrix*vec4(p,1.);view=s.xyz;gl_Position=projectionMatrix*s;
}`,Dn=bn+xn+`
varying vec2 base;
varying vec3 view;
varying float pressure;
void main(){
  float r=length(base);
  float wind=drift*.67+clock*.15;
  float fade=1.-smoothstep(31.,57.,r);
  fade*=smoothstep(4.,26.,-view.z);
  vec2 uv=base*.334;
  float x=thread(uv.x,.013),y=thread(uv.y,.013);
  float grid=max(x,y),knot=thread(uv.x,.06)*thread(uv.y,.059);
  float detail=max(thread(uv.x*4.,.013),thread(uv.y*4.,.013));
  float wave=beat(.048*r+.1*wind);
  float edge=smoothstep(.37,.87,pressure);
  vec3 col=spectrum(.29+edge*.53+.06*wave);
  float ink=.19*grid+.08*detail+.56*knot+.012+.045*wave*grid;
  float glowline=thread((r+wind*.41)*.119,.0038)*wave*.33;
  vec3 light=col*ink*(.56+wave*.26+pressure*.61+bend*.27)+vec3(.9,.93,.88)*glowline;
  gl_FragColor=vec4(visibility*fade*light*mix(.23,1.45,style),1.);
}`,On=le.filter(e=>e.period);function kn(e,t){let n=[],r=[];for(let i=0;i<4;i++){let a=n.length/3;for(let o=0;o<=t;o++)for(let s=0;s<=e;s++)if(n.push(s/e,2*o/t-1,i),s<e&&o<t){let t=a+o*(e+1)+s;r.push(t,t+1,t+e+1,t+e+1,t+1,t+e+2)}}let i=new O;return i.setAttribute(`position`,new y(n,3)),i.setIndex(r),i}function An(e){let t=K(1783),n=new Float32Array(3*e),r=new Float32Array(e);for(let i=0;i<e;i++)n[i*3]=t(),n[i*3+1]=(t()+t()-1)*1.05,n[i*3+2]=Math.floor(4*t()),r[i]=t();let i=new O;return i.setAttribute(`position`,new V(n,3)),i.setAttribute(`phase`,new V(r,1)),i}function jn(e,t={}){let r=new i;r.name=`Fabric of Time`,r.visible=!1,e.add(r);let a={clock:q(),drift:q(),bend:q(),polarity:q(),crest:q(),visibility:q(),style:q(),glow:q(2.4),discs:q(On.map(()=>new n(0,0,-1,1e-4))),wells:q(On.map(e=>new n(0,0,1/(e.r*1.2+1)**2,.32+e.r*.4)))};function o(e,t,n,i,a,o){let s=new t(n,new R({name:e,defines:{MASS_COUNT:On.length},uniforms:o,vertexShader:i,fragmentShader:a,transparent:!0,side:2,depthWrite:!1,depthTest:!0,blending:2,forceSinglePass:!0}));return s.frustumCulled=!1,s.renderOrder=-3,r.add(s),s}let s={...a,visibility:q()},l=t.quality===`performance`||t.reduced||t.fx===`off`,u={...a,visibility:q()},d=o(`World lines`,c,new U(116,116,l?112:180,l?112:180),En,Dn,u),f=o(`Tidal silk`,c,kn(l?110:168,l?24:46),Sn,Cn,s),p=o(`Airborne fibres`,z,An(l?15e3:36e3),wn,Tn,s),m=yn(o,a),h=0,g=0,_=!0,v=1;function y({visible:e,dt:n=.016,days:i=0,velocity:o=0,force:c=0,direction:l=0,phase:y=0,nodes:b,camera:x,subject:S,mode:C=`silk`,echo:w=!0,anchor:T=null,low:E=!1}){if(!_)return;if(r.visible=!!e,!e){h=g=0,a.visibility.value=a.bend.value=0;return}let D=t.reduced||t.fx===`off`,O=D?1:1-Math.exp(-Math.min(.07,n)*5.6),k=a;h||(v=+!E,k.style.value=+(C===`geometry`)),h+=(1-h)*O,m(b,i,S,l||o,T,w,h,O);let A=C===`bare`||t.fx===`off`?0:1;k.visibility.value+=(A-k.visibility.value)*O,k.style.value+=(+(C===`geometry`)-k.style.value)*O,s.visibility.value=k.visibility.value*(1-k.style.value),D||(k.clock.value+=Math.min(.07,n)),k.bend.value+=((D?0:c)-k.bend.value)*O,k.polarity.value+=((l||Math.sign(o))-k.polarity.value)*O,g+=(Math.tanh(o/78)*1.65-g)*O,D||(k.drift.value+=g*Math.min(.07,n)),k.crest.value=y,v+=(+!E-v)*O,u.visibility.value=k.visibility.value*Math.max(v,k.style.value);for(let e=0;e<On.length;e++){let t=b[On[e].id].pos,n=k.wells.value[e];if(n.x=t.x,n.y=t.z,x){let n=k.discs.value[e].set(t.x,t.y,t.z,1).applyMatrix4(x.matrixWorldInverse);n.w=On[e].r}}f.visible=p.visible=s.visibility.value>.002,d.visible=u.visibility.value>.002,p.geometry.setDrawRange(0,9500+Math.round((p.geometry.attributes.position.count-9500)*v))}return{update:y,dispose(){_&&(_=!1,ye(r))}}}var Mn=r.clamp,Nn=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,Pn=e=>{let t=Mn(e,0,1);return t*t*(3-2*t)},Fn=Math.PI/180;function In(t,n,a){let o=document.createElement(`canvas`),s=o.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!s)throw Error(`Graphics acceleration unavailable`);let c=new re({canvas:o,context:s,antialias:!0,alpha:!1});c.setClearColor(198153),t.prepend(o),o.tabIndex=0,o.setAttribute(`aria-label`,`3D environment. Drag to orbit, pinch or scroll to zoom. Use the arrow keys to turn.`);let l=new ne,u=new e(46,1,.005,600),d=new AbortController,f=d.signal,p=q(0),h=Te(n),g=Ne(p,Z,n),_=Ve(p,innerWidth<740),v=ht(c,n,a),y=_t(c,n,v),b=new m,x=new i;x.add(g.root,_.particles),l.add(h.sky,x);let S=Gt(l,p,n),C=dn(l,S,p,a,c),w=$t(l,n),T,E=null,D=0,O=0,A=0,j=J(),M=_.u,ee=rn(l,n),P,F,I=!0,te=!1,L=0,R=0,z=0,B=``,V=``,H=``,U=null,W=0,ie=!0,G=1,ae=0,oe=0,se=0,le=0,fe=0,me=0,ge=``,be=!1,K,xe=!1,Se=0,Y=!1,X=!1,Ce=0,we,Ee=0,De=0,Oe=0,ke=0,Ae=0,je=0,Me=!1,Pe=0,Fe=0,Ie=new Map(Object.entries(he(`cameras`,{})||{})),Le=new Map,Re=new m,ze=new k,Be=J(0,0,0),He={yaw:0,pitch:.5,zoom:1},Ue={...He},We={eye:J(0,0,5),center:J(0,0,0),up:J(0,1,0),fov:46},Ge=new Map,Ke=new Map,qe=new Map,Je=`http://www.w3.org/2000/svg`,Ye=document.createElementNS(Je,`svg`);Ye.setAttribute(`aria-hidden`,`true`),Ye.setAttribute(`class`,`guides`),t.append(Ye);for(let e of pe){let n=document.createElement(`button`);n.className=`orbtag`,n.hidden=!0,n.dataset.go=`world/`+e.id,n.innerHTML=`<i></i><span>`+e.name+`</span>`,n.setAttribute(`aria-label`,`Visit `+e.name),n.onpointerenter=()=>{ge=e.id,S.hover(ge),Z()},n.onpointerleave=()=>{ge=``,S.hover(``),Z()},t.append(n),Ge.set(e.id,n);let r=document.createElementNS(Je,`line`);Ye.append(r),Ke.set(e.id,r)}function Z(){I||document.hidden||te||L||(L=requestAnimationFrame(lt))}function Xe(){P=t.clientWidth||innerWidth,F=t.clientHeight||innerHeight,u.aspect=P/F,u.updateProjectionMatrix();let[e,r,i]=ue[n.quality]||ue.auto,a=Math.min(Math.max(devicePixelRatio,n.quality===`auto`?1:1.12),e,Math.sqrt((n.quality===`auto`?208e4:r*135e4)/(P*F)))*G;c.setPixelRatio(a),c.setSize(P,F,!1),M.pixels.value=Math.min(1.8,a*F/850+.24),_.setDensity(i*(n.fx===`low`?.66:1)*(n.quality===`auto`?.84*G:1)),Z()}function Ze(){if(!K){let e=Object.assign({"./bodies.js":()=>ce(()=>import(`./bodies-BYGJ-Azd.js`),__vite__mapDeps([8,1,2]),import.meta.url)})[`./bodies.js`];e&&(K=e().then(e=>S.setup(e,()=>{Z()})).then(()=>{be=!0,V&&H&&!U&&S.mode(V,H),Z()}).catch(e=>a.error(e)))}}function Qe(){(n.reduced||n.fx===`off`)&&_.reset(),n.reduced&&(Oe=0,ke=0,ie=!1,me=0,rt()),G=1,ae=oe=se=le=fe=0,Xe()}function $e(e,t,n,r={}){e.addEventListener(t,n,{...r,signal:f})}function et(){let e=J(0,0,0),t=J(0,1,0),r=ve(V),i=u.aspect<.85,a=58.85*Math.max(1.045,(i?1.28:1.52)/u.aspect)*Math.max(1,de/35.66)/Ue.zoom,o=48;if(r){let t=S.nodes[r.id];e.copy(t.pos),a=([`saturn`,`uranus`].includes(r.id)?6.68:r.id===`sun`?4.22:3.96)*Math.max(1,(r.id===`saturn`?1.04:.94)/u.aspect)*r.r/Ue.zoom,a=Math.max(r.r*(r.id===`saturn`?2.6:1.15),a),o=41}let s=J(Math.sin(Ue.yaw)*Math.cos(Ue.pitch),Math.sin(Ue.pitch),Math.cos(Ue.yaw)*Math.cos(Ue.pitch)),c=e.clone().addScaledVector(s,a);if(!n.reduced&&B!==`artifact`){let e=me?0:r?.r*.042||.55;c.x+=e*(b.x+.48*Math.sin(z*.24)),c.y+=e*(b.y+.34*Math.sin(z*.36))}return r?i?e.y-=a*.092:e.addScaledVector(J().crossVectors(s,t).normalize(),a*.147):(e.y-=a*(i?.029:.028),t.applyAxisAngle(s,i?-.85:-.14)),{eye:c,center:e,up:t,fov:o}}function tt(){B&&B!==`artifact`&&!H&&(Ie.set([B,V,H].join(`/`),{...He}),_e(`cameras`,Object.fromEntries(Ie)))}function nt(e,t=!0){xe=!1,Ee=0,Y=X=!1,Se=0,a.eclipse(!1),t&&tt();let[r,i,s]=e.split(`/`);v.view(e);let c=B,l=V,d=!!(H||s),f=d&&i===l&&[`rings`,`skim`,`surface`,`flare`,`storm`,`pole`,`jezero`,`olympus`].includes(s||H)&&(!H||!s);d&&!f&&c&&t&&!n.reduced&&!n.fast&&y.hold(),V&&S.mode(V,`normal`),B=r,V=r===`world`?i:``,H=s||``,o.style.cursor=B===`artifact`?`pointer`:`grab`,ge=``,S.hover(``),C.reset(),Oe=ke=0,Me=!1;for(let e of Ge.values())e.hidden=!0;if(Ye.style.display=`none`,pt(B)){U=null,W=0,me=0,je=z,Re.set(0,0),a.progress(0,!1),Z();return}if(B===`artifact`){U=null,W=0,Pe=z,_.reset(),De=0,Re.set(0,0),me=0,je=z,a.progress(0,!1),Z();return}Ze(),t||(Ie.delete([B,V,H].join(`/`)),_e(`cameras`,Object.fromEntries(Ie)));let p=V?{sun:-.35,mercury:.18,venus:.2,earth:-.22,moon:.11,mars:.32,saturn:-.15,jupiter:.16,uranus:-.42,neptune:.31,io:.28,europa:.32,titan:-.26}[V]??0:0,m=t&&Ie.get([B,V,H].join(`/`))||{yaw:p,pitch:V?V===`saturn`?.26:.14:.415,zoom:1};Object.assign(He,m),Object.assign(Ue,He),V&&H&&S.mode(V,H===`rings`?`normal`:H);let h=c===`artifact`&&r===`system`,g=c===`system`&&r===`system`||n.reduced||n.fast||!c||!t,b=z,x=!g&&!d&&c===`world`&&r===`world`&&n.fx!==`off`?Zt(ve(l),ve(V),pe.length):null,w=!g&&!d&&c===`system`&&r===`world`&&n.fx!==`off`,T=r===`system`&&!c&&t&&!n.reduced&&!n.fast&&n.fx!==`off`&&!window.atlasPaths?.active,E=T?3.35:g||pt(c)?0:x?x.duration:w?2.24:h?6.1:f?1.57:d?V===l?1.16:1.95:V===l?.72:V?2.84:2.12;E>1.2&&!n.reduced&&n.fx!==`off`&&a.warp?.(E,c===`artifact`,x),U=E?{start:b,duration:E,fold:x,approach:w,intro:h,entry:T,stageChange:d,continuity:f,from:u.position.clone(),look:We.center.clone(),up:u.up.clone(),fov:u.fov,fromBody:l}:null,je=z+E,W=0,ie=!n.reduced,Fe=0,(!U||d)&&H&&S.mode(V,H),n.reduced&&H&&(W=H===`eclipse`||H===`shadow`?.5:H===`earthrise`?.87:H===`rings`?.47:.61),a.progress(0,!!U),Z()}function rt(){v.moving&&v.skip(),U&&(H&&S.mode(V,H),U=null,je=z),B===`artifact`&&(Pe=z-15),Object.assign(Ue,He),Me=!0,a.progress(1,!1),a.endWarp?.(),Z()}function it(e){if(!U)return e;let t=Mn((z-U.start)/U.duration,0,1);if(t>=1)return U=null,a.progress(1,!1),a.arrive(),e;if(a.progress(t,!0),U.intro||U.entry)return gn(e,S,U.entry?.52+.48*t:t,u.aspect,Ue);if(U.fold)return Qt(U,e,t,u.aspect);if(U.stageChange)return e;let n=U.approach?1-(1-t*t)**4:Nn(t),i=Math.sin(n*Math.PI),o=e.eye.distanceTo(U.from),s=U.from.clone().lerp(e.eye,n);s.y+=i*o*.23,s.x+=i*o*.095*Math.sin((ve(V)?.index||3)*2.1);let c=U.look.clone().lerp(e.center,U.approach?Pn(t*1.74):Pn(t*1.15)),l=U.up.clone().lerp(e.up,n);return l.x+=(U.approach?.23:.088)*i,{eye:s,center:c,up:l.normalize(),fov:r.lerp(U.fov,e.fov,n)+i*Math.min(o*.56,14)}}function at(e,t){let n=S.nodes[V].pos,i=Pn(t),a=U.from.clone().sub(n),o=e.eye.clone().sub(n),s=a.length(),c=o.length(),l=new N().setFromUnitVectors(a.normalize(),o.normalize()),u=new N().slerp(l,i),d=r.lerp(s,c,i)+Math.min(c,s)*.065*Math.sin(Math.PI*i);return{eye:a.applyQuaternion(u).multiplyScalar(d).add(n),center:U.look.clone().lerp(e.center,i),up:U.up.clone().lerp(e.up,i).normalize(),fov:r.lerp(U.fov,e.fov,i)}}function ot(e){u.far=e.city?22e3:600,u.position.copy(e.eye),u.up.copy(e.up),u.fov=e.fov,u.near=H===`rings`?.001:H===`scale`?Mn(e.eye.distanceTo(e.center)*.035,.003,1.3):.012,u.updateProjectionMatrix(),u.lookAt(e.center),u.updateMatrixWorld(),We.eye.copy(e.eye),We.center.copy(e.center),We.up.copy(e.up),We.fov=e.fov,h.sky.position.copy(e.eye)}function st(e,t){let i=z-Pe,o=t?Pn(t/.58):0,s=n.reduced||Me||t?1:1-(1-Mn(i/4.35,0,1))**3.4,c=p.value,l=!t&&(Y||X)?1:0;Se=e?r.damp(Se,l,l?1.55:2.15,e):l;let d=Pn(Se);a.formed(n.reduced||Me||i>1.28);let f=u.aspect<.91,m=Math.max(1,.616/u.aspect);b.lerp(Re,1-Math.exp(-e*3.5));let v=b.x,y=b.y,S=(7.32-5.1*(1-s)-2.73*d)*m*(1-o*.829),C=(1-s)*.51+.055*v+.027*Math.sin(c*.24)-.22*d;ot({eye:J(Math.sin(C)*S,.27+.14*y+(1-s)*.52,S*Math.cos(C)),center:J((f?0:-.35)*s-.06*v,-.19-(f?.37:0)-.32*(1-s),-.16-o*2),up:J(.047*(1-s),1,0),fov:43+o*28}),x.rotation.y=v*.069,g.update(c,o,De,v,y,s,a.energy(),d),M.umbra.value=d,g.root.visible=t<.55,g.root.rotation.z=.16*(1-s),M.fade.value=(.24+.76*s)*(1-Pn((t-.48)/.09)),M.pulse.value=a.energy(),M.open.value=o,M.aspect.value=u.aspect,M.slant.value=-.29+.085*v+o*.56+d*.59,M.bend.value=.22-.09*y+.064*Math.cos(.27*c)+o*.38+d*.35,M.swirl.value=De,_.step(e),h.intensity.value=.86+o*.12}function ct(e,t){if(Ye.style.display=e?``:`none`,!e){qe.clear();for(let e of Ge.values())e.hidden||=!0;return}let n=[],r=P<720,i=r?37:48,a=[],o=!!document.getElementById(`app`).dataset.task,s=!!E,c=F<510,l=s?c?99:r?224:183:c?65:r?o?Math.min(221,.33*F):s?211:185:s?158:88,d=s?c?72:r?141:114:c?78:r?o?158:116:98;for(let e of pe){if(e.parent&&window.atlasPaths?.active!==e.id){Ge.get(e.id).hidden||(Ge.get(e.id).hidden=!0,Ke.get(e.id).style.display=`none`);continue}let t=Ge.get(e.id),n=Ke.get(e.id),r=S.nodes[e.id],i=Be.copy(r.pos).project(u),o=(.5+i.x*.5)*P,s=(.5-.5*i.y)*F,c=e.r*F*.5/Math.tan(u.fov*Fn/2)/u.position.distanceTo(r.pos);i.z>1||o<0||o>P||s<-20||s>F+10?(qe.delete(e.id),t.hidden=!0,n.style.display=`none`):a.push({b:e,x:o,y:s,r:c,el:t,line:n})}let f={mercury:[-34,-83],venus:[20,-53],sun:[-25,15],earth:[-17,70],mars:[54,-44],jupiter:[-27,-28],saturn:[3,32],uranus:[8,28],neptune:[-4,-34]};for(let{b:e,x:u,y:p,r:m,el:h,line:g}of a){let[_,v]=F<510&&e.id===`saturn`?[73,-10]:r?f[e.id]||[0,12]:{mercury:[-37,-46],venus:[24,-31],saturn:[-62,-50],mars:[31,22],jupiter:[-27,24],earth:[-17,24],sun:[0,24]}[e.id]||[0,16],y=Mn(u+_,i,P-i),b=p+(v<0?-1:1)*m+v,x=y,S=b,C=Math.max(d+55,F-l),w=1/0,T=r?74:88;for(let e=0;e<79;e++){let t=e*2.399963,l=e===0?0:17+Math.floor((e-1)/9)*20,u=Mn(b+Math.cos(t)*l,d,C),f=Mn(y+Math.sin(t)*l*1.18,i,P-i),p=Math.abs(u-b)+Math.abs(f-y)*.8;if(s&&u<(c?106:r?158:211)&&(f<(c?197:r?215:P*.29)||f>P-(r?155:204))&&(p+=860),n.some(([e,t])=>Math.abs(e-f)<T&&Math.abs(t-u)<(r?24:28))&&(p+=1300),!r&&f<P*(o?c?.47:.34:.275)&&u>F-(o?235:222)&&(p+=600),!s&&!o&&f>P-(r?70:114)&&Math.abs(u-F*.5)<107&&(p+=450),a.some(e=>Math.abs(e.x-f)<e.r*(e.b.id===`saturn`?1.72:1)+23&&Math.abs(e.y-u)<e.r+11)&&(p+=270),p<w&&(w=p,x=f,S=u),w<26||e>=26&&w<75)break}if(n.push([x,S]),s&&t){let n=qe.get(e.id);if(n&&Math.abs(n.x-x)+Math.abs(n.y-S)<P*.55){let e=-Math.expm1(-t*13.5);x=n.x+(x-n.x)*e,S=n.y+(S-n.y)*e}qe.set(e.id,{x,y:S})}else qe.delete(e.id);h.hidden=!1,h.classList.toggle(`lit`,ge===e.id),window.atlasPaths&&(h.classList.toggle(`is-target`,window.atlasPaths.active===e.id),h.classList.toggle(`is-kept`,window.atlasPaths.saved.includes(e.id))),h.style.transform=`translate3d(`+x.toFixed(1)+`px,`+S.toFixed(1)+`px,0) translate(-50%,-50%)`;let E=Math.hypot(x-u,S-p)||1;if(g.style.display=E>m+22?``:`none`,E>m+22){let e=(x-u)/E,t=(S-p)/E;g.setAttribute(`x1`,u+e*(m+2)),g.setAttribute(`y1`,p+t*(m+2)),g.setAttribute(`x2`,x-e*(11+Math.abs(e)*19)),g.setAttribute(`y2`,S-t*(11+Math.abs(e)*19))}}}function lt(e){if(L=0,te||I||document.hidden)return;let t=Math.min(.14,Math.max(0,(e-R)/1e3));R=e,(!n.reduced||H&&ie)&&(z+=t);let r=n.reduced?0:t;p.value=n.reduced?0:z;let i=r?1-Math.exp(-r*11):1;h.motion.value=p.value;let s=U?Mn((z-U.start)/U.duration,0,1):0,c=U?.intro?s:0,d=!!(U?.intro||U?.entry),f=U?.entry?.52+.48*s:s,m=U?.fold?0:U?.approach?.26:U?.continuity?.015:d?1:U?.duration>2.6?.71:U?.stageChange?U.duration>1.8?.385:.115:U?.duration>1.8?.38:.03,_=V?(ve(V)?.index||0)*.37%1:.33;w.reset();let k=null;ee(f,z,u.aspect,U?.fold||U?.approach?0:U?m:0,_,b,d);let M=!1,N=B===`artifact`||U?.intro&&c<.52;h.chamber.value=N?1-Pn(c/.48):0,x.visible=!!N,S.group.visible=!N,S.galaxy.visible=!1,U?.intro&&n.fx===`off`?a.shutter(.5*Math.sin(Math.PI*Pn((c-.42)/.2))**2):a.shutter(0),N&&U?.intro&&a.progress(s,!0),!Le.size&&!n.reduced&&(B===`artifact`?De+=Oe*r*60:U||(He.yaw+=Oe*r*60,He.pitch=Mn(He.pitch+ke*r*60,-1.4,1.4)),Oe*=Math.exp(-6*r),ke*=Math.exp(-7*r)),Q&&!Q.active&&performance.now()-Q.time>365&&(v.setPeel(!0,Q.x,Q.y),Q.active=!0,ge=``,S.hover(``)),Le.size===1&&!Y&&!bt&&!U&&!v.moving&&performance.now()-Ce>360&&(Y=!0,v.setPeel(!0,vt/P*2-1,1-yt/F*2),B===`artifact`&&a.eclipse(!0),S.hover(``));let ne=S.resonance,re=v.update(r,u.aspect,{tempo:E,target:V,hit:ne?.id||ge,motion:ne?.motion||0,scaled:G,background:!!U||!!window.atlasPaths?.active||!!H,special:H});if(re)v.draw(),B===`singularity`&&z-je>2.4&&Ze();else if(N)st(r,c),B===`artifact`&&z-Pe>1.3&&Ze();else{b.lerp(Re,1-Math.exp(-3.8*r)),me&&!U&&B!==`system`&&(He.yaw+=r*me*.12);for(let e of[`yaw`,`pitch`,`zoom`])Ue[e]+=(He[e]-Ue[e])*i;let e=!!U,t=et();if(E&&B===`system`){let e=n.reduced?1:-Math.expm1(-3.6*r);D+=((n.reduced?0:E.force)-D)*e,O+=(+(E.view===`zenith`)-O)*e;let i=E.view===`follow`?S.nodes[E.subject]?.pos:null;j.lerp(i?i.clone().multiplyScalar(.86):J(),e);let a=t.eye.clone().sub(t.center),o=a.length();O>1e-4&&a.lerp(J(.001,.996,.089).multiplyScalar(o),O).setLength(o),A+=((i?.86:0)-A)*e;let s=A;t.center.add(j),t.eye.copy(t.center).addScaledVector(a,1-.51*s-.17*D+.28*O);let c=o*O*.069;t.eye.z+=c,t.center.z+=c,t.fov+=D*4.9,t.up.applyAxisAngle(a.normalize(),D*.085*Math.sin(z*.74))}else j.set(0,0,0),D=O=A=0;if(B===`system`&&Ue.zoom>1.18)for(let e of Object.values(S.nodes)){let n=e.b.r*1.28;t.eye.distanceToSquared(e.pos)<n*n&&t.eye.addScaledVector(t.eye.clone().sub(t.center).normalize(),n*2.1)}let c=it(t),d=B===`system`,f=U?.fold;f&&(f.q=c.orientation,f.k=Pn(s/.47)*(1-Pn((s-.52)/.34)));let m=!!H&&(!U||U.stageChange);if(S.update(p.value,r,V,u,{overview:d,flight:e,peer:f?.a.id,transfer:f,context:m?H:``,showRing:n.fx!==`off`,spin:d?me:0,science:n.science}),m){let e=C.length(H);ie&&(W=Mn((z-je)/e+Fe,0,1)),W>=1&&ie&&(ie=!1,a.playing(!1)),c=C.draw(H,W,c,V,n,r,Re),a.track(W)}if(U?.continuity&&(c=at(c,s)),Ee>0&&xe)ee(Ee,z,u.aspect,1,.72,b);else if(Ee>0&&V===`earth`){let e=S.nodes.earth.pos,t=c.eye.clone().sub(e).normalize();c.eye.lerp(e.clone().addScaledVector(t,1.5),Ee),c.center.lerp(e,Ee),c.fov+=Ee*12,ee(Ee,z,u.aspect,.62,.2,b)}U?.stageChange&&!U.continuity&&(n.fx===`off`||n.quality===`performance`)&&a.shutter(.74*(1-s)**3),ot(c),M=c.city,U?.fold&&(k=w.compose(U,c,S.nodes,s,u.aspect,o.height));let g=!!E&&d;g&&!T&&(T=jn(l,n)),T?.update({days:0,velocity:0,force:0,direction:0,phase:0,mode:`silk`,subject:`mercury`,echo:!0,anchor:null,...E,visible:g,dt:r,time:p.value,nodes:S.nodes,camera:u,low:G<.83||P<680||n.quality===`performance`}),ct(d&&!U&&(!E||E.labels!==!1),r),h.intensity.value=n.fx===`off`?.35:n.fx===`high`?1.48:d?1.18:.97}if(!re)try{y.draw(l,u,p.value,N,U?Math.sin(f*Math.PI)*m*(d?1-Pn((f-.53)/.23):1):Ee>0?Math.sin(Ee*Math.PI)*.62:0,U?.stageChange&&!U.continuity?s:1,M?C.renderCity:null,N?g.optical:null,k)}finally{k&&w.restore()}if(a.frame(t,W,!!U,be),we){let e=we;we=null,o.toBlob(e,`image/png`)}t>0&&n.quality===`auto`&&!U&&(se=t>.067?se+1:0,ae+=Math.min(t,.055),oe++,(se>=5||oe>=44)&&(ae/oe>.022&&G>.62?(G=Math.max(.6,G*(se>=5?.69:.81)),Xe(),le=0,fe=z+12):G<1&&z>fe&&ae/oe<.0182&&!v.moving?(le+=ae,le>=6&&(G=Math.min(1,G+.09),le=0,fe=z+8,Xe())):le=0,ae=oe=se=0)),(!n.reduced||ie&&H||Le.size&&!Y||Q&&!Q.active)&&Z()}function ut(e){U&&rt(),H&&H!==`sound`?(W=Mn(W+Math.log(e)*.19,0,1),ie=!1,a.playing(!1),Z()):B===`artifact`?e>1.06&&a.go(`system`):(He.zoom=Mn(He.zoom*e,.66,V?3.35:4.8),Z())}function dt(e,t){if(H&&H!==`sound`){W=Mn(W+e/P,0,1),ie=!1,a.playing(!1),Z();return}let r=.0048;a.move(Mn(e*.04,-1,1)),B===`artifact`?De+=e*r:(He.yaw-=e*r,He.pitch=Mn(He.pitch+t*r,-1.43,1.43)),Oe=Mn(e*r*.52,-.068,.068)*(B===`artifact`?1:-1),ke=Mn(t*r*.45,-.037,.037),n.reduced&&(Oe=ke=0),Z()}function ft(e){let t=e.clientX/P*2-1,r=1-e.clientY/F*2;v.point(t,r),v.exclusive||v.open||v.moving?Z():(!n.reduced&&n.fx!==`off`&&(Re.set(t,r),B===`artifact`&&_.wake(t,r)),B===`system`&&!U?(ze.setFromCamera({x:t,y:r},u),ge=ze.intersectObjects(S.objects,!1)[0]?.object.userData.id||``,S.hover(ge,t,r,e.pointerType===`touch`),o.style.cursor=ge?`pointer`:`grab`):B===`world`&&!H&&!U&&S.hover(V,t,r,e.pointerType===`touch`))}let Q=null,$=null;$e(window,`pointerdown`,e=>{if(I||te||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(`#sky .orbtag,.sg-peel`);t&&($=null,Q={id:e.pointerId,el:t,time:performance.now(),x:e.clientX/P*2-1,y:1-e.clientY/F*2,active:!1},Z())},{capture:!0}),$e(window,`pointermove`,e=>{Q?.id===e.pointerId&&(Q.active?(v.point(2*e.clientX/P-1,1-2*e.clientY/F),Z()):Math.hypot(e.clientX-P*(Q.x+1)/2,e.clientY-F*(1-Q.y)/2)>14&&(Q=null))},{capture:!0});function mt(e){if(e.type!==`pointerup`||!v.open)return;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.sg-breach button`);t&&a.go(t.dataset.go)}function gt(e){e.type===`blur`&&e.target!==window||!Q||e.pointerId!=null&&Q.id!==e.pointerId||(Q.active&&(mt(e),v.setPeel(!1),$={el:Q.el,until:performance.now()+510},Z()),Q=null)}for(let e of[`pointerup`,`pointercancel`,`blur`])$e(window,e,gt,{capture:!0});$e(window,`click`,e=>{$&&performance.now()<$.until&&$.el.contains(e.target)&&($=null,e.stopImmediatePropagation(),e.preventDefault())},{capture:!0});let vt=0,yt=0,bt=!1;$e(o,`pointerleave`,()=>{Le.size||(ge=``,S.hover(``),Re.set(0,0),Z())}),$e(o,`pointerdown`,e=>{if(e.button===0){if(!n.reduced&&n.fx!==`off`){let t=e.clientX/P*2-1,n=1-e.clientY/F*2;y.strike(t,n,z),B===`artifact`&&_.strike(t,n,z)}if((U||v.moving)&&rt(),ft(e),Z(),o.setPointerCapture(e.pointerId),o.dataset.pointing=`true`,o.focus({preventScroll:!0}),vt=e.clientX,yt=e.clientY,Le.set(e.pointerId,new m(e.clientX,e.clientY)),Oe=ke=0,bt=Le.size>1,Ce=performance.now(),Le.size===2){Y=!1,v.setPeel(!1);let[e,t]=Le.values();Ae=e.distanceTo(t)}}}),$e(o,`pointermove`,e=>{ft(e);let t=Le.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.set(e.clientX,e.clientY),Le.size===2){let[e,t]=Le.values(),n=e.distanceTo(t);v.exclusive?v.wheel((Ae-n)*3):ut(n/Math.max(Ae,1)),Ae=n}else Y||v.open||(Math.abs(vt-e.clientX)+Math.abs(yt-e.clientY)>(e.pointerType===`touch`?11:6)&&(bt=!0),v.exclusive?v.drag(n,r):dt(n,r))}),$e(o,`pointerup`,e=>{Le.delete(e.pointerId),e.pointerType===`touch`&&S.hover(``),Y&&mt(e),Y||v.open||!bt&&performance.now()-Ce>355?(Y=!1,v.setPeel(!1),a.eclipse(X),Z()):v.exclusive||(bt?B===`artifact`&&yt-e.clientY>67&&yt-e.clientY>Math.abs(e.clientX-vt)*1.2&&a.go(`system`):(ft(e),B===`artifact`?a.go(`system`):ge&&B===`system`&&a.go(`world/`+ge)))}),$e(o,`lostpointercapture`,e=>{Le.delete(e.pointerId),Y&&(Y=!1,v.setPeel(!1),a.eclipse(X),Z())}),$e(o,`pointercancel`,e=>{Le.delete(e.pointerId),Y=!1,v.setPeel(!1),S.hover(``),Z()}),$e(o,`contextmenu`,e=>{B===`artifact`&&e.preventDefault()});function xt(){X=!X,a.eclipse(X),Z()}$e(o,`blur`,()=>{Y&&(Y=!1,v.setPeel(!1),a.eclipse(X),Z())}),$e(o,`wheel`,e=>{e.preventDefault(),v.exclusive?(v.wheel(e.deltaY),Z()):B===`artifact`&&e.deltaY>10?a.go(`system`):U||ut(Math.exp(-Mn(e.deltaY,-150,150)*.00165))},{passive:!1}),$e(o,`blur`,()=>delete o.dataset.pointing),$e(o,`keydown`,e=>{delete o.dataset.pointing;let t=e.key;v.exclusive&&(t.startsWith(`Arrow`)||t===` `||t===`Enter`)?(e.preventDefault(),t===`Enter`?a.go(B===`singularity`?`matrix`:`system`):t===` `?v.act(`pin`):v.drag(t===`ArrowLeft`?40:t===`ArrowRight`?-40:0,t===`ArrowUp`?-38:t===`ArrowDown`?38:0),Z()):(t.startsWith(`Arrow`)&&(e.preventDefault(),dt({ArrowLeft:-24,ArrowRight:24}[t]||0,{ArrowDown:-24,ArrowUp:24}[t]||0)),[`=`,`+`,`-`].includes(t)&&ut(t===`-`?.8:1.23),t===` `&&H&&H!==`sound`&&(e.preventDefault(),a.go(`playPass`)),t===` `&&B===`artifact`&&!e.repeat&&(e.preventDefault(),xt()),t===`Enter`&&B===`artifact`&&a.go(`system`))}),$e(o,`webglcontextlost`,e=>{e.preventDefault(),te=!0,a.lost()}),$e(document,`visibilitychange`,()=>{R=performance.now(),Z()});let St=new ResizeObserver(Xe);return St.observe(t),Xe(),{view:nt,skip:rt,apply:Qe,zoom:ut,bend:xt,membrane(e,t){e===`seek`?v.seek(t):v.act(e),v.open&&S.hover(``),Z()},get pinned(){return v.pinned},get crossing(){return v.moving},time(e,t){e??T?.update({visible:!1}),E=e==null?null:{...t,days:e,force:t?.force||0},S.setDay(e),Z()},invalidate:Z,capture(e){we=e,Z()},dock(e,t=!1){Ee=e,xe=t,Z()},play(e){ie=e,Fe=W,je=z,W===1&&e&&(Fe=W=0),Z()},scrub(e){W=e,ie=!1,U&&rt(),Z()},camera:()=>({mode:B,target:V,special:H,track:W,ready:be,quality:c.getPixelRatio(),calls:c.info.render.calls,triangles:c.info.render.triangles}),spin(e){me=+!!e,Z()},get playing(){return ie},pause(e){e&&(v.reset(),S.hover(``),a.spatial?.({}),Le.clear(),Q=null,Y=!1),e&&!I&&tt(),I=e,R=performance.now(),e||Z()},reaction(e){M.pulse.value=e,Z()},dispose(){tt(),te=!0,cancelAnimationFrame(L),d.abort(),St.disconnect(),C.dispose(),g.dispose(),T?.dispose(),v.dispose(),y.dispose(),S.dispose(),h.dispose(),ye(l),c.dispose(),o.remove(),Ye.remove();for(let e of Ge.values())e.remove()}}}export{In as startDirector};