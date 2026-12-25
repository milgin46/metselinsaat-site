/* Döndürülebilen 3B bina maketi (temsili). Bugünkü ilerleme yüzdesini ya da bitmiş halini gösterir. */
import * as T from "./three.module.min.js";
import {GTAOPass,EffectComposer,RenderPass,UnrealBloomPass,OutputPass,mergeGeometries,RoundedBoxGeometry} from "./fx.js";
const E=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
/* PROJELER: kat planları gerçek inşaat alanını verecek şekilde seçildi, cepheler proje görsellerine göre. */
const PROJE={
 // bodrum 4.416 (görünmez) + zemin 4.175 + 1. kat 2.997 + 2. kat 1.238 = 12.825 m²
 karacaoglan:{yaw:-.6,kur({add,karkas,cephe,parapet,klima,basamak,LI,ia,D}){
  const A={x0:-44,x1:0,z0:-2,z1:22,n:3,H:4.4},B={x0:0,x1:10,z0:2,z1:20,n:3,H:4.6,kapali:["sol"]},C={x0:10,x1:68,z0:-16,z1:14,n:2,H:4.4},Z={x0:-44,x1:10,z0:-23,z1:-2,n:1,H:4.4,kapali:["on"]};
  [A,B,C,Z].forEach(karkas);
  const st=e=>{const{u,g,i,f,y,H,a,koy}=e;koy("cam",u,y+.1,.05,g-.06,H-.5,.12,a,a+.12);if(LI(f?.55:.85))koy("isik",u,y+.35,-.35,g-.1,H-1,.1,...ia());
   if(f){koy("kum",u-g*.5,y,.35,.34,H,.7,a+.08,a+.25,D);if((i*5+f*3)%4===0)koy("bej",u+g*.2,y,.12,g*.55,H-.3,.2,a+.1,a+.28);if((i*3+f)%3===1)koy("kara",u+g*.22,y,.13,g*.42,H-.4,.12,a+.1,a+.28)}
   else if(i%3===0)koy("bej",u-g*.5,y,.12,.8,H,.35,a+.08,a+.22)};
  st.kat=({koy,len,n,H})=>{for(let f=1;f<=n;f++)koy(f===1?"kara":"kum2",0,f*H-.45,f===1?.7:.42,len+1,.6,f===1?1.6:.95,2.3+f*.12,2.5+f*.12)};
  [A,B,C,Z].forEach(b=>{cephe(b,2.2,st);parapet(b,"kum2",1.1)});
  add("kum",.6,0,20.4,1.4,14.4,1.2,2.5,2.8);add("kum",9.4,0,20.4,1.4,14.4,1.2,2.5,2.8);
  klima(A,4);klima(C,3);basamak(5,20.4,8);add("kara",5,3.9,22,10,.35,4,2.9,3.05,D)}},
 // 78×42×2 + sahne kulesi 30×27,6 = 7.380 m²
 giresun:{yaw:-.45,yog:.6,kur({add,karkas,cephe,parapet,klima,basamak,LI,ia,D}){
  const A={x0:-39,x1:39,z0:-21,z1:21,n:2,H:5.6};karkas(A);
  const st=e=>{const{u,g,i,c,f,y,H,a,ad,koy}=e,o=ad==="on"&&u>-22&&u<26,k=ad!=="on"&&(i%4>1);
   if(o){koy("cam",u,y+.1,-.3,g-.05,H-.2,.12,a,a+.12);if(LI(.8))koy("isik",u,y+.3,-.9,g-.1,H-.7,.1,...ia());for(let k=0;k<3;k++)koy("isk",u-g/2+g*(k+.5)/3,y+H*((i*7+k*5)%5)*.09,-.12,.1,H*(.5+((i+k)%3)*.17),.12,a+.12,a+.3)}
   else{koy(k||ad==="on"?"tugla":"trav",u,y,0,g+.02,H,.4,a,a+.2);if(k){koy("isik",u,y+1.2,.16,g*.5,H-2.6,.12,...ia());koy("cam",u,y+1,.2,g*.6,H-2.2,.14,a+.2,a+.3)}}};
  cephe(A,2.6,st);
  add("trav",0,10.2,21.2,78.8,1.9,1.6,2.7,2.92,D);add("trav",0,10.2,-21.1,78.8,1.9,1.2,2.7,2.92,D);for(const x of[-39.1,39.1])add("trav",x,10.2,0,1.2,1.9,43,2.7,2.92,D);add("zar",0,11.2,0,77,.15,41,2.75,2.9);
  add("trav",-31,0,22.4,15,13.4,4,2.35,2.8);add("trav",34,0,23,11,13.8,5.4,2.35,2.8);
  for(const x of[-22,-4,10,26])add("tugla",x,0,21.4,2.2,10.4,1.4,2.3,2.65);
  add("altin",34,9.6,25.75,2.2,2.2,.12,3.2,3.4,D);for(let i=0;i<3;i++)add("altin",34,8.5-i*.75,25.75,6-i*.6,.34,.1,3.25,3.45,D);
  add("beton",0,11.2,-6,29,6.4,26.6,1.9,2.15);add("gri",0,11.3,-6,30,7,27.6,2.6,2.9);for(let i=0;i<15;i++)add("isk",-14+i*2,11.4,7.95,.18,6.7,.2,2.8,2.95);add("gri",-20,11.3,-4,10,3.2,20,2.65,2.9);
  add("kara",8,4.6,24.4,24,.35,6,2.9,3.05,D);for(const x of[-3,8,19])add("kara",x,-.1,26.8,.3,4.7,.3,2.85,3);basamak(4,21.6,42,5)}},
 // orta 20×20×4 + sağ 36×20×2 + sol 24×20×2 = 4.000 m²
 istiklal:{yaw:-.35,yog:.6,kur({add,karkas,cephe,kirma,basamak,LI,ia,D}){
  const A={x0:-10,x1:10,z0:-9,z1:11,n:4,H:3.9},B={x0:10,x1:46,z0:-12,z1:8,n:2,H:4.6,kapali:["sol"]},C={x0:-34,x1:-10,z0:-12,z1:8,n:2,H:4.2,kapali:["sag"]};[A,B,C].forEach(karkas);
  const pen=(e,w=.55,h=.58)=>{const{u,g,y,H,a,koy}=e;koy("beyaz",u,y,0,g+.02,H,.4,a,a+.2);if(LI(.7))koy("isik",u,y+H*.24,.17,g*w-.15,H*h-.15,.1,...ia());koy("cam",u,y+H*.22,.2,g*w,H*h,.14,a+.2,a+.3);koy("ahsap",u,y+H*.22-.12,.24,g*w+.24,.14,.2,a+.2,a+.32)};
  const sa=e=>{if(e.ad==="on"&&Math.abs(e.u+1)<3.4){const{u,g,y,H,a,koy}=e;koy("cam",u,y,.35,g-.1,H,.15,a,a+.15);koy("isik",u,y+.3,.1,g-.3,H-.7,.1,...ia())}else pen(e)};
  const sb=e=>{const{u,g,i,f,y,H,a,ad,koy}=e;if(f===1){koy("cam",u,y+.2,-1.6,g-.1,H-.6,.12,a,a+.15);if(LI(.85))koy("isik",u,y+.4,-2,g-.2,H-1.2,.1,...ia());koy("beyaz",u-g/2,y,0,.7,H,.7,a+.1,a+.25);koy("kara",u,y+.1,.25,g,.95,.08,a+.2,a+.3)}
    else if(i%3===1){koy("cam",u,y+.1,.05,g-.1,H-.5,.14,a,a+.15);koy("isik",u,y+.3,-.3,g-.3,H-1,.1,...ia())}else pen(e,.36,.74)};
  cephe(A,2.5,sa);cephe(B,3,sb);cephe(C,3,sb);
  add("ahsap",-4.6,0,11.5,1.4,15.5,1.4,2.4,2.8);add("ahsap",2.6,0,11.5,1.4,15.5,1.4,2.4,2.8);
  kirma(A,2.4,2.5);kirma(B,2.2,2.1);kirma(C,2,2);
  add("kara",-4,4.2,15.6,30,.45,9,2.88,3.03,D);add("ahsap",-4,4.02,15.6,29.4,.18,8.4,2.88,3.03,D);for(let i=0;i<6;i++)add("ahsap",-17.5+i*5.4,-.1,19.2,.6,4.1,.6,2.8,2.95);basamak(-1,11.4,12,4)}},
 // mahal listesi kotları: zemin +0,30 · 1. kat +4,80 · 2. kat +9,30 · bodrum görünmez; 44×28×(3+bodrum) = 4.928 m²
 akedas:{yaw:-.5,yog:.3,kat:3,kur({add,karkas,cephe,cati,ust,klima,basamak,LI,ia,D}){
  const A={x0:-22,x1:22,z0:-14,z1:14,n:3,H:4.5};karkas(A);
  const st=e=>{const{u,g,i,c,f,y,H,a,ad,koy}=e;koy("cam",u,y+.05,-.1,g-.05,H-.3,.12,a,a+.12);if(LI(.55))koy("isik",u,y+.3,-.6,g-.08,H-.9,.1,...ia());
   const w=i%3===1?1.15:.8;koy("tas2",u-g/2,y-.1,.38,w,H+.1,.95,a+.1,a+.28,D);if(i===c-1)koy("tas2",u+g/2,y-.1,.38,1,H+.1,.95,a+.1,a+.28,D);
   if(f===1&&i%5===2&&ad==="on"){koy("kara",u,y+.1,.62,g-.7,H-.5,.1,a+.2,a+.3,D);koy("cam",u,y+.3,.7,g-1,H-.9,.08,a+.25,a+.35)}};
  st.kat=({koy,len,H})=>{for(let f=1;f<=2;f++)koy("kara",0,f*H-.38,-.02,len,.42,.2,2.4,2.65)};
  cephe(A,2.3,st);add("kara",0,13.52,0,46.6,.3,30.6,2.7,2.85,D);add("kara",0,13.8,0,49.4,.26,33.4,2.75,2.9,D);add("antr",0,14.04,0,51.6,.3,35.6,2.8,2.97,D);ust(A,"zar2",3.8,.86);klima(A,4);
  add("kara",2,3.7,15.6,7,.35,2.6,2.9,3.05,D);basamak(2,14.6,9,3)}},
 // hizmet 48×22×3 + 2 lojman 22×15,5×3 = 5.214 m²
 orman:{yaw:-.3,yog:.35,kat:2,kur({add,karkas,cephe,cati,ust,klima,basamak,LI,ia,D}){
  const A={x0:-46,x1:2,z0:-11,z1:11,n:3,H:4},B={x0:16,x1:38,z0:1,z1:16.5,n:3,H:3.2,t0:1.1},C={x0:18,x1:40,z0:-24,z1:-8.5,n:3,H:3.2,t0:1.2};[A,B,C].forEach(karkas);
  const st=e=>{const{u,g,f,y,H,a,ad,koy}=e;if(ad==="on"&&Math.abs(u)<5.5){koy(f?"mavi":"cam",u,y+(f?.3:.1),.12,g-.06,H-(f?.05:.5),.2,a,a+.2);if(!f)koy("isik",u,y+.3,-.3,g-.2,H-1.1,.1,...ia());return}
   koy(f?"beyaz":"bej",u,y,0,g+.02,H,.4,a,a+.2);if(LI(.6))koy("isik",u,y+1,.18,g*.4,H-2,.1,...ia());koy("kara",u,y+.8,.17,g*.54,H-1.5,.12,a+.2,a+.28);koy("cam",u,y+.92,.24,g*.42,H-1.75,.1,a+.22,a+.32)};
  st.kat=({koy,len,H})=>{koy("tas",0,H-.12,.12,len+.5,.28,.5,2.5,2.7)};cephe(A,2.15,st);cati(A,1.1,"kum2",.55);ust(A,"zar",1.1,.57);klima(A,3);
  add("gri",-22,4,13.2,15,.7,4.4,2.9,3.05,D);basamak(-22,11.3,9,6);
  const sl=e=>{const{u,g,i,c,f,y,H,a,ad,koy}=e,bal=(ad==="on"||ad==="arka")&&(i<c*.38||i>=c*.62);koy("beyaz",u,y,0,g+.02,H,.35,a,a+.2);
   if(bal){koy("antr",u,y-.12,.95,g+.05,.22,1.9,a+.1,a+.25,D);koy("kara",u,y+.1,1.8,g,.95,.07,a+.2,a+.32);koy("antr",u-g/2,y,1.7,.45,H,.45,a+.12,a+.28);if(LI(.6))koy("isik",u,y+.2,.14,g*.5,H-1,.1,...ia());koy("cam",u,y+.1,.2,g*.6,H-.75,.12,a+.2,a+.3)}
   else{if(LI(.5))koy("isik",u,y+.9,.14,g*.3,H-1.7,.1,...ia());koy("cam",u,y+.8,.2,g*.38,H-1.5,.12,a+.2,a+.3)}};
  for(const b of[B,C]){cephe(b,2.4,sl);cati(b,1.2,"beyaz",.5);ust(b,"zar2",1.2,.52);klima(b,2)}}},
 // L plan: ön kol 60×15, yan kol 15×36; zemin dükkân + üst katlar konut (temsili ölçüler)
 doga:{yaw:.66,pit:.40,uz:1.02,yog:.45,kat:3,kur({add,karkas,cephe,parapet,ust,klima,basamak,LI,ia,D}){
  const A={x0:-32,x1:28,z0:0,z1:15,n:11,H:3.15},B={x0:13,x1:28,z0:-36,z1:0,n:11,H:3.15,kapali:["on"]};[A,B].forEach(karkas);
  const st=e=>{const{u,g,i,c,f,n,y,H,a,ad,koy}=e;if(e.b===A&&ad==="arka"&&u>13+2)return;
   if(f===0){koy("kara",u,y,-.05,g+.02,H,.3,a,a+.15);koy("isik",u,y+.35,.12,g*.8,H-1,.1,...ia());koy("cam",u,y+.15,.2,g*.88,H-.7,.12,a+.15,a+.28);koy("tugla",u-g/2,y,.2,.7,H,.55,a+.1,a+.25,D);return}
   const k=i%7,tug=k>4||(ad==="sol"||(ad==="arka"&&e.b===B)),son=f===n-1;
   koy(son?"antr":tug?"tugla":"beyaz",u,y,tug?-.12:.1,g+.02,H,.4,a,a+.2);
   const w=tug?.62:k%2?.34:.56,h=H-(tug?.55:1.15),yy=y+(tug?.12:.75);
   if(LI(.45))koy("isik",u,yy+.1,tug?.06:.28,g*w-.15,h-.2,.08,...ia());koy("kara",u,yy-.06,tug?.05:.26,g*w+.12,h+.12,.1,a+.2,a+.28);koy("cam",u,yy,tug?.12:.33,g*w,h,.1,a+.22,a+.32);
   if(tug&&!son&&(f+k)%2){koy("tur",u,y-.16,.75,g*.92,.24,1.5,a+.1,a+.25,D);koy("cam",u,y+.1,1.46,g*.9,.95,.06,a+.22,a+.34);koy("kara",u,y+1.05,1.46,g*.92,.06,.09,a+.22,a+.34)}
   else if(!tug&&!son&&k===2)koy("isk",u+g*.34,y+.7,.62,.75,.55,.4,a+.3,a+.4)};
  st.kat=({koy,len,H,n,ad})=>{};
  for(const b of[A,B])cephe(b,2.9,e=>st({...e,b}));
  for(const b of[A,B]){const y=b.n*b.H,cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2;add("zar2",cx,y,cz,b.x1-b.x0-.2,.12,b.z1-b.z0-(b===B?-.4:.2),2.72,2.88)}
  const yt=A.n*A.H;for(const[x,z,w,d]of[[-2,15.1,60.7,.5],[28.1,-10.5,.5,51.7],[-32.1,7.5,.5,15.7],[-9.5,-.1,45,.5],[12.9,-18,.5,36],[20.5,-36.1,15.7,.5]])add("antr",x,yt-.25,z,w,1.25,d,2.78,2.95,D);
  add("beyaz",22,yt,6,9,3.2,8,2.8,3,D);add("antr",22,yt+3.2,6,10.4,.35,9.4,2.9,3.05,D);add("beyaz",-18,yt,7.5,7,2.8,6,2.8,3,D);add("beyaz",20.5,yt,-24,6,2.8,7,2.8,3,D);klima(A,5);
  for(const[x,z,w,d]of[[-2,16.4,60.6,2.4],[29.4,-10.5,2.4,51.6]])add("kara",x,2.75,z,w,.25,d,2.88,3.02,D);
  // avlu: çim, yürüyüş yolu, oyun alanı, pergola
  add("cim",-10,-.62,-18,42,.2,31,3.05,3.25);add("kaldirim",-10,-.6,-3,42,.24,3.2,3.05,3.25);add("kaldirim",-8,-.6,-18,2.6,.24,30,3.05,3.25);add("tur",3,-.6,-17,11,.26,11,3.1,3.3);
  add("mavi",3,-.35,-17,2.4,2.2,2.4,3.3,3.45);add("altin",3,1.85,-17,3,.3,3,3.32,3.48,D);add("tur",5.6,-.3,-17,3,1.2,.8,3.3,3.45);
  for(const x of[-24,-19])for(const z of[-14,-20])add("ahsap",x,-.4,z,.25,2.8,.25,3.2,3.35);for(let i=0;i<9;i++)add("ahsap",-21.5,2.4,-20.4+i*.85,6,.16,.18,3.3,3.45,D);
  basamak(-2,16,10,3)}}
};
const GLSL=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
float dz(vec2 p,vec2 b,float w){vec2 q=abs(fract(p/b)-.5)*b,f=fwidth(p);vec2 e=smoothstep(b*.5-w-f*1.2,b*.5-w+f*.2,q);float k=clamp(1.-max(f.x/b.x,f.y/b.y)*2.2,0.,1.);return max(e.x,e.y)*k;}
`;
/* malzeme dokusu dünya ölçeğinde (metre) hesaplanır; tuğla, taş, ahşap gerçek boyutunda görünür */
const DOKU={
 beton:"float j=dz(uv,vec2(2.4,1.2),.02);c*=(.82+.32*fb(uv*.9))*(1.-.18*j)*(.94+.1*fb(uv*9.));",
 beyaz:"c*=.93+.1*fb(uv*.6);c*=.985+.03*ns(uv*30.);",
 bej:"float j=dz(uv,vec2(1.2,.6),.012);c*=(.88+.2*fb(uv*vec2(1.2,3.)))*(1.-.25*j);",
 trav:"vec2 q=uv/vec2(1.2,.6);float r=h21(floor(q));float j=dz(uv,vec2(1.2,.6),.012);c*=(.84+.16*r)*(.86+.24*fb(uv*vec2(1.5,14.)+r*9.))*(1.-.3*j);",
 tas:"vec2 q=uv/vec2(1.2,.6);float r=h21(floor(q));c*=(.9+.12*r)*(.92+.14*fb(uv*vec2(2.,9.)))*(1.-.2*dz(uv,vec2(1.2,.6),.01));",
 tugla:"vec2 b=vec2(.5,.16);vec2 q=uv;q.x+=.25*mod(floor(uv.y/b.y),2.);float r=h21(floor(q/b)),j=dz(q,b,.012);c*=.72+.5*r;c=mix(c,vec3(.36,.32,.29),j*.75);",
 ahsap:"float l=floor(uv.y/.16+uv.x*0.);c*=(.75+.4*h21(vec2(l,3.)))*(.82+.3*fb(vec2(uv.x*1.3+l*5.,uv.y*26.)));",
 kara:"c*=.9+.16*fb(uv*2.);c*=1.-.35*dz(uv,vec2(.6,40.),.02);",
 gri:"c*=.92+.12*fb(uv*2.);c*=1.-.4*dz(uv,vec2(.45,40.),.03);",
 antr:"c*=(.86+.26*fb(uv*vec2(5.,1.2)))*(1.-.25*dz(uv,vec2(40.,1.37),.012));",
 yol:"c*=.78+.4*fb(uv*.35);c*=.86+.28*ns(uv*26.);",
 kaldirim:"vec2 q=uv/.6;c*=(.86+.2*h21(floor(q)))*(1.-.28*dz(uv,vec2(.6),.014))*(.9+.18*fb(uv*.5));",
 cim:"float n=fb(uv*.22);c*=mix(vec3(.72,.78,.6),vec3(1.22,1.16,.92),n);c*=.62+.62*fb(uv*5.);c*=.8+.4*ns(uv*34.);",
 toprak:"c*=.55+.8*fb(uv*.6);c*=.75+.5*ns(uv*11.);",
 zar:"c*=.88+.2*fb(uv*.7);c*=1.-.12*dz(uv,vec2(1.,14.),.015);",zar2:"c*=.85+.25*fb(uv*.7);c*=1.-.15*dz(uv,vec2(1.,14.),.015);",
 tas2:"float r2=h21(floor(uv/vec2(.6,.3)));c*=(.88+.14*r2)*(.93+.12*fb(uv*vec2(2.,9.)))*(1.-.22*dz(uv,vec2(.6,.3),.008));",
 kum:"c*=.93+.12*fb(uv*vec2(3.,.7));",kum2:"c*=.95+.08*fb(uv*.6);",
 kenet:"vec2 q=aN.x>aN.z?uv.yx:uv;if(aN.y>.98)q=uv;c*=(.88+.2*fb(uv*.5))*(1.-.45*dz(q,vec2(.6,90.),.03));",
 kiremit:"vec2 q=aN.x>aN.z?uv.yx:uv;float r2=h21(floor(q/vec2(.5,.7)));c*=(.78+.36*r2)*(1.-.35*dz(q,vec2(.5,.7),.05));",
 duvar:"if(aN.y<.5){vec2 q=(uv+vec2(0.,.8))/vec2(3.2,3.1),f=fract(q),id=floor(q),w=fwidth(q)*.8;float a=smoothstep(.2-w.x,.2+w.x,f.x)*(1.-smoothstep(.8-w.x,.8+w.x,f.x))*smoothstep(.28-w.y,.28+w.y,f.y)*(1.-smoothstep(.8-w.y,.8+w.y,f.y));float bl=step(mod(id.x,4.),.5);c*=.93+.1*fb(uv*.4);c*=1.-.14*(1.-smoothstep(.05,.05+w.y,f.y));c=mix(c,c*.68,bl*(1.-smoothstep(.3,.3+w.y,f.y)));float s=h21(id);vec3 g=mix(vec3(.10,.14,.18),vec3(.32,.42,.5),s*s);g=mix(g,vec3(.60,.56,.52),step(.82,h21(id+9.))*step(.52,f.y));ek=step(.86,h21(id+3.7))*a;c=mix(c,g,a*.92);}else{ek=0.;c=vec3(.52,.53,.54)*(.85+.25*fb(uv));}",
 zemin:"float n=fb(uv*.05);c*=mix(vec3(.75,.8,.62),vec3(1.2,1.1,.9),n);c*=.7+.55*fb(uv*1.7);",
 isik:"float a=ns(uv*vec2(1.7,.9)+3.),p2=smoothstep(.45,.55,ns(vec2(uv.x*1.1,floor(uv.y/4.))));ek=mix(.55,1.35,smoothstep(0.,1.,vL))*(.62+.55*a);ek*=mix(1.,.45,step(.62,ns(vec2(uv.x*2.6,2.)))*step(vL,.38));ek*=1.-.55*dz(uv,vec2(.86,40.),.03);"
};
function desen(m,k){if(!DOKU[k])return m;m.onBeforeCompile=q=>{
 q.vertexShader=q.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vW,vNn;varying float vL;").replace("#include <begin_vertex>","#include <begin_vertex>\n{vec4 w=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw=instanceMatrix*w;\n#endif\nvW=w.xyz;vNn=normal;vL=position.y;}");
 q.fragmentShader=q.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vW,vNn;varying float vL;float ek=1.;"+GLSL)
 .replace("#include <color_fragment>",`#include <color_fragment>\n{vec3 aN=abs(vNn);vec2 uv=aN.y>.5?vW.xz:aN.x>.5?vW.zy:vW.xy;vec3 c=diffuseColor.rgb;${DOKU[k]}c*=mix(.72,1.,smoothstep(-.6,2.2,vW.y+step(.5,aN.y)*3.));diffuseColor.rgb=c;}`)
 .replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\ntotalEmissiveRadiance*=ek;")};m.customProgramCacheKey=()=>k;return m}
