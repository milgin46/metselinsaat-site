/* Çevrilebilir 3B fotoğraf (.v3d içindeki <img>).
   img/b = büyük fotoğraf, img/d = derinlik haritası.
   Kartlarda çalışmaz; yalnızca açılan büyük fotoğrafta çalışır. */
{
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const VS="attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}";
const FS=`precision highp float;varying vec2 v;uniform sampler2D c,d;uniform vec2 o,s,n;uniform float t;
float df(vec2 u){return texture2D(d,clamp(u,.001,.999)).r;}
const float F=.42;const int N=40;
vec3 gok(vec2 u,float dd){ /* gökyüzü yavaşça akar */
 vec3 r=texture2D(c,u).rgb;float m=(1.-smoothstep(.0,.03,dd))*(1.-smoothstep(.45,.62,u.y));if(m<.01)return r;
 float a=fract(t*.035),b=fract(a+.5);vec2 f=vec2(.028,.0),ua=u-f*(a-.5),ub=u-f*(b-.5);float wa=1.-abs(a*2.-1.);
 vec3 ca=mix(r,texture2D(c,ua).rgb,1.-smoothstep(.01,.03,df(ua))),cb=mix(r,texture2D(c,ub).rgb,1.-smoothstep(.01,.03,df(ub)));
 return mix(r,mix(cb,ca,wa),m);}
void main(){vec2 uv=(v-.5)*s+.5+n;float L=1.,h=0.,st=1./float(N),pl=1.,ph=0.;
 for(int i=0;i<=N;i++){h=df(uv+o*(L-F));if(h>=L)break;pl=L;ph=h;L-=st;}
 float a=pl-ph,b=h-L,k=(a+b)>.0001?clamp(a/(a+b),0.,1.):0.,D=mix(pl,L,k);
 gl_FragColor=vec4(gok(uv+o*(D-F),D),1.);}`;
const yuk=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
function kur(box){const img=box.querySelector("img"),src=img.getAttribute("src"),m=/^(.*img\/)(?:b\/)?([^/]+\.jpg)$/.exec(src);if(!m||box.dataset.k)return;box.dataset.k=1;
 const cv=document.createElement("canvas");cv.setAttribute("aria-hidden","true");const gl=cv.getContext("webgl",{antialias:false,alpha:false});
 if(!gl){img.src=m[1]+"b/"+m[2];return}
 Promise.all([yuk(m[1]+"b/"+m[2]),yuk(m[1]+"d/"+m[2].replace(".jpg",".webp"))]).then(I=>{
  const sh=(t,x)=>{const q=gl.createShader(t);gl.shaderSource(q,x);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(q);return q},pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  I.forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
   for(const[k,x]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,x);gl.uniform1i(gl.getUniformLocation(pr,"cd"[i]),i)});
  const U=n=>gl.getUniformLocation(pr,n),uo=U("o"),us=U("s"),un=U("n"),ut=U("t"),ai=I[0].naturalWidth/I[0].naturalHeight;
  let px=0,py=0,mx=0,my=0,sxm=1,sym=1,kx=2,ky=2,x=0,y=0,tx=0,ty=0,z=1,tz=1,dr=null,dok=0,t0=performance.now(),P=new Map(),pd=0;
  const yak=q=>{tz=Math.max(1,Math.min(4,q));cv.style.touchAction=tz>1.05?"none":"pan-y"},L=(n,a)=>Math.max(-a,Math.min(a,n));
  cv.addEventListener("pointerdown",e=>{box.dispatchEvent(new CustomEvent("tut",{bubbles:true}));P.set(e.pointerId,[e.clientX,e.clientY]);dr=[e.clientX,e.clientY,tx,ty,px,py];dok=performance.now();try{cv.setPointerCapture(e.pointerId)}catch(_){}box.classList.add("tut")});
  cv.addEventListener("pointermove",e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,[e.clientX,e.clientY]);dok=performance.now();
   if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)yak(tz*d/pd);pd=d;return}
   if(dr&&tz>1.05){px=L(dr[4]-(e.clientX-dr[0])/cv.clientWidth*sxm,mx);py=L(dr[5]-(e.clientY-dr[1])/cv.clientHeight*sym,my);return}
   if(dr&&box.dataset.mk){const h=dr[2]-(e.clientX-dr[0])/cv.clientWidth*2.2;if(Math.abs(h)>1||box.dataset.gec)box.dispatchEvent(new CustomEvent("cevir",{bubbles:true,detail:{x:e.clientX,yon:Math.sign(h)}}))}
   });
  for(const k of["pointerup","pointercancel"])cv.addEventListener(k,e=>{P.delete(e.pointerId);pd=0;dr=null;box.dispatchEvent(new CustomEvent("birak",{bubbles:true}));dok=performance.now()});
  cv.addEventListener("wheel",e=>{e.preventDefault();yak(tz*(e.deltaY<0?1.15:.87))},{passive:false});
  cv.addEventListener("dblclick",()=>yak(tz>1.2?1:2.2));
  const zb=document.createElement("div");zb.className="zm";for(const[s,a,f]of[["+","+",()=>yak(tz*1.45)],["\u2212","-",()=>yak(tz/1.45)],["\u21BA","0",()=>{yak(1);tx=ty=0}]]){const b=document.createElement("button");b.type="button";b.textContent=s;b.setAttribute("aria-label","zoom "+a);b.addEventListener("click",f);zb.append(b)}box.append(zb);
  box.append(cv);img.style.opacity=0;box.classList.add("hazir");
  (function kare(n){if(!cv.isConnected){const g=gl.getExtension("WEBGL_lose_context");g&&g.loseContext();return}requestAnimationFrame(kare);if(document.hidden)return;
   const w0=cv.clientWidth,h0=cv.clientHeight;if(!w0)return;const q=Math.min(devicePixelRatio||1,2),w=Math.min(2000,Math.round(w0*q)),h=Math.round(w*h0/w0);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
   x+=(tx-x)*.1;y+=(ty-y)*.1;z+=(tz-z)*.12;const ab=w0/h0,sx=ab<ai?ab/ai:1,sy=ab<ai?1:ai/ab,m=.985/z,bx=Math.max(0,.495-sx*.4925),by=Math.max(0,.495-sy*.4925);kx=Math.min(5,sxm/Math.max(bx,.01));ky=Math.min(5,sym/Math.max(by,.01));
   sxm=sx*m;sym=sy*m;mx=Math.max(0,.495-sxm/2);my=Math.max(0,.495-sym/2);if(z<1.03){px*=.85;py*=.85}px=L(px,mx);py=L(py,my);gl.uniform2f(un,L(px+x*bx,mx),L(py+y*by,my));gl.uniform2f(us,sxm,sym);gl.uniform2f(uo,0,0);gl.uniform1f(ut,0);gl.drawArrays(gl.TRIANGLES,0,3)})(t0)
 }).catch(()=>{img.src=m[1]+"b/"+m[2]})}
const tara=()=>document.querySelectorAll(".v3d:not([data-k])").forEach(kur);
let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;tara()})}).observe(document.body,{childList:true,subtree:true});tara();
}