/* cam: her pano biraz farklı yansıtır */
function camla(m){m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vW;").replace("#include <begin_vertex>","#include <begin_vertex>\n{vec4 w=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw=instanceMatrix*w;\n#endif\nvW=w.xyz;}");
 q.fragmentShader=q.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vW;"+GLSL).replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>\n{vec2 k=floor(vW.xy/vec2(1.5,4.))+floor(vW.zz/1.5);normal=normalize(normal+.035*(vec3(h21(k),h21(k+7.),h21(k+13.))-.5)+.012*(vec3(ns(vW.xy*1.3+vW.z),ns(vW.yz*1.1),.5)-.5));}")};return m}
const GOK=`varying vec3 vD;uniform vec3 gs;uniform float zt;${GLSL}
vec3 gok(vec3 d){float y0=max(d.y,0.),s=max(dot(d,gs),0.);
 vec3 uf=vec3(.80,.90,1.),u=mix(uf,vec3(.40,.65,.95),smoothstep(0.,.22,y0));u=mix(u,vec3(.16,.40,.80),smoothstep(.18,.75,y0));
 u+=vec3(1.,.92,.75)*(pow(s,8.)*.16+pow(s,220.)*1.6);
 vec2 p=d.xz/(y0+.14);float n=fb(p*vec2(.55,.9)+vec2(zt*.010,0.)),n2=fb(p*vec2(1.7,2.7)+4.+vec2(zt*.016,0.));float b=smoothstep(.47,.70,n*.72+n2*.34)*smoothstep(.02,.16,y0);
 u=mix(u,mix(vec3(.74,.80,.88),vec3(1.08,1.06,1.02),smoothstep(.62,.34,n2)),b*.88);
 {float a=atan(d.z,d.x),k=fb(vec2(a*26.,d.y*60.)),h1=.088+.040*sin(a*3.+1.)+.024*sin(a*7.+2.)+.012*sin(a*17.+1.)+.007*sin(a*41.)+.010*fb(vec2(a*30.,1.)),h2=.036+.016*sin(a*4.+5.)+.010*sin(a*9.+3.)+.006*sin(a*23.)+.008*fb(vec2(a*44.,5.));float w=fwidth(d.y)+1e-4;
 u=mix(u,mix(mix(vec3(.34,.46,.60),vec3(.46,.58,.70),k),vec3(.66,.77,.86),smoothstep(h1,0.,d.y)*.75),1.-smoothstep(h1-w,h1+w,d.y));u=mix(u,mix(mix(vec3(.22,.36,.24),vec3(.36,.50,.32),k),vec3(.56,.68,.68),smoothstep(h2,0.,d.y)*.8),1.-smoothstep(h2-w,h2+w,d.y));}
 if(d.y<0.)u=mix(vec3(.56,.68,.68),vec3(.24,.30,.17),smoothstep(-.02,-.16,d.y));return u;}`;
export function maket(box){
 const cv=box.querySelector("canvas"),btns=[...box.querySelectorAll("[data-h]")],yuz=+box.dataset.y||0,EV=[[0,.12],[15,1.05],[50,1.95],[85,3.2],[100,4]],ara=(v,i,j)=>{for(let k=1;k<5;k++){const a=EV[k-1],b=EV[k];if(v<=b[i]||k===4)return Math.max(a[j],Math.min(b[j],a[j]+(v-a[i])/(b[i]-a[i])*(b[j]-a[j])))}},fT=p=>ara(p,0,1),fP=q=>ara(q,1,0),cub=box.querySelector("[data-cub]"),BG=yuz?fT(yuz):4,calm=matchMedia("(prefers-reduced-motion:reduce)").matches,small=matchMedia("(max-width:700px)").matches;
 let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:false,powerPreference:"high-performance"})}catch(e){box.hidden=true;return}
 R.setPixelRatio(Math.min(devicePixelRatio||1,small?1.75:2));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;let km=0;
 const S=new T.Scene(),C=new T.PerspectiveCamera(28,2,1,5000);
 
 const gsun=new T.Vector3(-.80,.62,.60).normalize(),GU={gs:{value:gsun},zt:{value:0}};
 const gokM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:GU,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:GOK+"void main(){gl_FragColor=vec4(gok(normalize(vD)),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"});
 const kubbe=new T.Mesh(new T.SphereGeometry(3000,48,32),gokM);kubbe.frustumCulled=false;kubbe.renderOrder=-5;
 {const e=new T.Scene();e.add(new T.Mesh(kubbe.geometry,gokM));const g=new T.PMREMGenerator(R);S.environment=g.fromScene(e,0,1,4000).texture;S.environmentIntensity=.72}
 S.add(kubbe);
 S.add(new T.HemisphereLight(0xcfe2ff,0x7c8463,.70));
 const sun=new T.DirectionalLight(0xfff0d8,3.5);sun.position.set(-1,1,1);sun.castShadow=true;sun.shadow.mapSize.set(small?1024:2048,small?1024:2048);
 0;sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;S.add(sun);
 const M=(c,r=.8,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
 const MT={beton:M(0xb9b6ae,.9),cam:M(0x46637c,.05,.8,{transparent:true,opacity:.5,envMapIntensity:1.5,depthWrite:false}),tas:M(0xe9e2d3,.75),fin:M(0x3a332c,.5,.4),altin:M(0xd9a92e,.35,.8),tur:M(0xdd8a2c,.7),toprak:M(0xa58d6c,1),demir:M(0x9c5a34,.6,.5),isk:M(0xc9ced6,.4,.7),
  isik:new T.MeshStandardMaterial({color:0x2a1c0c,emissive:0xffc27a,emissiveIntensity:.34}),yol:M(0x3a3b3e,.95),trav:M(0xc9ae8a,.85),kaldirim:M(0xc6c1b6,.9),cim:M(0x7a9c4c,1),govde:M(0x5b4330,1),cizgi:M(0xf2f2f2,.8),araba:M(0xffffff,.3,.4),kara:M(0x26282c,.55,.25),beyaz:M(0xf1eee6,.8),bej:M(0xcdb48c,.85),tugla:M(0x855747,.92),tas2:M(0xd3cdc2,.85),kum:M(0xc3b5a5,.8),kum2:M(0xe0d9ce,.8),zar:M(0x8d9298,.95),zar2:M(0x565b61,.95),kenet:M(0x4a4f56,.85,.1),kiremit:M(0xb87a5c,.9),duvar:M(0xffffff,.88,0,{emissive:0xffc080,emissiveIntensity:.12}),ahsap:M(0xa8703f,.7),gri:M(0x6d747c,.55,.3),mavi:M(0x47688a,.06,.7,{envMapIntensity:1.35}),ten:M(0xc99a78,.8),antr:M(0x3f454d,.75,.1)};
 for(const k in MT)desen(MT[k],k);camla(MT.cam);camla(MT.mavi);
 const L={};const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(46);
 // parça: x,y(alt),z; boy; a..b belirir; c..d kaybolur; m:"d" yukarıdan iner
 const add=(m,x,y,z,sx,sy,sz,a,b,o={})=>{(L[m]=L[m]||[]).push({x,y,z,sx,sy,sz,a,b,...o})};
 const D={m:"d"},K={x0:1e9,x1:-1e9,z0:1e9,z1:-1e9,h:0,b:[]};
 const PR=PROJE[box.dataset.pr]||PROJE.karacaoglan;
 /* taşıyıcı: temel, filiz, kolon, döşeme */
 function karkas(b){const{x0,x1,z0,z1,n,H=4,t0=1.02}=b,w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,nx=Math.max(1,Math.round(w/7)),nz=Math.max(1,Math.round(d/7)),st=.95/n;
  K.b.push(b);K.x0=Math.min(K.x0,x0);K.x1=Math.max(K.x1,x1);K.z0=Math.min(K.z0,z0);K.z1=Math.max(K.z1,z1);K.h=Math.max(K.h,n*H+(b.y||0));
  add("beton",cx,-.9,cz,w+2,.9,d+2,.3,.85);
  for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){const x=x0+.6+(w-1.2)*i/nx,z=z0+.6+(d-1.2)*j/nz;
   for(let k=0;k<4;k++)add("demir",x+(k%2-.5)*.45,0,z+((k>>1)-.5)*.45,.1,2,.1,.68+i*.012,.95+i*.012,{c:t0+.1,d:t0+.25});
   for(let f=0;f<n;f++)add("beton",x,f*H,z,.6,H-.35,.6,t0+f*st+i*.008,t0+f*st+st*.65+i*.008)}
  for(let f=0;f<n;f++)add("beton",cx,(f+1)*H-.35,cz,w-.3,.35,d-.3,t0+f*st+st*.65,t0+(f+1)*st,D);
 }
 /* dört cephe: fn(u,i,adet,kat,ön mü,koy) her modülde çağrılır; koy(malzeme,u,y,dışa,en,boy,kalınlık,a,b) */
 function cephe(b,mod,fn){const{x0,x1,z0,z1,n,H=4}=b,w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2;
  [[1,w,cx,z1,1,"on"],[1,w,cx,z0,-1,"arka"],[0,d,x1,cz,1,"sag"],[0,d,x0,cz,-1,"sol"]].forEach(([ax,len,fx,fz,s,ad])=>{
   if((b.kapali||[]).includes(ad))return;
   const koy=(m,u,y,out,en,boy,kal,a,c,o)=>ax?add(m,fx+u,y,fz+s*out,en,boy,kal,a,c,o):add(m,fx+s*out,y,fz+u,kal,boy,en,a,c,o);
   const c=Math.max(1,Math.round(len/mod)),g=len/c;for(let f=0;f<n;f++){const q=2.08+f/n*.5;for(let i=0;i<c;i++)fn({u:-len/2+(i+.5)*g,g,i,c,f,n,y:f*H,H,ad,len,a:q+i/c*.3,koy})
    }fn.kat&&fn.kat({koy,len,n,H,ad})})}
 const LI=(p=.6)=>rnd()<p,ia=()=>{const a=3.1+rnd()*.5;return[a,a+.15]};
 const cati=(b,o,m,h=.5,alt)=>{const{x0,x1,z0,z1,n,H=4}=b,y=n*H,cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0+o*2,d=z1-z0+o*2;if(alt)add(alt,cx,y+.02,cz,w-.3,.22,d-.3,2.75,2.9,D);add(m,cx,y+(alt?.24:.02),cz,w,h,d,2.8,2.97,D)};
 /* kırma çatı: saçak + dört eğimli yüzey */
 const KC=[],hipG=(w,d,h)=>{const s=Math.min(w,d)/2,q=w>=d,A=[-w/2,0,-d/2],B=[w/2,0,-d/2],X=[w/2,0,d/2],Y=[-w/2,0,d/2],P=q?[-w/2+s,h,0]:[0,h,-d/2+s],Q=q?[w/2-s,h,0]:[0,h,d/2-s],F=q?[[Y,X,Q],[Y,Q,P],[B,A,P],[B,P,Q],[X,B,Q],[A,Y,P]]:[[X,B,P],[X,P,Q],[A,Y,Q],[A,Q,P],[Y,X,Q],[B,A,P]],g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(F.flat(2),3));g.computeVertexNormals();return g};
 const kirma=(b,o,h,m="kenet",alt="ahsap")=>{const{x0,x1,z0,z1,n,H=4}=b,y=n*H,cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0+o*2,d=z1-z0+o*2;add(alt,cx,y+.02,cz,w-.25,.2,d-.25,2.75,2.9,D);add("kara",cx,y+.22,cz,w,.26,d,2.8,2.95,D);KC.push({g:hipG(w,d,h),m,x:cx,y:y+.48,z:cz,a:2.85,b:3.02})};
 const ust=(b,m="zar",o=0,e=.5)=>{const y=b.n*(b.H||4)+e;add(m,(b.x0+b.x1)/2,y,(b.z0+b.z1)/2,b.x1-b.x0+o*2-1.4,.07,b.z1-b.z0+o*2-1.4,2.98,3.05)};
 const klima=(b,k,mm="isk")=>{const y=b.n*(b.H||4)+.5;for(let i=0;i<k;i++)add(mm,b.x0+(b.x1-b.x0)*(i+1)/(k+1),y,(b.z0+b.z1)/2-2,2.6,1.3,2,2.98+i*.03,3.1+i*.03,D)};
 const parapet=(b,m,h=1)=>{const{x0,x1,z0,z1,n,H=4}=b,y=n*H,cx=(x0+x1)/2,cz=(z0+z1)/2;add("zar",cx,y,cz,x1-x0-.4,.1,z1-z0-.4,2.7,2.85);
  for(const z of[z0-.15,z1+.15])add(m,cx,y-.3,z,x1-x0+.9,h,.55,2.78,2.95,D);for(const x of[x0-.15,x1+.15])add(m,x,y-.3,cz,.55,h,z1-z0+.9,2.78,2.95,D)};
 const GR=[],basamak=(x,z,w,k=5)=>{GR.push([x,w]);for(let i=0;i<k;i++)add("kaldirim",x,-.7+i*.17,z+(k-i)*.42,w,.17,.9+(k-i)*.42,2.95+i*.02,3.1+i*.02)};
 const TT={add,karkas,cephe,cati,kirma,ust,klima,parapet,basamak,LI,ia,D,K};PR.kur(TT);
 const cxB=(K.x0+K.x1)/2,czB=(K.z0+K.z1)/2,W=K.x1-K.x0,DZ=K.z1-K.z0,SP=Math.max(W,DZ*1.2),yol=K.z1+17,UZ=Math.max((SP*.5+10)/1.7,K.h*.95+DZ*.28+3)/.2493;
 // iskele: ön cephedeki bloklar
 {const q=K.b.filter(b=>b.z1>K.z1-3),x0=Math.min(...q.map(b=>b.x0)),x1=Math.max(...q.map(b=>b.x1)),w=x1-x0,n=Math.round(w/3.2),h=Math.max(...q.map(b=>b.n*(b.H||4)));for(let i=0;i<=n;i++)for(const z of[1.9,3.1])add("isk",x0+w*i/n,0,K.z1+z,.1,h*.95,.1,1.3+i/n*.3,1.95+i/n*.1,{c:2.8,d:3});
  for(let y=3;y<h;y+=4)add("ahsap",(x0+x1)/2,y,K.z1+2.5,w,.1,1.25,1.4+y/h*.5,1.55+y/h*.5,{c:2.8,d:2.98})}
 // şantiye: toprak saha, çit, konteyner, malzeme
 {const X={c:3.02,d:3.2};add("toprak",cxB+2,-.83,czB+4,W+34,.06,DZ+34,-2,-1,X);
  const cit=(x,z,l,ax)=>{const n=Math.round(l/3);for(let i=0;i<n;i++){const u=-l/2+(i+.5)*l/n;add(i%4===1?"altin":"beyaz",ax?x+u:x,-.75,ax?z:z+u,ax?l/n-.06:.08,2,ax?.08:l/n-.06,-2,-1,X)}};
  cit(cxB+2,czB-DZ/2-13,W+34,1);cit(cxB+2-W/2-17,czB+4,DZ+34,0);cit(cxB+2+W/2+17,czB+4,DZ+34,0);
  for(let i=0;i<4;i++)add(["beyaz","mavi","beyaz","gri"][i],K.x1+7+(i>1?0:0),-.75+(i%2)*2.6,K.z1-3-(i>1?7:0),2.5,2.55,6.1,-2,-1,X);
  for(let i=0;i<5;i++)add("demir",K.x0+5+i*1.5,-.75,K.z1+11,1.1,.5+(i%3)*.25,9,-2,-1,X);
  for(let i=0;i<9;i++)add("ahsap",K.x0+20+(i%3)*2.6,-.75+(i/3|0)*.62,K.z1+11.5,2.4,.5,2.4,-2,-1,X);
  for(let i=0;i<6;i++)add("tugla",K.x0+34+(i%3)*1.7,-.75+(i/3|0)*1.05,K.z1+11,1.3,1,1.3,-2,-1,X)}
 // çevre: ölçüler gerçek (araç 4,6 m, insan 1,7 m, ağaç 5–8 m)
 const YW=W+520,YI=W+44,YD=(YW-YI)/2;add("yol",cxB,-.78,yol,YI,.12,8,3.02,3.3);for(const s of[-1,1])add("yol",cxB+s*(YI+YD)/2,-.78,yol,YD,.12,8,-3,-2);
 for(let i=0;i<YW/7-1;i++){const x=cxB-YW/2+4+i*7,d=Math.abs(x-cxB)>YI/2;add("cizgi",x,-.68,yol,3,.04,.18,d?-3:3.3,d?-2:3.45)}
 add("kaldirim",cxB,-.78,yol-5.4,YI,.2,2.6,3.02,3.3);add("kaldirim",cxB,-.78,(K.z1+yol-6.6)/2,W+12,.14,yol-6.6-K.z1,3,3.25);
 for(const s of[-1,1])add("cim",cxB+s*(W/2+16),-.8,czB+3,20,.18,DZ+22,2.98,3.25);add("cim",cxB,-.8,K.z0-9,W+12,.18,16,2.98,3.25);
 /* ön bahçe: çim adaları, çit bitkisi, çiçekler, banklar */
 const BH=[],on1=K.z1+1.6,on2=yol-6.9,oy=(on1+on2)/2,od=on2-on1-2.6;{const n=Math.max(3,Math.round((W+8)/17)),g=(W+8)/n;for(let i=0;i<n;i++){let a=cxB-(W+8)/2+i*g+1.4,b=a+g-2.8;for(const[x,w]of GR){if(b>x-w/2-2&&a<x+w/2+2){if(x-w/2-2-a>b-(x+w/2+2))b=x-w/2-2;else a=x+w/2+2}}if(b-a<3)continue;add("kaldirim",(a+b)/2,-.66,oy,b-a+.5,.14,od+.5,3.05,3.2);add("cim",(a+b)/2,-.62,oy,b-a,.2,od,3.1,3.3);BH.push([a,b])}}
 for(const[a,b]of BH){const x=(a+b)/2;add("ahsap",x,-.35,on2-.4,2,.09,.55,3.35,3.5);add("kara",x-.8,-.6,on2-.4,.08,.3,.5,3.35,3.5);add("kara",x+.8,-.6,on2-.4,.08,.3,.5,3.35,3.5)}
 /* yan ve arka sokaklar */
 const yanX=W/2+34,arZ=K.z0-27;for(const s of[-1,1])add("yol",cxB+s*yanX,-.79,yol-260,7,.12,512,-3,-2);add("yol",cxB,-.785,arZ,YW,.12,7,-3,-2);
 /* yolun karşısı: otopark ve yeşil bant */
 const oz=yol+13.5,ow=W+30,on=Math.floor(ow/2.7);add("kaldirim",cxB,-.78,yol+5.2,ow+4,.2,2,-3,-2);add("yol",cxB,-.78,oz,ow,.13,14,-3,-2);for(let i=0;i<=on;i++)add("cizgi",cxB-ow/2+i*2.7,-.65,oz+4,.12,.03,5,-3,-2);add("cim",cxB,-.8,yol+23,ow+4,.24,4.6,-3,-2);
 const tr=[],agac=(x,z,s,hz)=>{const a=hz?-3:3.15+rnd()*.45;add("govde",x,-.7,z,.32*s,2.6*s,.32*s,a,a+.12);tr.push({x,y:3.3*s,z,s:1.9*s,a:a+.06,b:a+.3},{x:x+.6*s,y:4.6*s,z:z+.3,s:1.35*s,a:a+.1,b:a+.35})};
 for(let i=0;i<Math.round(W/11)+3;i++)agac(cxB-W/2-10+i*(W+20)/(Math.round(W/11)+2),yol-5.4,.75+rnd()*.3);
 for(let i=0;i<18;i++){const s=i%2?1:-1;agac(cxB+s*(W/2+9+rnd()*20),czB-DZ/2-4+rnd()*(DZ+14),.85+rnd()*.55)}
 for(let i=0;i<Math.round(W/8);i++)agac(cxB-W/2+rnd()*W,K.z0-5-rnd()*10,.8+rnd()*.6);
 /* aydınlatma direkleri */
 for(let i=0;i<Math.round(W/13)+1;i++){const x=cxB-W/2+i*W/Math.round(W/13)+3,a=3.2+i*.03;add("kara",x,-.7,K.z1+9.2,.1,4.2,.1,a,a+.15);add("isik",x,3.5,K.z1+9.2,.34,.34,.34,3.5,3.6)}
 const cic=[[.93,.55,.62],[.13,.8,.6],[0,.0,.92],[.78,.42,.62],[.02,.7,.56]];for(const[a,b]of BH){const n=Math.max(1,Math.round((b-a)/7.5));for(let i=0;i<n;i++)agac(a+(b-a)*(i+.5)/n,oy+(rnd()-.5)*.8,.62+rnd()*.25);
  for(let x=a+.5;x<b-.3;x+=small?.95:.62){tr.push({x,y:-.12,z:oy+od/2-.45,s:.46+rnd()*.08,a:3.3,b:3.5,h:[.27,.36,.27]});}
  for(let i=0;i<(b-a)*(small?.9:3);i++)tr.push({x:a+.6+rnd()*(b-a-1.2),y:-.3,z:oy-od/2+.5+rnd()*.95,s:.2+rnd()*.16,a:3.3,b:3.55,h:rnd()<.3?[.27,.4,.34]:cic[(i>>2)%5]})}
 for(const s of[-1,1])for(let i=0;i<14;i++)tr.push({x:cxB+s*(W/2+7.2),y:-.1,z:czB-DZ/2-4+i*(DZ+12)/13,s:.6+rnd()*.15,a:3.15,b:3.4,h:[.27,.36,.28]});
 for(let i=0;i<ow/5;i++)tr.push({x:cxB-ow/2+i*5+rnd()*2,y:.05,z:yol+22.6+rnd()*1.4,s:.75+rnd()*.35,a:-3,b:-2});
 for(let i=0;i<W/3.2;i++)tr.push({x:cxB-W/2+1+i*3.2+rnd(),y:-.15,z:yol-4.1,s:.42+rnd()*.12,a:3.2,b:3.4});
 const G=new T.Group();S.add(G);
 /* komşu binalar: kameranın önüne geçen kendiliğinden alçalır */
 const KN=[],yog=PR.yog??.75,kr=[0xd9d2c5,0xcfc3ae,0xc9b8a4,0xdcd9d2,0xbfc2c3,0xc4ab98,0xd3cab7,0xb0b6b2];
 {const sn=(x,m)=>Math.round(x/m)*m,ekle=(x,z,on)=>{if(rnd()>yog){if(!on)for(let i=0;i<3;i++)agac(x+(rnd()-.5)*18,z+(rnd()-.5)*16,1+rnd()*.7,1);return}const w=sn(12+rnd()*10,6.4),d=sn(11+rnd()*6,6.4),n=(PR.kat||3)+Math.floor(rnd()*3);KN.push({x:sn(x+(rnd()-.5)*5,3.2),z:sn(z+(rnd()-.5)*4,3.2),w,d,h:n*3.1,c:kr[rnd()*8|0],k:rnd()<.72,t:rnd()<.8});if(rnd()<.8&&!on)agac(x+w/2+3,z+d/2+2,.9+rnd()*.5,1)};
  for(let j=0;j<5;j++)for(let i=-6;i<=6;i++){const x=cxB+i*30,z=arZ-17-j*29;if(Math.abs(Math.abs(x-cxB)-yanX)>13)ekle(x,z)}
  for(const s of[-1,1])for(let i=0;i<4;i++)for(let j=0;j<3;j++){const z=yol-20-j*27;if(z>arZ+14)ekle(cxB+s*(yanX+18+i*29),z)}
  for(let j=0;j<3;j++)for(let i=-5;i<=5;i++)ekle(cxB+i*31,yol+42+j*30,1)}
 {const r=SP*.68+12,c=new T.Vector3(cxB,0,czB);sun.position.set(-.80,.78,.62).normalize().multiplyScalar(r*2).add(c);sun.target.position.copy(c);S.add(sun.target);Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:r*4.2});sun.shadow.camera.updateProjectionMatrix();S.fog=new T.Fog(0xc3d5de,UZ*1.35,UZ*2+1000)}
 const VH=Math.ceil((K.h+13)/2)*2,VJ=Math.max(24,Math.round(W*.6/2)*2);
 const zemin=new T.Mesh(new T.CircleGeometry(1500,64).rotateX(-Math.PI/2),desen(M(0x7f9660,1),"zemin"));zemin.position.set(cxB,-.84,czB);zemin.receiveShadow=true;G.add(zemin);
 const cukur=new T.Mesh(new T.BoxGeometry(W+7,.1,DZ+7),MT.toprak);cukur.position.set(cxB,-.8,czB);cukur.receiveShadow=true;cukur.visible=false;G.add(cukur);
 const ub=new T.BoxGeometry(1,1,1).translate(0,.5,0),I=[],o=new T.Object3D();
 for(const k in L){const m=new T.InstancedMesh(ub,MT[k],L[k].length);m.castShadow=!["cam","isik","yol","cizgi","cim","kaldirim"].includes(k);m.receiveShadow=k!=="cam";m.frustumCulled=false;G.add(m);I.push([m,L[k]])}
 for(const q of KC){q.o=new T.Mesh(q.g,MT[q.m]);q.o.castShadow=q.o.receiveShadow=true;q.o.position.set(q.x,q.y,q.z);G.add(q.o)}
 const kmG=new T.InstancedMesh(ub,MT.duvar,KN.length),kmR=new T.InstancedMesh(hipG(1.25,1,1),MT.kiremit,KN.length),kmP=new T.InstancedMesh(ub,MT.beyaz,KN.length);KN.forEach((e,i)=>{kmG.setColorAt(i,new T.Color(e.c));kmR.setColorAt(i,new T.Color(e.t?[0xffffff,0xe8c0a8,0xffd9c0][i%3]:0x8f949c))});
 for(const m of[kmG,kmR,kmP]){m.frustumCulled=false;m.castShadow=m.receiveShadow=true;G.add(m)}
 let kyw=9,gg=0,gz=0;const komsu=()=>{if(Math.abs(kyw-yaw)<.004)return;kyw=yaw;const sx=Math.sin(yaw),sz=Math.cos(yaw);KN.forEach((e,i)=>{const X=e.x-cxB,Z=e.z-czB,il=X*sx+Z*sz,yn=Math.abs(X*sz-Z*sx),gen=(Math.abs(W*sz)+Math.abs(DZ*sx))/2+24;const kp=E((il+6)/22)*(1-E((yn-gen)/30)),k=1-kp,y=k<.02?0:k;
   o.rotation.set(0,0,0);o.position.set(e.x,-.8,e.z);y?o.scale.set(e.w,e.h*y,e.d):o.scale.setScalar(0);o.updateMatrix();kmG.setMatrixAt(i,o.matrix);
   o.position.y=-.8+e.h*y;y?o.scale.set(e.w+1.1,.35,e.d+1.1):o.scale.setScalar(0);o.updateMatrix();kmP.setMatrixAt(i,o.matrix);
   o.position.y+=.35;y&&e.k?o.scale.set((e.w+1.1)/1.25,Math.min(e.w,e.d)*.2*y,e.d+1.1):o.scale.setScalar(0);o.updateMatrix();kmR.setMatrixAt(i,o.matrix)});for(const m of[kmG,kmR,kmP])m.instanceMatrix.needsUpdate=true;gg=1};
 const yap=(()=>{const k=document.createElement("canvas");k.width=k.height=128;const x=k.getContext("2d");for(let i=0;i<96;i++){const a=rnd()*6.28,q=Math.sqrt(rnd())*52,u=64+Math.cos(a)*q,v=64+Math.sin(a)*q,g=105+rnd()*100|0;x.save();x.translate(u,v);x.rotate(rnd()*6.28);x.fillStyle=`rgb(${g*.88|0},${g},${g*.60|0})`;x.beginPath();x.ellipse(0,0,6.5+rnd()*4,3+rnd()*1.8,0,0,6.3);x.fill();x.restore()}const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t})();
 const tac=(()=>{const L=[],n=small?46:84,v=new T.Vector3(),e=new T.Euler();for(let i=0;i<n;i++){const u=rnd()*2-1,a=rnd()*6.28,q=.62+.38*Math.cbrt(rnd()),k=Math.sqrt(1-u*u);v.set(Math.cos(a)*k*q,u*q*1.12,Math.sin(a)*k*q).multiplyScalar(.86+.2*Math.sin(a*3+u*4));const g=new T.PlaneGeometry(.92,.92);e.set(rnd()*3,rnd()*6.28,rnd()*3);g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(e));g.translate(v.x,v.y,v.z);const N=g.attributes.normal,nn=v.clone().normalize();nn.y+=.35;nn.normalize();for(let j=0;j<4;j++)N.setXYZ(j,nn.x,nn.y,nn.z);const c=new Float32Array(12),o=.42+.58*Math.min(1,v.length())*(.6+.4*(v.y*.5+.5));c.fill(o);g.setAttribute("color",new T.BufferAttribute(c,3));L.push(g)}return mergeGeometries(L)})();
 const tm=new T.InstancedMesh(tac,new T.MeshStandardMaterial({map:yap,alphaTest:.42,side:T.DoubleSide,roughness:1,vertexColors:true,envMapIntensity:.8,color:0xe2ead2}),tr.length);
 tr.forEach((e,i)=>tm.setColorAt(i,e.h?new T.Color().setHSL(e.h[0],e.h[1],e.h[2]+rnd()*.08):new T.Color().setHSL(.22+rnd()*.08,.38+rnd()*.16,.36+rnd()*.12)));
 tm.castShadow=true;tm.receiveShadow=true;tm.frustumCulled=false;G.add(tm);
 /* uzak ağaçlar */
 {const n=small?110:240,f=new T.InstancedMesh(tac,tm.material,n);for(let i=0;i<n;i++){const a=rnd()*6.28,q=UZ*1.62+14+rnd()*rnd()*150,k=3.2+rnd()*3.2;o.position.set(cxB+Math.cos(a)*q,k*.95-.8,czB+Math.sin(a)*q);if(Math.abs(o.position.z-yol)<9)o.position.z+=22;o.scale.set(k,k*1.15,k);o.rotation.set(0,rnd()*6,0);o.updateMatrix();f.setMatrixAt(i,o.matrix);f.setColorAt(i,new T.Color().setHSL(.23+rnd()*.07,.36,.32+rnd()*.10))}o.rotation.set(0,0,0);f.frustumCulled=false;G.add(f)}
 /* araçlar ve insanlar */
 const ars=[],ins=[];
 for(let i=0;i<7;i++)ars.push({x:cxB-W/2-16+i*(W+32)/6+rnd()*4,z:yol+(i%2?-2:2),y:i%2?Math.PI:0,c:[0xf2f2f0,0x1d2126,0x6e2a26,0x9aa1a8,0x2c3c50,0xd8d4c8][i%6],a:3.45+i*.03});
 for(let i=0;i<on;i++)if(rnd()<.6)ars.push({x:cxB-ow/2+(i+.5)*2.7,z:oz+4,y:Math.PI/2*(rnd()<.5?1:-1),c:[0xf2f2f0,0x1d2126,0x9aa1a8,0x2c3c50,0xd8d4c8,0x5c6268,0x6e2a26][rnd()*7|0],a:-3});
 for(let i=0;i<22;i++)ins.push({x:cxB+(rnd()-.5)*W*.92,z:on2-.2+rnd()*1.6,y:rnd()*6.28,s:.93+rnd()*.14,c:[0x26303c,0x7a3b30,0xd9d2c4,0x3f5a78,0x4b4f45,0x151719][i%6],a:3.4+rnd()*.3});
 const kes=new T.Shape();kes.moveTo(-2.25,.32);kes.lineTo(-2.28,.78);kes.quadraticCurveTo(-2.2,1.0,-1.75,1.04);kes.lineTo(-1.15,1.42);kes.quadraticCurveTo(-.4,1.56,.35,1.45);kes.lineTo(1.12,1.04);kes.quadraticCurveTo(2.05,.96,2.24,.72);kes.lineTo(2.28,.32);kes.closePath();
 const kas=new T.ExtrudeGeometry(kes,{depth:1.62,bevelEnabled:true,bevelSize:.09,bevelThickness:.1,bevelSegments:3,curveSegments:10}).translate(0,0,-.81);
 const cs=new T.Shape();cs.moveTo(-1.52,1.04);cs.lineTo(-1.06,1.36);cs.quadraticCurveTo(-.4,1.47,.3,1.37);cs.lineTo(.9,1.04);cs.closePath();const cmg=new T.ExtrudeGeometry(cs,{depth:1.86,bevelEnabled:false}).translate(0,0,-.93);
 const tk=mergeGeometries([[-1.42,.8],[1.42,.8],[-1.42,-.8],[1.42,-.8]].map(p=>new T.CylinderGeometry(.33,.33,.24,20).rotateX(Math.PI/2).translate(p[0],.33,p[1])));
 const lam=mergeGeometries([[2.3,.55,.6],[2.3,.55,-.6]].map(p=>new T.BoxGeometry(.06,.13,.34).translate(...p)));
 const gov=mergeGeometries([new T.CapsuleGeometry(.075,.62,3,8).translate(-.09,.42,0),new T.CapsuleGeometry(.075,.62,3,8).translate(.09,.42,.07),new T.CapsuleGeometry(.18,.4,4,10).scale(1,1,.68).translate(0,1.13,0),new T.CapsuleGeometry(.05,.46,3,6).rotateZ(.12).translate(-.25,1.1,0),new T.CapsuleGeometry(.05,.46,3,6).rotateZ(-.12).translate(.25,1.1,0)]);
 const kum=(g,m,L,renk)=>{const q=new T.InstancedMesh(g,m,L.length);if(renk)L.forEach((e,i)=>q.setColorAt(i,new T.Color(e.c)));q.castShadow=true;q.frustumCulled=false;q.userData.L=L;G.add(q);return q};
 const KM=[kum(kas,M(0xffffff,.28,.35),ars,1),kum(cmg,M(0x0c1118,.06,.6),ars),kum(tk,M(0x121212,.8),ars),kum(lam,new T.MeshStandardMaterial({color:0xffffff,emissive:0xffe2b0,emissiveIntensity:3}),ars),kum(gov,M(0xffffff,.85),ins,1),kum(new T.SphereGeometry(.115,12,10).translate(0,1.58,0),M(0xb98a6b,.7),ins)];
 // kule vinç
 const V=new T.Group(),VY=M(0xf0b51e,.45,.3),KB=[],bar=(a,b,w=.14)=>{const p=new T.Vector3(...a),q=new T.Vector3(...b);o.position.copy(p).add(q).multiplyScalar(.5);o.scale.set(w,w,p.distanceTo(q));o.lookAt(q);o.updateMatrix();KB.push(o.matrix.clone());o.rotation.set(0,0,0)};
 const kafes=(arr,parent)=>{const m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),VY,arr.length);arr.forEach((x,i)=>m.setMatrixAt(i,x));m.castShadow=true;m.frustumCulled=false;parent.add(m)};
 for(let y=0;y<VH;y+=2){const c=[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]];c.forEach((p,i)=>{const n=c[(i+1)%4];bar([p[0],y,p[1]],[p[0],y+2,p[1]]);bar([p[0],y,p[1]],[n[0],y+2,n[1]],.09)})}
 kafes(KB.splice(0),V);const J=new T.Group();J.position.y=VH;V.add(J);
 for(let x=-10;x<VJ;x+=2){const t=x>=0?1.7-x*.8/VJ:1.2;for(const z of[-.7,.7]){bar([x,0,z],[x+2,0,z]);bar([x,0,z],[x+1,t,0],.08);bar([x+1,t,0],[x+2,0,z],.08)}bar([x+1,t,0],[x+3,t,0],.12);bar([x,0,-.7],[x,0,.7],.08)}
 bar([0,0,0],[0,6,0],.4);bar([0,6,0],[VJ*.7,1.2,0],.08);bar([0,6,0],[-9.5,.8,0],.08);kafes(KB.splice(0),J);
 const kut=(m,x,y,z,a,b,c,p)=>{const k=new T.Mesh(new T.BoxGeometry(a,b,c),m);k.position.set(x,y,z);k.castShadow=true;p.add(k);return k};
 kut(MT.beton,-9,-1,0,2.4,2.6,1.6,J);kut(MT.kara,1.2,-.9,1.3,1.6,1.8,1.4,J);
 const ip=kut(MT.kara,VJ*.6,-5,0,.07,10,.07,J),yuk=kut(MT.beton,VJ*.6,-10,0,3.4,.35,2,J);V.position.set(K.x0-4.5,-.7,K.z0+DZ*.3);G.add(V);
 let gir=-1,hy=PR.yaw??-.5,hp=PR.pit??.21;let t=box.dataset.bas?4:calm?BG:.3,hed=box.dataset.bas?4:BG,yaw=PR.yaw??-.5,vy=0,pit=PR.pit??.21,zz=1,tz=1,px=0,py=0,pd=0,ak=false,PN=new Map(),son=0,gor=false,eski=-1,drg=null;
 function kur(){for(const[m,l]of I){l.forEach((e,i)=>{let k=E((t-e.a)/(e.b-e.a));if(e.c!=null)k*=1-E((t-e.c)/(e.d-e.c));const d=e.m==="d";
   o.position.set(e.x,e.y+(d?(1-k)*5:0),e.z);k<.002?o.scale.setScalar(0):o.scale.set(d?e.sx*Math.min(1,k*1.6):e.sx,d?e.sy:e.sy*k,d?e.sz*Math.min(1,k*1.6):e.sz);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.instanceMatrix.needsUpdate=true}
  for(const q of KC){const k=E((t-q.a)/(q.b-q.a));q.o.visible=k>.01;q.o.scale.set(1,Math.max(k,.01),1);q.o.position.y=q.y+(1-k)*5}
  tr.forEach((e,i)=>{const k=E((t-e.a)/(e.b-e.a));o.position.set(e.x,e.y,e.z);o.rotation.set(0,i*1.7,0);o.scale.set(e.s*k,e.s*k*1.05,e.s*k);o.updateMatrix();tm.setMatrixAt(i,o.matrix)});tm.instanceMatrix.needsUpdate=true;o.rotation.set(0,0,0);
  for(const q of KM){q.userData.L.forEach((e,i)=>{const k=E((t-e.a)/.18);o.position.set(e.x,-.7,e.z);o.rotation.set(0,e.y,0);o.scale.setScalar((e.s||1)*k);o.updateMatrix();q.setMatrixAt(i,o.matrix)});q.instanceMatrix.needsUpdate=true}o.rotation.set(0,0,0);
  const v=E((t-.25)/.4)*(1-E((t-2.95)/.3));V.visible=v>.01;V.scale.set(1,Math.max(.01,v),1);V.scale.x=V.scale.z=Math.min(1,v*1.5)||.01;
  const g=E((t-3.05)/.6);MT.cam.opacity=.66-g*.30;MT.mavi.envMapIntensity=1.7;sun.intensity=3.5;R.toneMappingExposure=.98}
 function boy(){if(!hazir)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);if(typeof EC!=="undefined"&&EC){EC.setPixelRatio(R.getPixelRatio());EC.setSize(w,h)}C.aspect=w/h;C.updateProjectionMatrix()}
 let hazir=false;const ro=new ResizeObserver(boy);
 let elde=false;const AS=(box.dataset.as||"").split("|"),yazi=()=>{if(!cub)return;const p=Math.round(elde?+cub.value:fP(t)),e=p<15?0:p<50?1:p<85?2:p<100?3:4;if(!elde)cub.value=p;cub.style.setProperty("--p",p);cub.setAttribute("aria-valuetext",AS[e]+" %"+p);const z=box.querySelector("[data-as]");if(z)z.textContent=AS[e];const y=box.querySelector("[data-yz]");if(y)y.textContent="%"+p};
 const isaret=()=>btns.forEach(b=>b.setAttribute("aria-pressed",Math.abs(hed-(b.dataset.h==="bitmis"?4:BG))<.004));
 if(cub){cub.addEventListener("input",()=>{elde=true;hed=fT(+cub.value);isaret();yazi()});for(const k of["change","blur"])cub.addEventListener(k,()=>{elde=false})}
 btns.forEach(b=>b.addEventListener("click",()=>{elde=false;hed=b.dataset.h==="bitmis"?4:BG;isaret()}));isaret();
 const sin=(n,a)=>Math.max(-a,Math.min(a,n)),yak=q=>{tz=Math.max(1,Math.min(4,q));cv.style.touchAction=tz>1.05?"none":"pan-y"};
 cv.addEventListener("pointerdown",e=>{PN.set(e.pointerId,[e.clientX,e.clientY]);ak=true;pd=0;drg=[e.clientX,e.clientY,hy,hp,px,py];gir=gir<0?-1:9;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener("pointermove",e=>{if(!PN.has(e.pointerId))return;PN.set(e.pointerId,[e.clientX,e.clientY]);if(PN.size===2){const[a,b]=[...PN.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)yak(tz*d/pd);pd=d;drg=null;return}if(!drg)return;const dx=e.clientX-drg[0],dy=e.clientY-drg[1];
  if(tz>1.05){px=sin(drg[4]-dx/cv.clientWidth/zz,.5-.5/zz);py=sin(drg[5]-dy/cv.clientHeight/zz,.5-.5/zz);return}
  hy=drg[2]-dx*.006;if(e.pointerType==="mouse")hp=Math.max(.05,Math.min(.95,drg[3]+dy*.004))});
 for(const k of["pointerup","pointercancel"])cv.addEventListener(k,e=>{PN.delete(e.pointerId);drg=null;pd=0});
 cv.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")ak=false});
 cv.addEventListener("wheel",e=>{if(!ak&&!e.ctrlKey)return;e.preventDefault();yak(tz*(e.deltaY<0?1.15:.87))},{passive:false});
 cv.addEventListener("dblclick",()=>yak(tz>1.3?1:2.2));
 {const d=document.createElement("div");d.className="zm";for(const[s,a,f]of[["+","+",()=>yak(tz*1.45)],["\u2212","-",()=>yak(tz/1.45)],["\u21BA","0",()=>{yak(1);hy=PR.yaw??-.5;hp=PR.pit??.21}]]){const b=document.createElement("button");b.type="button";b.textContent=s;b.setAttribute("aria-label","zoom "+a);b.addEventListener("click",f);d.append(b)}box.append(d)}
 const io=new IntersectionObserver(e=>{gor=e[0].isIntersecting},{threshold:.15});io.observe(cv);
 function kare(n){if(!box.isConnected){ro.disconnect();io.disconnect();R.dispose();return}if(!box.dataset.tek)requestAnimationFrame(kare);const dt=Math.min(.05,(n-son)/1000);son=n;if((!gor||document.hidden||(document.body.classList.contains("open")&&!box.closest(".vw")))&&eski>=0)return;km++;const dur=t===eski&&!drg&&Math.abs(vy)<.0002&&!(gir>=0&&gir<9)&&Math.abs(tz-zz)<.002&&!box.dataset.tek;if(dur&&km%(small?4:2))return;
  if(gor){const d=hed-t;if(Math.abs(d)>.0005)t+=Math.sign(d)*Math.min(Math.abs(d),dt*Math.max(.55,Math.abs(d)*(elde?9:.8)));}
  const ks=1-Math.exp(-dt*9);vy=(hy-yaw)*ks;yaw+=vy;pit+=(hp-pit)*ks;if(gir>=0&&gir<9){gir+=dt/2.6;if(gir>=1)gir=9}komsu();if(gg&&n-gz>140){gg=0;gz=n;R.shadowMap.needsUpdate=true}zz+=(tz-zz)*.14;if(tz<1.02){px*=.86;py*=.86}
  if(t!==eski){kur();eski=t;yazi();R.shadowMap.needsUpdate=true}else if(V.visible&&!calm&&km%12<2)R.shadowMap.needsUpdate=true;
  if(!calm){J.rotation.y=Math.sin(n*.00028)*.75-.25;const y=6+4*(Math.sin(n*.0006)+1);ip.scale.y=y/10;ip.position.y=-y/2;yuk.position.y=-y}
  const gk=gir<0||gir>=9?0:Math.pow(1-gir,3),u=(C.aspect<1.25?PR.uz||.72:1)*Math.max((SP*.5+10)/Math.min(1.7,C.aspect),K.h*.95+DZ*.28+3)/Math.tan(.2443)*(1+.34*gk),pi=pit+.16*gk,ya=yaw+.42*gk,cy=K.h*.36,ly=K.h*(C.aspect<1.25?.15:.12);C.position.set(cxB+Math.sin(ya)*Math.cos(pi)*u,cy+Math.sin(pi)*u,czB+Math.cos(ya)*Math.cos(pi)*u);C.lookAt(cxB,ly,czB);{const w=cv.clientWidth,h=cv.clientHeight;if(zz>1.003)C.setViewOffset(w,h,w*(.5-.5/zz+sin(px,.5-.5/zz)),h*(.5-.5/zz+sin(py,.5-.5/zz)),w/zz,h/zz);else if(C.view&&C.view.enabled)C.clearViewOffset()}GU.zt.value=n/1000;kubbe.position.copy(C.position);ciz(dt)}
 /* parlama + kenar yumuşatma; yavaş cihazda kendiliğinden hafifler */
 let EC=null,sr=0,sn=0,kd=0;const kurFx=()=>{const w=cv.clientWidth,h=cv.clientHeight,p=R.getPixelRatio(),rt=new T.WebGLRenderTarget(w*p,h*p,{type:T.HalfFloatType,samples:4});EC=new EffectComposer(R,rt);EC.addPass(new RenderPass(S,C));const ao=new GTAOPass(S,C,w,h);ao.updateGtaoMaterial({radius:3.2,distanceExponent:1.4,thickness:2,scale:1.15,samples:12});ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:12});ao.blendIntensity=.9;EC.ao=ao;EC.addPass(ao);EC.addPass(new UnrealBloomPass(new T.Vector2(w/2,h/2),.30,.6,.95));EC.addPass(new OutputPass())};
 if(!small&&!calm)try{kurFx()}catch(e){EC=null}
 function ciz(dt){if(EC)EC.render(dt);else R.render(S,C);if(dt>0&&dt<.05){sr+=dt;if(++sn===30){const o=sr/30;sr=sn=0;if(o>.024&&kd<3){kd++;if(kd===1&&EC&&EC.ao)EC.ao.enabled=false;else if(kd<3){kd=2;R.setPixelRatio(Math.min(1.25,devicePixelRatio||1));boy()}else if(EC){EC.dispose();EC=null}}}}}
 hazir=true;ro.observe(cv);boy();if(!box.dataset.tek)requestAnimationFrame(kare);
 box.__cevir=d=>{hy-=d*.006};box.__giris=()=>{gir=calm?9:0;elde=false;hed=BG;t=calm?BG:EV[0][1];isaret();yazi()};box.__hazir=async()=>{try{await R.compileAsync(S,C)}catch(e){}};box.__set=(x,yw)=>{if(yw!=null)yaw=hy=yw;hed=x;zz=tz;kyw=9;t=x;isaret();if(box.dataset.tek){gor=true;kare(performance.now())}};
}
