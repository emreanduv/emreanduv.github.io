/* ==========================================================================
   Tulpar — Görsel yenileme (Mr. Anduv! Görsel Kayıt Defteri çizgisi)
   Piksel kare çizimler yerine konturlu, gölgeli, ışıklı çizgi film çizimleri.
   Bu dosya index.html içindeki oyun kapsamına (IIFE) "@@GORSEL@@" yerine gömülür;
   oyunun mantığına dokunmaz, yalnız çizim işlevlerini değiştirir.
   ========================================================================== */
let g=ctx;const BS=SC;const OL='#1e130b';
const SHC={};
function shade(h,a){const k=h+a;if(SHC[k])return SHC[k];let n=parseInt(h.slice(1),16),r=n>>16,gg=n>>8&255,b=n&255;const f=a<0?0:255,p=Math.abs(a);r=Math.round((f-r)*p+r);gg=Math.round((f-gg)*p+gg);b=Math.round((f-b)*p+b);return SHC[k]='#'+((1<<24)|(r<<16)|(gg<<8)|b).toString(16).slice(1);}
function circ(x,y,r){g.beginPath();g.arc(x,y,Math.max(0.01,r),0,6.2832);}
function ell(x,y,rx,ry,rot=0){g.beginPath();g.ellipse(x,y,Math.max(0.01,rx),Math.max(0.01,ry),rot,0,6.2832);}
function rrect(x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function cap(x1,y1,x2,y2,r){const a=Math.atan2(y2-y1,x2-x1);g.beginPath();g.arc(x1,y1,r,a+Math.PI/2,a-Math.PI/2);g.arc(x2,y2,r,a-Math.PI/2,a+Math.PI/2);g.closePath();}
function poly(p){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();}
function fs(fill,ol=OL,lw=0.45){g.fillStyle=fill;g.fill();if(ol){g.lineWidth=lw;g.strokeStyle=ol;g.lineJoin='round';g.stroke();}}
function lg(x0,y0,x1,y1,st){const gr=g.createLinearGradient(x0,y0,x1,y1);st.forEach((c,i)=>gr.addColorStop(i/(st.length-1),c));return gr;}
function rg(x,y,r0,r1,st,x1=x,y1=y){const gr=g.createRadialGradient(x,y,r0,x1,y1,r1);st.forEach((c,i)=>gr.addColorStop(i/(st.length-1),c));return gr;}
function ln(x1,y1,x2,y2,c,w){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke();}
function srand(s){s=Math.abs(s|0)%2147483646+1;return()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};}
function mk(w,h,fn){const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*BS));c.height=Math.max(1,Math.ceil(h*BS));const old=g;g=c.getContext('2d');g.scale(BS,BS);try{fn();}finally{g=old;}return c;}
const GLS={};
function glowSpr(rgb){if(GLS[rgb])return GLS[rgb];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,`rgba(${rgb},1)`);gr.addColorStop(0.3,`rgba(${rgb},0.5)`);gr.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=gr;x.fillRect(0,0,64,64);return GLS[rgb]=c;}
function glow(x,y,r,rgb,a=1){if(a<=0||r<=0)return;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,a);g.imageSmoothingEnabled=true;g.drawImage(glowSpr(rgb),x-r,y-r,r*2,r*2);g.restore();}
function feetShadow(x,y,w,a=0.32){ell(x,y+0.4,w,1.3);g.fillStyle=`rgba(25,12,4,${a})`;g.fill();}
const FB='"Bungee","Rubik",sans-serif',FR='"Rubik",sans-serif';

/* ---------- Alp (oyuncu) ---------- */
const ALP_PAL=[
 {kaftan:'#b83228',kaftanD:'#7a1c18',bork:'#c8382c',band:'#f0c048',fur:'#f6eedc',pants:'#3c2a5a',boot:'#7a4424',skin:'#f2c08e',hair:'#4a2a14',belt:'#f0c048'},
 {kaftan:'#ece2c8',kaftanD:'#b0a488',bork:'#c43a2c',band:'#f0c048',fur:'#ffffff',pants:'#7a1f1a',boot:'#5a3018',skin:'#f2c08e',hair:'#4a2a14',belt:'#c43a2c'},
 {kaftan:'#ffe27a',kaftanD:'#c8962c',bork:'#f39a2c',band:'#ffffff',fur:'#fff6d0',pants:'#c46a1a',boot:'#8a4a14',skin:'#ffd8a8',hair:'#6a3a14',belt:'#ffffff'}];
function alpLeg(p,hx,hip,ang,len,front){g.save();g.translate(hx,hip);g.rotate(ang);const c=front?p.pants:shade(p.pants,-0.25);cap(0,0,0,len-1.5,1.8);fs(lg(-2,0,2,0,[shade(c,0.15),c,shade(c,-0.2)]));const b=front?p.boot:shade(p.boot,-0.2);g.beginPath();g.moveTo(-1.9,len-2.8);g.lineTo(1.7,len-2.8);g.quadraticCurveTo(4,len-1.9,4.1,len);g.lineTo(-2,len);g.closePath();fs(lg(0,len-2.8,0,len,[shade(b,0.18),b]));g.restore();}
function alpHead(p,hc){const s=p.skin;
 rrect(-0.6,hc+3.4,2.6,2.3,0.6);fs(shade(s,-0.18),null);
 circ(0.6,hc,5.1);fs(rg(-0.8,hc-2.2,0.3,6.2,[shade(s,0.2),s,shade(s,-0.22)],0.6,hc));
 g.beginPath();g.moveTo(-4.6,hc-0.6);g.quadraticCurveTo(-5.2,hc+3.4,-3,hc+4.6);g.lineTo(-2.4,hc+1.2);g.closePath();fs(p.hair,null);
 ell(-2.6,hc+0.8,1.05,1.4);fs(shade(s,-0.1),OL,0.35);
 ell(3.05,hc+0.2,1.3,1.62);fs('#fffaf2',OL,0.3);ell(3.5,hc+0.4,0.74,1.02);fs('#2a1608',null);circ(3.78,hc-0.12,0.32);fs('#fff',null);
 ln(1.7,hc-1.8,4.4,hc-1.6,p.hair,0.6);
 g.beginPath();g.moveTo(5.2,hc+0.5);g.quadraticCurveTo(6.5,hc+1.8,5.1,hc+2.2);g.strokeStyle=shade(s,-0.38);g.lineWidth=0.42;g.stroke();
 g.beginPath();g.moveTo(3,hc+3.1);g.quadraticCurveTo(3.9,hc+3.8,4.8,hc+2.9);g.strokeStyle='#6a2a1a';g.lineWidth=0.42;g.stroke();
 ell(1.9,hc+2.2,1.05,0.6);g.fillStyle='rgba(230,100,90,0.35)';g.fill();
 // börk: kırmızı keçe, altın bant, kürk kenar
 g.beginPath();g.moveTo(-4.7,hc-2);g.quadraticCurveTo(-5.4,hc-9.2,0.6,hc-9.6);g.quadraticCurveTo(5.8,hc-9.2,5.2,hc-2.2);g.closePath();fs(lg(-4,hc-9,4,hc-2,[shade(p.bork,0.18),p.bork,shade(p.bork,-0.25)]));
 ln(0.6,hc-9.4,0.6,hc-3.4,p.band,0.6);circ(0.6,hc-9.9,0.9);fs(p.band,OL,0.3);
 rrect(-5.4,hc-3.6,11.2,2.4,1.1);fs(lg(0,hc-3.6,0,hc-1.2,[p.fur,shade(p.fur,-0.18)]),OL,0.35);
 for(let k=-4.6;k<5.4;k+=1.3){circ(k,hc-2.4+((k*7|0)%2)*0.25,0.35);g.fillStyle='rgba(150,130,100,0.45)';g.fill();}}
/* ---------- Karagöz ve Hacivat (oynanan iki kahraman; renkler Tamga Yolu ile aynı) ---------- */
const KAR_PAL={
 karagoz:[{kaftan:'#a8322a',kaftanD:'#6e1c16',bork:'#7c2030',band:'#e0a83a',fur:'#f6eedc',pants:'#2c3a66',boot:'#d89a2a',skin:'#f2c08e',hair:'#1a120a',belt:'#e0a83a'},
  {kaftan:'#ece2c8',kaftanD:'#b0a488',bork:'#c94a35',band:'#e0a83a',fur:'#ffffff',pants:'#a8322a',boot:'#d89a2a',skin:'#f2c08e',hair:'#1a120a',belt:'#c94a35'},
  {kaftan:'#ffe27a',kaftanD:'#c8962c',bork:'#f39a2c',band:'#ffffff',fur:'#fff6d0',pants:'#c46a1a',boot:'#8a4a14',skin:'#ffd8a8',hair:'#2a1a12',belt:'#ffffff'}],
 hacivat:[{kaftan:'#3f6b2a',kaftanD:'#26431a',bork:'#f2ead6',band:'#5a8f3a',fur:'#f6eedc',pants:'#d8c49a',boot:'#a8322a',skin:'#f2c08e',hair:'#1a120a',belt:'#e0a83a'},
  {kaftan:'#ece2c8',kaftanD:'#b0a488',bork:'#ffffff',band:'#3f6b2a',fur:'#ffffff',pants:'#5a8f3a',boot:'#a8322a',skin:'#f2c08e',hair:'#1a120a',belt:'#5a8f3a'},
  {kaftan:'#ffe27a',kaftanD:'#c8962c',bork:'#fff6d0',band:'#f39a2c',fur:'#fff6d0',pants:'#c46a1a',boot:'#8a4a14',skin:'#ffd8a8',hair:'#2a1a12',belt:'#ffffff'}]};
function karKim(o){return (o&&o.kar)||((typeof KAR!=='undefined'&&KAR)||'karagoz');}
function karHead(p,hc){const s=p.skin,B=p.hair;
 rrect(-0.6,hc+3.4,2.6,2.3,0.6);fs(shade(s,-0.18),null);
 circ(0.6,hc,5.2);fs(rg(-0.8,hc-2.2,0.3,6.2,[shade(s,0.2),s,shade(s,-0.22)],0.6,hc));
 ell(-2.6,hc+0.6,1.05,1.4);fs(shade(s,-0.1),OL,0.35);
 // yuvarlak, dolgun kara sakal
 g.beginPath();g.moveTo(-1.8,hc+1.2);g.quadraticCurveTo(-2.8,hc+6.8,1.8,hc+7.6);g.quadraticCurveTo(6.9,hc+7.4,6.6,hc+2.4);g.quadraticCurveTo(5.2,hc+3.7,4.2,hc+3.3);g.quadraticCurveTo(2.6,hc+4.5,1.1,hc+3.2);g.quadraticCurveTo(-0.2,hc+2.3,-1.8,hc+1.2);g.closePath();fs(lg(0,hc+1,0,hc+7.6,[shade(B,0.14),B]));
 for(const [a,b] of [[0.2,hc+5.3],[2.6,hc+6.4],[4.9,hc+5.3]]){g.beginPath();g.arc(a,b,0.85,3.6,5.8);g.strokeStyle='rgba(255,255,255,0.2)';g.lineWidth=0.35;g.stroke();}
 g.beginPath();g.moveTo(2.3,hc+2.9);g.quadraticCurveTo(4.7,hc+1.5,6.8,hc+2.6);g.quadraticCurveTo(4.6,hc+3.5,2.3,hc+2.9);g.closePath();fs(B,null);
 // iri kara göz
 ell(3.1,hc-0.3,1.8,2.05);fs('#fffaf2',OL,0.32);circ(3.65,hc-0.1,1.2);fs('#120a04',null);circ(4,hc-0.65,0.42);fs('#fff',null);
 g.beginPath();g.moveTo(1.3,hc-2.6);g.quadraticCurveTo(3.2,hc-3.9,5.1,hc-2.5);g.strokeStyle=B;g.lineWidth=0.95;g.lineCap='round';g.stroke();
 circ(5.95,hc+0.9,1.25);fs(rg(5.6,hc+0.5,0.1,1.35,[shade(s,0.12),shade(s,-0.16)]),OL,0.3);
 ell(1.3,hc+1.7,0.9,0.5);g.fillStyle='rgba(230,100,90,0.35)';g.fill();
 // işlik: yuvarlak tepeli kırmızı başlık, altın bant, arkaya yatık
 g.save();g.translate(0.4,hc-2.4);g.rotate(-0.14);
 g.beginPath();g.moveTo(-5.2,0.3);g.quadraticCurveTo(-6.6,-8,0,-9);g.quadraticCurveTo(6.4,-8.2,5.4,0);g.closePath();fs(lg(-5,-8,5,0,[shade(p.bork,0.22),p.bork,shade(p.bork,-0.3)]));
 for(const k of [-2.6,0,2.6]){g.beginPath();g.moveTo(k*0.9,-0.6);g.quadraticCurveTo(k*1.15,-5,k*0.45,-8.4);g.strokeStyle='rgba(0,0,0,0.2)';g.lineWidth=0.4;g.stroke();}
 rrect(-5.7,-1.5,11.6,2.3,1);fs(lg(0,-1.5,0,0.8,[shade(p.band,0.18),shade(p.band,-0.22)]),OL,0.35);
 circ(0.2,-9,0.95);fs(p.band,OL,0.3);
 g.restore();}
function hacHead(p,hc){const s=p.skin,B=p.hair;
 rrect(-0.6,hc+3.4,2.6,2.3,0.6);fs(shade(s,-0.18),null);
 ell(0.7,hc+0.2,5,5.3);fs(rg(-0.8,hc-2.2,0.3,6.2,[shade(s,0.2),s,shade(s,-0.22)],0.6,hc));
 ell(-2.5,hc+0.6,1,1.35);fs(shade(s,-0.1),OL,0.35);
 // sivri sakal
 g.beginPath();g.moveTo(-0.2,hc+2.8);g.quadraticCurveTo(0.6,hc+6.2,3.6,hc+10.2);g.quadraticCurveTo(5,hc+6,5.8,hc+3.1);g.quadraticCurveTo(4,hc+4.1,2.3,hc+3.7);g.quadraticCurveTo(1,hc+3.5,-0.2,hc+2.8);g.closePath();fs(lg(0,hc+3,2,hc+10,[shade(B,0.14),B]));
 ln(2.4,hc+5,3.4,hc+8.6,'rgba(255,255,255,0.18)',0.3);
 // ince, uçları kıvrık bıyık
 g.beginPath();g.moveTo(2.6,hc+2.7);g.quadraticCurveTo(5,hc+2.4,6.4,hc+1.1);g.quadraticCurveTo(7,hc+0.4,6.5,hc+0.2);g.strokeStyle=B;g.lineWidth=0.62;g.lineCap='round';g.stroke();
 // badem göz, yarı kapalı kapak (kendinden emin)
 ell(3.15,hc-0.1,1.3,1.15);fs('#fffaf2',OL,0.3);ell(3.55,hc,0.68,0.88);fs('#2a1608',null);circ(3.8,hc-0.35,0.28);fs('#fff',null);
 g.beginPath();g.ellipse(3.15,hc-0.1,1.35,1.2,0,3.3,6.1);g.lineTo(3.15,hc-0.6);g.closePath();g.fillStyle=shade(s,-0.12);g.fill();
 g.beginPath();g.moveTo(1.7,hc-2.4);g.quadraticCurveTo(3.4,hc-3.6,5,hc-2.9);g.strokeStyle=B;g.lineWidth=0.5;g.stroke();
 // uzun sivri burun
 g.beginPath();g.moveTo(5,hc-0.9);g.quadraticCurveTo(7.6,hc+1.4,7.2,hc+1.9);g.quadraticCurveTo(6.2,hc+2.2,5.3,hc+1.8);g.closePath();fs(lg(5,hc,7,hc+2,[s,shade(s,-0.14)]),OL,0.3);
 ell(1.4,hc+1.8,0.85,0.45);g.fillStyle='rgba(230,100,90,0.3)';g.fill();
 // uzun kavuk: krem keçe, yeşil sarık
 g.save();g.translate(0.5,hc-3);g.rotate(-0.08);
 rrect(-3.3,-10.9,7,10.4,2.6);fs(lg(-3.5,0,3.9,0,[shade(p.bork,0.1),p.bork,shade(p.bork,-0.24)]));
 ln(0.2,-10.5,0.2,-2.6,'rgba(0,0,0,0.1)',0.5);
 ell(0.2,-1,4.9,2.8);fs(lg(0,-3.8,0,1.8,[shade(p.band,0.22),p.band,shade(p.band,-0.3)]));
 for(let k=0;k<4;k++){g.beginPath();g.ellipse(0.2,-1.6+k*0.55,4.6-k*0.3,1.5,0,0.3+k*0.6,1.9+k*0.6);g.strokeStyle='rgba(255,255,255,0.28)';g.lineWidth=0.35;g.stroke();}
 g.restore();}
function drawAlp(x,y,face,o){ // x,y: ayak ortası (dünya), o:{pal,big,anim,vx,air,throwT,dying,sit}
 const kk=karKim(o),HC=kk==='hacivat',p=KAR_PAL[kk][o.pal||0],t=o.anim||0,mv=Math.abs(o.vx||0)>0.2,air=o.air;
 g.save();g.translate(x,y);g.scale(face,1);if(!o.big)g.scale(0.74,0.68);
 const bob=(!air&&mv)?-Math.abs(Math.sin(t))*0.9:0,hip=-9+bob,tH=7.4,sh=hip-tH,hc=sh-4.6;
 let fa,ba;if(o.sit){fa=-1.3;ba=-1.1;}else if(air){fa=-0.85;ba=0.5;}else if(mv){fa=-Math.sin(t)*0.75;ba=Math.sin(t)*0.75;}else{fa=-0.05;ba=0.1;}
 alpLeg(p,-1.1,hip,ba,9,false);
 const sw=(!air&&mv)?Math.sin(t)*0.65:0.25;g.save();g.translate(-1.6,sh+1.3);g.rotate(0.25+sw);cap(0,0,0,5,1.35);fs(p.kaftanD);circ(0,5.6,1.15);fs(shade(p.skin,-0.12));g.restore();
 // kaftan (etekli)
 g.beginPath();g.moveTo(-3.9,sh+1.6);g.quadraticCurveTo(-4.2,sh-0.3,-1.6,sh);g.lineTo(2.4,sh);g.quadraticCurveTo(4.2,sh-0.2,4,sh+1.6);g.lineTo(HC?5.4:4.8,hip+(HC?5.2:3));g.lineTo(HC?-5.2:-4.6,hip+(HC?5.2:3));g.closePath();fs(lg(-4,sh,3,hip+3,[shade(p.kaftan,0.2),p.kaftan,shade(p.kaftan,-0.24)]));
 ln(1.4,sh+0.4,1.8,hip+2.8,p.band,0.5);for(let k=0;k<3;k++){ln(-0.2,sh+1.6+k*1.6,2.6,sh+1.6+k*1.6,p.band,0.35);}
 rrect(-4.1,hip-1.8,8.4,1.9,0.6);fs(p.belt,OL,0.3);rrect(1,hip-2,1.8,2.3,0.4);fs('#fff3c0',OL,0.25);
 alpLeg(p,0.9,hip,fa,9,true);
 if(HC){g.beginPath();g.moveTo(-5.2,hip+5.2);g.lineTo(5.4,hip+5.2);g.lineTo(4.8,hip+2.6);g.lineTo(-4.6,hip+2.6);g.closePath();fs(lg(0,hip+2.6,0,hip+5.2,[p.kaftan,shade(p.kaftan,-0.3)]),OL,0.4);}
 (HC?hacHead:karHead)(p,hc);
 // ön kol (yumruk / atış)
 g.save();g.translate(1.4,sh+1.5);const ta=o.throwT>0?-1.25+(1-o.throwT/10)*1.2:(air?-1.6:(mv?-Math.sin(t)*0.55+0.1:0.35));g.rotate(ta);cap(0,0,0,5,1.45);fs(lg(-1.4,0,1.4,0,[shade(p.kaftan,0.12),shade(p.kaftan,-0.18)]));circ(0,5.7,1.3);fs(p.skin);g.restore();
 g.restore();}

/* ---------- Tulpar (kanatlı at) ---------- */
function tulLeg(lx,ph,far,t,run,air){g.save();g.translate(lx,15.5);const a=air?(far?0.75:-0.65):run?Math.sin(t+ph)*0.65:0.04;g.rotate(a);const c=far?['#b8c0d0','#8a90a4']:['#ffffff','#cdd3de'];cap(0,0,0,6,1.75);fs(lg(-1.7,0,1.7,0,c),OL,0.35);g.translate(0,6);g.rotate(run&&!air?Math.max(0,Math.sin(t+ph+1))*0.8:0.4);cap(0,0,0,4.4,1.25);fs(lg(-1.2,0,1.2,0,c),OL,0.3);rrect(-1.8,4,3.7,1.8,0.5);fs('#e0b048',OL,0.3);g.restore();}
function wing(front,flap){g.save();g.translate(15,6);g.rotate(-0.35-flap*0.9);const c=front?['#e6f6ff','#a6dcf4','#5a9ac8']:['#b8dcf4','#7ab0d8','#4a7aa8'];
 g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-4,-10,-14,-15);g.quadraticCurveTo(-11,-11,-15,-9.5);g.quadraticCurveTo(-11,-7.5,-14,-5);g.quadraticCurveTo(-9,-4,-11,-1.5);g.quadraticCurveTo(-5,-1,0,3);g.closePath();fs(lg(0,0,-14,-14,c),OL,0.4);
 g.strokeStyle='rgba(255,255,255,0.65)';g.lineWidth=0.35;for(const [a,b] of [[-13,-13.5],[-13,-8.8],[-12,-4.8]]){g.beginPath();g.moveTo(-1,0);g.quadraticCurveTo(a*0.4,b*0.5,a,b);g.stroke();}
 g.restore();}
function drawTulparHorse(x,y,face,t,st,flashA){ // x,y: sol üst (34x26 tasarım ölçüsü 0.62)
 const run=st==='run',air=st==='air'||st==='glide',glide=st==='glide';const flap=glide?Math.sin(t*0.6)*0.5+0.4:(air?0.65:0.05);
 g.save();g.translate(x+(face<0?21:0),y);g.scale(face*0.62,0.62);if(flashA)g.globalAlpha=flashA;
 wing(false,flap+0.12);
 g.beginPath();g.moveTo(4,8);g.quadraticCurveTo(-5,9+Math.sin(t*2)*2,-4,20);g.quadraticCurveTo(-1,15,5,11);g.closePath();fs(lg(-4,8,4,20,['#ffe080','#d0902a']));
 const L=[[9,0,true],[25,1.6,true],[12,3.1,false],[28,4.7,false]];for(const [lx,ph,far] of L)if(far)tulLeg(lx,ph,far,t,run,air);
 ell(17,12,13.5,6.6);fs(rg(13,8,1,16,['#ffffff','#f0f2f8','#b4bccc'],17,12),OL,0.5);
 for(const [lx,ph,far] of L)if(!far)tulLeg(lx,ph,far,t,run,air);
 g.beginPath();g.moveTo(24,8.5);g.quadraticCurveTo(26,2,30,-1.5);g.lineTo(34,0.5);g.quadraticCurveTo(31,6,30,12);g.closePath();fs(lg(24,0,34,12,['#ffffff','#ccd2dc']),OL,0.45);
 g.save();g.translate(32,-1);g.rotate(0.55);rrect(-2.5,-2.6,10,5.4,2.6);fs(lg(0,-2.6,0,2.8,['#ffffff','#d4d9e2']),OL,0.45);circ(6.6,1.2,0.5);g.fillStyle='#c48080';g.fill();g.restore();
 poly([29.5,-2,30.6,-5.8,31.8,-1.6]);fs('#f4f6fa',OL,0.35);circ(32.8,0.2,0.85);g.fillStyle='#1a1410';g.fill();circ(33.05,-0.1,0.3);g.fillStyle='#fff';g.fill();
 g.beginPath();g.moveTo(24.5,8);g.quadraticCurveTo(23.5+Math.sin(t*1.4)*1.3,2,29,-2.6);g.quadraticCurveTo(27.6,3,26+Math.sin(t*1.7)*1.6,8.8);g.closePath();fs(lg(24,0,29,8,['#ffe48a','#d8962a']),OL,0.3);
 rrect(10.5,4,12,7,1.8);fs(lg(0,4,0,11,['#d04a3a','#8a1a10']),OL,0.35);for(let k=0;k<3;k++){poly([12.5+k*3.6,7.5,14.3+k*3.6,5.8,16.1+k*3.6,7.5,14.3+k*3.6,9.2]);g.fillStyle='#f3d58a';g.fill();}
 wing(true,flap);
 g.restore();
 if(glide)glow(x+10,y+4,10,'166,220,244',0.35);}

/* ---------- düşmanlar ---------- */
function flipWrap(e,sx,y,fn){if(e.flip){g.save();g.translate(0,y*2+e.h);g.scale(1,-1);fn();g.restore();}else fn();}
function drawAlbasti(e,sx,y){const f=e.vx>0?1:-1,t=(e.anim||0)*0.18;const cx=sx+7,by=y+e.h;
 if(e.squash){ell(cx,by-1.6,7.5,2.2);fs(lg(0,by-4,0,by,['#6a8a54','#33422c']));circ(cx-2.5,by-2,0.7);g.fillStyle='#ff3a22';g.fill();circ(cx+2.5,by-2,0.7);g.fill();return;}
 feetShadow(cx,by,6);
 flipWrap(e,sx,y,()=>{g.save();g.translate(cx,by);g.scale(f,1);const st=Math.sin(t*3)*1.2;
  for(const s of [-1,1]){rrect(s*3-1.6+(s>0?st:-st)*0.5,-3,3.2,3,1.2);fs('#5a3a22');}
  g.beginPath();g.moveTo(-7,-1.5);g.quadraticCurveTo(-8.5,-11,-1,-13.5);g.quadraticCurveTo(7,-14,7.4,-6);g.quadraticCurveTo(7.6,-1.5,5,-1);g.quadraticCurveTo(0,0.5,-7,-1.5);g.closePath();fs(lg(-6,-14,6,0,['#8aac6a','#4a5e3e','#2c3a26']));
  for(let k=0;k<6;k++){g.beginPath();g.moveTo(-6+k*2.2,-10+Math.abs(k-2.5)*0.6);g.quadraticCurveTo(-6.5+k*2.2+Math.sin(t+k)*0.6,-5,-6.8+k*2.2,-1.6);g.strokeStyle='rgba(30,45,25,0.5)';g.lineWidth=0.4;g.stroke();}
  ell(1.6,-7.2,4.3,3.9);fs(rg(0.6,-8.4,0.4,5,['#fff6dc','#e6dcb4','#b8ac84'],1.6,-7.2));
  for(const ex of [0,3.4]){ell(ex,-7.8,1.1,0.95);fs('#1a0606',null);circ(ex+0.2,-7.8,0.6);g.fillStyle='#ff3a22';g.fill();}glow(1.7,-7.8,4,'255,60,30',0.35);
  g.beginPath();g.moveTo(-0.4,-5.4);g.quadraticCurveTo(1.6,-4,3.8,-5.4);g.strokeStyle='#3a1a10';g.lineWidth=0.45;g.stroke();poly([0.6,-5,1.1,-3.9,1.5,-4.9]);g.fillStyle='#fff';g.fill();
  ln(-0.6,-9.6,1,-9.2,'#2c3a26',0.55);ln(2.6,-9.2,4.2,-9.6,'#2c3a26',0.55);
  g.restore();});}
function drawKirpi(e,sx,y){const f=e.vx>0?1:-1,t=(e.anim||0)*0.2,cx=sx+7,by=y+e.h;
 if(e.squash){ell(cx,by-1.4,7,2);fs('#5a3a60');return;}feetShadow(cx,by,6);
 flipWrap(e,sx,y,()=>{g.save();g.translate(cx,by);g.scale(f,1);
  for(const s of [-1,1]){rrect(s*3-1.2+Math.sin(t*3+s)*0.8,-1.8,2.6,1.8,0.8);fs('#f08a3a');}
  for(let k=0;k<9;k++){const a=Math.PI*(1.05+k*0.11);poly([Math.cos(a)*4.5-0.6,-4.2+Math.sin(a)*4.5,Math.cos(a)*8.2,-4+Math.sin(a)*8.2,Math.cos(a)*4.5+0.9,-4.2+Math.sin(a)*4.5]);fs(lg(0,-12,0,-4,['#ffffff','#a8aebc']),OL,0.3);}
  ell(0,-4,6.6,4.2);fs(rg(-2,-6,0.5,7,['#9a6aa8','#6a3c70','#40224a'],0,-4));
  ell(4.6,-3,2.6,2.1);fs(rg(4,-3.6,0.2,3,['#ffe0c0','#d8a880']));circ(6.8,-3.2,0.65);g.fillStyle='#2a1018';g.fill();circ(4.6,-3.8,0.8);g.fillStyle='#fff';g.fill();circ(4.85,-3.75,0.45);g.fillStyle='#1a0a10';g.fill();
  g.restore();});}
function drawKarga(e,sx,y){const t=(e.anim||0)*0.25,fl=Math.sin(t*2.2);flipWrap(e,sx,y,()=>{g.save();g.translate(sx+8,y+4);g.scale(-1,1);
  g.save();g.rotate(-0.2-fl*0.6);g.beginPath();g.moveTo(-1,-1);g.quadraticCurveTo(-5,-7,-10,-6);g.quadraticCurveTo(-7,-3,-8,-1.5);g.quadraticCurveTo(-4,-0.5,-1,1);g.closePath();fs(lg(0,0,-10,-6,['#5a4e7a','#2a2440']),OL,0.35);g.restore();
  ell(0,0.5,6,3.2);fs(rg(-1,-1,0.5,6,['#5a5078','#352e50','#1e1830']));poly([-5.5,0,-9,-1.4,-8.6,1.4]);fs('#2a2440',OL,0.3);
  circ(4.6,-0.8,2.6);fs(rg(4,-1.6,0.3,3,['#5a5078','#2a2440']));poly([6.8,-1.2,10,-0.4,6.8,0.6]);fs('#f0b848',OL,0.3);circ(5.2,-1.3,0.7);g.fillStyle='#ff4030';g.fill();glow(5.2,-1.3,2.5,'255,60,40',0.4);
  g.save();g.rotate(0.3+fl*0.7);g.beginPath();g.moveTo(1,-0.5);g.quadraticCurveTo(-3,-8,-9,-7.5);g.quadraticCurveTo(-6,-4,-7,-2);g.quadraticCurveTo(-3,-1,1,1);g.closePath();fs(lg(0,0,-9,-7,['#6a5e90','#3a3258']),OL,0.35);g.restore();
  g.restore();});}
function drawTosbaga(e,sx,y,shellOnly){const f=e.vx>0?1:-1,t=(e.anim||0)*0.2,cx=sx+7,by=y+e.h;feetShadow(cx,by,6.5);
 flipWrap(e,sx,y,()=>{g.save();g.translate(cx,by);g.scale(f,1);const sh=shellOnly&&e.st==='shell'&&e.timer<90&&(frame>>2)%2?0.8:0;g.translate(sh,0);
  if(!shellOnly){for(const s of [-1,1]){rrect(s*3.4-1.4+Math.sin(t*3+s)*0.9,-2.6,2.8,2.6,1);fs('#d8c08a');}
   g.beginPath();g.moveTo(3,-5);g.quadraticCurveTo(5,-10,6.6,-12);g.lineTo(7.6,-11);g.quadraticCurveTo(7,-8,5.6,-4.6);g.closePath();fs('#e6d4a0');ell(7.4,-12.4,2.4,2);fs(rg(7,-13,0.3,2.6,['#f8ecc8','#d8c08a']));circ(8.3,-12.8,0.6);g.fillStyle='#1a1410';g.fill();}
  g.beginPath();g.moveTo(-6.8,-2);g.quadraticCurveTo(-7,-10.5,0,-10.8);g.quadraticCurveTo(7,-10.5,6.8,-2);g.closePath();fs(rg(-2,-8,0.5,9,['#5ab07e','#3f8f6a','#245a40'],0,-5));
  g.fillStyle='rgba(240,192,72,0.85)';for(const [hx,hy] of [[-3.4,-6.4],[0,-8],[3.4,-6.4],[0,-4.4]]){poly([hx,hy-1.8,hx+1.7,hy-0.6,hx+1.2,hy+1.4,hx-1.2,hy+1.4,hx-1.7,hy-0.6]);g.fill();}
  rrect(-7.2,-2.6,14.4,2.4,1.2);fs(lg(0,-2.6,0,-0.2,['#f4e6bc','#b8a478']),OL,0.35);
  g.restore();});}
function drawBalik(e,sx,y){const f=e.vx>0?-1:1,t=frame*0.2;flipWrap(e,sx,y,()=>{g.save();g.translate(sx+7,y+5);g.scale(-f,1);
  poly([-6,0,-9.5,-3.4+Math.sin(t)*0.8,-9.5,3.4+Math.sin(t)*0.8]);fs(lg(-9,0,-6,0,['#e88a8a','#c0485a']),OL,0.35);
  ell(0,0,6.6,3.6);fs(rg(-1,-1.5,0.5,7,['#ffd8d0','#f0989a','#b04050']));poly([-1,-3.4,2,-6,3,-3.2]);fs('#d0687a',OL,0.3);
  for(let k=0;k<3;k++){g.beginPath();g.arc(-2+k*2,0.6,1.6,-0.9,0.9);g.strokeStyle='rgba(150,40,60,0.4)';g.lineWidth=0.3;g.stroke();}
  circ(3.6,-0.6,1);fs('#fff',OL,0.25);circ(3.9,-0.6,0.5);g.fillStyle='#1a0a10';g.fill();
  g.restore();});}
function drawCorba(sx,y){const bx=sx+6,by=y+10;feetShadow(bx,by+1.2,6);
 g.beginPath();g.moveTo(-5.4+bx,by-6.5);g.quadraticCurveTo(bx-5.6,by+1.2,bx,by+1.2);g.quadraticCurveTo(bx+5.6,by+1.2,bx+5.4,by-6.5);g.closePath();fs(lg(bx-5,0,bx+5,0,['#c07a40','#9a6234','#6a3a18']));
 for(let k=0;k<5;k++){poly([bx-4.5+k*2.2,by-3.4,bx-3.4+k*2.2,by-4.5,bx-2.3+k*2.2,by-3.4,bx-3.4+k*2.2,by-2.3]);g.fillStyle='#e0b048';g.fill();}
 ell(bx,by-6.5,5.4,1.6);fs(lg(0,by-8,0,by-5,['#f0a050','#c8642a']),OL,0.35);circ(bx-1.6,by-6.8,0.5);g.fillStyle='#4a8a3a';g.fill();circ(bx+1.6,by-6.4,0.45);g.fill();
 for(let i=0;i<3;i++){const ph=((frame*0.4+i*10)%30)/30;g.strokeStyle=`rgba(255,255,255,${0.5*(1-ph)})`;g.lineWidth=0.5;g.beginPath();g.moveTo(bx-2+i*2,by-8-ph*6);g.quadraticCurveTo(bx-3+i*2,by-9.5-ph*6,bx-1.5+i*2,by-11-ph*6);g.stroke();}}
function drawAlev(sx,y){const cx=sx+6,by=y+12,fl=Math.sin(frame*0.3)*0.8;glow(cx,by-5,12,'255,140,40',0.55);
 g.beginPath();g.moveTo(cx,by-13-fl);g.quadraticCurveTo(cx+6,by-7,cx+4,by-2);g.quadraticCurveTo(cx+2,by,cx,by);g.quadraticCurveTo(cx-2,by,cx-4,by-2);g.quadraticCurveTo(cx-6,by-7,cx,by-13-fl);g.closePath();fs(lg(0,by-13,0,by,['#ffe066','#ff9a2c','#e0402a']),'#5a1a10',0.4);
 g.beginPath();g.moveTo(cx,by-8-fl*0.6);g.quadraticCurveTo(cx+3,by-4,cx,by-1.5);g.quadraticCurveTo(cx-3,by-4,cx,by-8-fl*0.6);g.closePath();g.fillStyle='#fff8e0';g.fill();
 circ(cx-1.4,by-4.6,0.6);g.fillStyle='#5a1a10';g.fill();circ(cx+1.4,by-4.6,0.6);g.fill();}
function drawKut(sx,y){const cx=sx+7,cy=y+7,r=frame*0.04;glow(cx,cy,16,'255,220,100',0.7);g.save();g.translate(cx,cy);g.rotate(r);
 g.beginPath();for(let i=0;i<10;i++){const rr=i%2?3:7,a=i*Math.PI/5-Math.PI/2;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}g.closePath();fs(rg(-1,-2,0.5,8,['#fffbe0','#ffd040','#e09a10']),'#7a4a08',0.45);
 g.restore();circ(cx-1.3,cy-0.6,0.55);g.fillStyle='#4a2a08';g.fill();circ(cx+1.3,cy-0.6,0.55);g.fill();}
function drawTamga(sx,y){const cx=sx+7,cy=y+7+Math.sin(frame*0.08)*1.5,sp=Math.abs(Math.cos(frame*0.05));glow(cx,cy,14,'255,210,90',0.6);
 g.save();g.translate(cx,cy);g.scale(Math.max(0.15,sp),1);circ(0,0,6.6);fs(rg(-2,-2.5,0.5,8,['#fff6c8','#f0c040','#b07a18']),'#5a3418',0.55);circ(0,0,5);g.strokeStyle='rgba(122,58,18,0.6)';g.lineWidth=0.45;g.stroke();
 if(sp>0.4){g.strokeStyle='#7a3a12';g.lineWidth=0.9;g.lineCap='round';g.beginPath();g.moveTo(-2.4,-3.2);g.lineTo(0,-0.5);g.lineTo(2.4,-3.2);g.moveTo(0,-0.5);g.lineTo(0,3.4);g.moveTo(-2.4,3.4);g.lineTo(2.4,3.4);g.stroke();}
 g.restore();if((frame>>3)%8===0)glow(cx-2,cy-3,3,'255,255,255',0.9);}
function drawCoinAt(cx,cy,ph){const sp=Math.abs(Math.cos(ph));g.save();g.translate(cx,cy);g.scale(Math.max(0.18,sp),1);ell(0,0,3.6,4.6);fs(rg(-1.2,-1.6,0.3,5,['#fff6c8','#f0c040','#a8742a']),'#5a3418',0.45);ell(0,0,2.3,3.2);g.strokeStyle='rgba(168,116,42,0.8)';g.lineWidth=0.4;g.stroke();g.restore();glow(cx,cy,6,'255,210,90',0.25);}
function drawOneUp(sx,y){g.save();g.translate(sx+7,y+11.5);g.scale(0.82,0.82);alpHead({skin:'#f2c08e',hair:'#4a2a14',bork:'#3fae4a',band:'#8fe07a',fur:'#e8f8e0'},-0.6);g.restore();glow(sx+7,y+8,9,'140,240,120',0.35);}
function drawLavaRuh(e,sx,y){const cx=sx+5,cy=y+6;glow(cx,cy,12,'255,120,40',0.7);const up=e.vy<=0;
 g.beginPath();g.moveTo(cx,cy+(up?8:-8));g.quadraticCurveTo(cx+6,cy,cx+4,cy-3);g.quadraticCurveTo(cx,cy-6.5*(up?1:-1),cx-4,cy-3);g.quadraticCurveTo(cx-6,cy,cx,cy+(up?8:-8));g.closePath();
 circ(cx,cy,5);fs(rg(cx-1,cy-1.5,0.5,6,['#fff3a0','#ffb347','#e8562c']),'#5a1a10',0.45);circ(cx-1.7,cy-0.4,0.8);g.fillStyle='#2a1010';g.fill();circ(cx+1.7,cy-0.4,0.8);g.fill();
 g.save();g.globalCompositeOperation='lighter';for(let k=0;k<3;k++){circ(cx+Math.sin(frame*0.3+k*2)*2,cy+(up?6+k*2:-6-k*2),1.6-k*0.4);g.fillStyle='rgba(255,170,60,0.6)';g.fill();}g.restore();}
function drawAtesZincir(e){for(let k=0;k<=e.len;k++){const bx=e.cx-cam+Math.cos(e.ang)*k*7,by=e.cy+Math.sin(e.ang)*k*7;glow(bx,by,7,'255,130,40',0.55);circ(bx,by,3.2);fs(rg(bx-0.8,by-0.8,0.3,3.6,['#fff6d0','#ffb347','#e8562c']),'#5a1a10',0.4);}}
function drawKaya(sx,y){ell(sx+4,y+4.3,4.3,3.8);fs(rg(sx+3,y+3,0.4,5,['#c8c2b2','#9a948a','#5c574e']));}
function drawSal(e,sx,y){rrect(sx,y,48,6,1.6);fs(lg(0,y,0,y+6,['#c88c50','#8a5a32','#5c3a1a']),'#3a2008',0.45);for(let k=7;k<46;k+=8)ln(sx+k,y+0.6,sx+k,y+5.4,'rgba(50,25,8,0.45)',0.35);for(const k of [3,45]){circ(sx+k,y+3,1);fs('#f0d070','#7a5010',0.3);}rrect(sx+1,y+0.4,46,1,0.5);g.fillStyle='rgba(255,230,180,0.35)';g.fill();}
function drawBalloonV(e,sx,y){const bob=Math.sin(frame*0.05+e.a)*1.2,cx=sx+24,cy=y-28+bob;
 ell(cx,cy,19,20);fs(rg(cx-7,cy-8,1,22,['#ff8a6a','#d8402a','#8a1a10'],cx,cy),'#4a1a10',0.5);
 g.save();ell(cx,cy,19,20);g.clip();for(let k=-2;k<=2;k++){ell(cx+k*7.6,cy,2.4,20);g.fillStyle=k%2?'rgba(240,192,64,0.9)':'rgba(255,240,200,0.25)';g.fill();}g.restore();
 for(const lx of [10.5,37.5])ln(sx+lx,y-9+bob,sx+lx+(lx<24?4:-4),y-14+bob,'#4a2a14',0.5);
 rrect(sx+6,y,36,6,1.5);fs(lg(0,y,0,y+6,['#c88c50','#8a5a32']),'#3a2008',0.45);for(let k=10;k<40;k+=5)ln(sx+k,y+1,sx+k,y+5,'rgba(50,25,8,0.5)',0.35);}

/* ---------- Yelbegen (yedi başlı dev) ---------- */
function drawYelbegen(e,sx){const y=e.y,x=sx,fl=e.inv>0&&(frame>>2)%2,step=Math.sin((e.anim||0)*0.08)*1.6,f=e.face||-1;
 feetShadow(x+14,y+40,16,0.4);
 g.save();g.translate(x+14,0);g.scale(-f,1);g.translate(-14,0);
 for(const [lx,o] of [[6,step],[17,-step]]){rrect(lx,y+30+o*0.3,7,10-o*0.3,2);fs(lg(lx,0,lx+7,0,['#5a6a4c','#2f3a2a']));rrect(lx-1,y+37.5,9,3,1.2);fs('#3a2a1a');}
 g.beginPath();g.moveTo(2,y+33);g.quadraticCurveTo(-1,y+18,4,y+12);g.lineTo(24,y+12);g.quadraticCurveTo(30,y+18,26,y+33);g.closePath();fs(rg(10,y+16,1,20,['#7a8a62','#4d5a44','#2a3424'],14,y+22));
 rrect(2,y+24,24,3.2,1);fs(lg(0,y+24,0,y+27,['#a03028','#6a1810']),OL,0.35);circ(14,y+25.6,1.4);fs('#e0b048',OL,0.3);
 for(const s of [-1,1]){g.save();g.translate(s<0?3:25,y+14);g.rotate(s*0.35+Math.sin(frame*0.05)*0.1*s);cap(0,0,0,11,2.6);fs(lg(-2.6,0,2.6,0,['#8a9a72','#4d5a44']));circ(0,12,2.6);fs('#8a9a72');g.restore();}
 g.save();g.translate(-2,y+26);g.rotate(-0.25+Math.sin(frame*0.05)*0.15);rrect(-2,-22,5,24,2.2);fs(lg(-2,0,3,0,['#9b6a35','#5c3a1a']));for(let k=0;k<4;k++){circ(0.5,-19+k*4,0.8);fs('#c8c2b2',OL,0.25);}g.restore();
 const heads=[[3,-6],[11,-9],[19,-6],[-3,2],[5,1],[13,1],[21,2]],rank=[3,0,4,5,1,2,6],nAlive=[0,2,5,7][Math.max(0,Math.min(3,e.hp))];
 heads.forEach(([hx,hy],i)=>{const cx=hx+4,cy=y+hy+4;if(rank[i]>=nAlive){ell(cx,cy+5,2.4,1.5);fs('#2a3424');return;}
  ln(cx,cy+3,14,y+13,'#4d5a44',2.6);circ(cx,cy,4.4);fs(rg(cx-1.4,cy-1.6,0.4,5,['#b0c090','#8a9a72','#5a6a4c']),OL,0.45);
  poly([cx-3.6,cy-2.6,cx-4.6,cy-6.4,cx-2.2,cy-3.6]);fs('#f0e4c8',OL,0.3);poly([cx+3.6,cy-2.6,cx+4.6,cy-6.4,cx+2.2,cy-3.6]);fs('#f0e4c8',OL,0.3);
  for(const s of [-1,1]){circ(cx+s*1.6,cy-0.4,1);fs('#ff3020',null);}glow(cx,cy-0.4,4,'255,60,30',0.3);
  g.beginPath();g.moveTo(cx-2,cy+2);g.quadraticCurveTo(cx,cy+3.2,cx+2,cy+2);g.strokeStyle='#1a1010';g.lineWidth=0.5;g.stroke();poly([cx-1.2,cy+2.3,cx-0.8,cy+3.3,cx-0.4,cy+2.4]);g.fillStyle='#fff';g.fill();poly([cx+0.4,cy+2.4,cx+0.8,cy+3.3,cx+1.2,cy+2.3]);g.fill();});
 g.restore();if(fl)glow(x+14,y+20,30,'255,255,255',0.5);}

/* ---------- bayraklar ---------- */
function drawTug(e,sx){const py=e.y,px=sx,gy=10*T;
 rrect(px-5,gy-6,14,6,1.2);fs(lg(0,gy-6,0,gy,['#c8c2b2','#6c675e']),OL,0.4);
 rrect(px,py+6,4,gy-py-10,1);fs(lg(px,0,px+4,0,['#c08a52','#8a5a32','#5a3820']),OL,0.35);
 circ(px+2,py+1,4.4);fs(rg(px+0.6,py-0.6,0.3,5,['#fff6d0','#e0b048','#a8742a']),OL,0.4);glow(px+2,py+1,8,'255,210,90',0.5);
 rrect(px-3,py+5,10,3,1);fs('#e0b048',OL,0.3);
 for(let i=0;i<9;i++){const sw=Math.sin((frame+i*7)*0.09)*2.4,len=17+((i*5)%3)*4,x0=px-6+i*1.9;g.beginPath();g.moveTo(x0,py+8);g.quadraticCurveTo(x0+sw*0.5,py+8+len*0.5,x0+sw,py+8+len);g.strokeStyle=i%2?'#f4ecd8':'#2a1a12';g.lineWidth=1.7;g.lineCap='round';g.stroke();}}
function drawBayrak(e,sx){const top=e.y,on=e.on;rrect(sx+1,top+6,2.2,42,1);fs(lg(sx,0,sx+3,0,['#c08a52','#5a3820']),OL,0.3);circ(sx+2.1,top+3,2.2);fs(on?'#e0b048':'#8a7a60',OL,0.35);if(on)glow(sx+2,top+3,6,'255,210,90',0.5);
 const wv=k=>Math.sin(frame*0.15-k*0.5)*(on?1.2:0.4);g.beginPath();g.moveTo(sx+3.2,top+6);for(let k=0;k<=12;k++)g.lineTo(sx+3.2+k,top+6+wv(k)+k*0.25);for(let k=12;k>=0;k--)g.lineTo(sx+3.2+k,top+14+wv(k)-k*0.25);g.closePath();
 fs(on?lg(sx,0,sx+16,0,['#d04a3a','#9a2018']):'#6a5a4a',OL,0.35);if(on){for(let k=0;k<3;k++){const xx=sx+5.5+k*3.6;poly([xx,top+10+wv(k*3.6),xx+1.4,top+8.6+wv(k*3.6),xx+2.8,top+10+wv(k*3.6),xx+1.4,top+11.4+wv(k*3.6)]);g.fillStyle='#f3d58a';g.fill();}}}

/* ---------- karolar (önbellekli) ---------- */
const TC={};
function tileKey(nm,ch,v){return nm+'|'+ch+'|'+v;}
function tileCanvas(nm,th,ch,v){const k=tileKey(nm,ch,v);if(TC[k])return TC[k];const r=srand((v+7)*97+ch.charCodeAt(0));
 return TC[k]=mk(16,16,()=>{
  if(ch==='#'&&th.brickFloor||ch==='X'){const base=ch==='X'?th.stone:(th.brick?th.brick[0]:th.stone),L=ch==='X'?th.stoneL:(th.brick?th.brick[2]:th.stoneL),D=ch==='X'?th.stoneD:(th.brick?th.brick[1]:th.stoneD);
   rrect(0.3,0.3,15.4,15.4,ch==='X'?2.2:0.8);fs(lg(0,0,16,16,[L,base,D]),shade(D,-0.3),0.6);if(ch==='X'){rrect(2,2,12,12,1.5);g.strokeStyle='rgba(255,255,255,0.18)';g.lineWidth=0.6;g.stroke();circ(5,5.5,1);g.fillStyle=D;g.fill();circ(10.5,10,1.1);g.fill();}else{ln(0,8,16,8,D,0.6);ln(v%2?4:12,0,v%2?4:12,8,D,0.6);ln(v%2?12:4,8,v%2?12:4,16,D,0.6);}return;}
  if(ch==='#'){const top=v>=2;g.fillStyle=lg(0,0,0,16,[th.dirt,shade(th.dirt,-0.15),th.dirtD]);g.fillRect(0,0,16,16);
   for(let i=0;i<6;i++){const x=r()*15,y=(top?6:1)+r()*9,s=0.6+r()*1.4;ell(x,y,s*1.2,s*0.8);g.fillStyle=r()<0.5?th.dirtD:shade(th.dirt,0.2);g.fill();}
   if(top){g.fillStyle=lg(0,0,0,6,[th.grassL,th.grass,th.grassD]);g.beginPath();g.moveTo(0,0);g.lineTo(16,0);g.lineTo(16,4.6);for(let x=16;x>=0;x-=2)g.quadraticCurveTo(x-1,6.4+((x+v)%3)*0.6,x-2,4.6);g.closePath();g.fill();
    for(let i=0;i<7;i++){const x=r()*16,h=1.2+r()*2;ln(x,1.2,x+(r()-0.5),1.2-h,th.grassL,0.45);}g.fillStyle='rgba(255,255,255,0.25)';g.fillRect(0,0,16,0.6);}
   return;}
  if(ch==='B'||ch==='Q'){const [bm,bd,bl]=th.brick||['#b8603a','#5e2a14','#d8844e'];g.fillStyle=bd;g.fillRect(0,0,16,16);
   const brick=(x,y,w,h)=>{rrect(x+0.35,y+0.35,w-0.7,h-0.7,0.9);fs(lg(x,y,x,y+h,[bl,bm,shade(bm,-0.15)]),null);g.fillStyle='rgba(255,240,220,0.25)';g.fillRect(x+1,y+0.8,w-2,0.6);};
   brick(0,0,8,8);brick(8,0,8,8);brick(-4,8,8,8);brick(4,8,8,8);brick(12,8,8,8);return;}
  if(ch==='U'){rrect(0.3,0.3,15.4,15.4,1.6);fs(lg(0,0,16,16,['#8a6a48','#6a4a30','#4a3020']),'#2a1a0c',0.6);for(const [a,b] of [[2.5,2.5],[13.5,2.5],[2.5,13.5],[13.5,13.5]]){circ(a,b,0.8);fs('#3a2414',null);}return;}
  if(ch==='t'){rrect(3.6,-0.5,8.8,17,1.2);fs(lg(3.6,0,12.4,0,['#9a7a54','#7a5a3a','#5a4028']),'#3a2414',0.4);for(let k=0;k<3;k++)ln(5+k*2.6,0,5.4+k*2.6,16,'rgba(40,25,10,0.3)',0.3);return;}
 });}
function drawTileV(ch,tx,ty,sx,sy){const nm=themeAt(tx),th=THEMES[nm];
 switch(ch){
 case'#':{const ab=tileAt(tx,ty-1);g.drawImage(tileCanvas(nm,th,'#',(ab!=='#'&&!th.brickFloor?2:0)+(tx&1)),sx,sy,16,16);return true;}
 case'X':case'B':case'Q':case'U':case't':g.drawImage(tileCanvas(nm,th,ch,(tx+ty)&1),sx,sy,16,16);return true;
 case'T':case'M':case'K':case'Y':{const sh=(Math.sin(frame*0.06+tx*0.7)+1)/2;rrect(sx+0.3,sy+0.3,15.4,15.4,2);fs(lg(sx,sy,sx+16,sy+16,['#fff0b8',sh>0.5?'#f6d27a':'#e8b850','#a8742a']),'#5a3418',0.6);
  rrect(sx+1.6,sy+1.6,12.8,12.8,1.4);g.strokeStyle='rgba(255,250,220,0.6)';g.lineWidth=0.5;g.stroke();
  g.strokeStyle='#7a3a12';g.lineWidth=1.1;g.lineCap='round';g.beginPath();g.moveTo(sx+5,sy+4.6);g.lineTo(sx+8,sy+8);g.lineTo(sx+11,sy+4.6);g.moveTo(sx+8,sy+8);g.lineTo(sx+8,sy+11.6);g.moveTo(sx+5.4,sy+11.8);g.lineTo(sx+10.6,sy+11.8);g.stroke();
  for(const [a,b] of [[2.6,2.6],[13.4,2.6],[2.6,13.4],[13.4,13.4]]){circ(sx+a,sy+b,0.7);fs('#5a3418',null);}glow(sx+8,sy+8,10,'255,210,90',0.12+sh*0.12);return true;}
 case'o':drawCoinAt(sx+8,sy+8,frame*0.08+tx*0.5);return true;
 case'L':{g.fillStyle=lg(0,sy,0,sy+16,['#ffb040','#e8562c','#a8240e']);g.fillRect(sx,sy,16,16);const o=Math.sin((frame+tx*8)*0.08)*1.6;g.beginPath();g.moveTo(sx,sy+3+o);for(let k=0;k<=16;k+=4)g.quadraticCurveTo(sx+k+2,sy+1+o+Math.sin(frame*0.1+k+tx)*1.2,sx+k+4,sy+3+o);g.lineTo(sx+16,sy);g.lineTo(sx,sy);g.closePath();g.fillStyle='#2e1810';g.fill();glow(sx+8,sy+4,10,'255,140,40',0.35);
  circ(sx+((tx*5+frame*0.2)%14)+1,sy+9,0.9);g.fillStyle='#ffe066';g.fill();return true;}
 case'=':{const lf=tileAt(tx-1,ty)!=='=',rt=tileAt(tx+1,ty)!=='=';const x0=sx+(lf?1.5:-0.5),x1=sx+16-(rt?1.5:-0.5);
  rrect(x0,sy+5,x1-x0,8,3.6);fs(lg(0,sy+4,0,sy+13,['#ffffff','#eef6ff','#a9c8e4']),lf||rt?'#5a7aa0':null,0.4);circ(sx+6,sy+5,3.6);g.fillStyle='#ffffff';g.fill();circ(sx+11,sy+4.4,3);g.fill();if(lf){circ(sx+4,sy+8,4);g.fill();}if(rt){circ(sx+12,sy+8,4);g.fill();}g.fillStyle='rgba(150,180,220,0.5)';g.fillRect(x0+1,sy+11.4,x1-x0-2,1);return true;}
 }return false;}

/* ---------- boyalı arka planlar ---------- */
const BGP={};
function sceneOf(nm){if(BGP[nm])return BGP[nm];const th=THEMES[nm],S={TW:512};const r0=srand(nm.length*131+nm.charCodeAt(0));
 const indoor=nm==='under'||nm==='kale'||nm==='cave';S.indoor=indoor;
 const per=(x,a,n,p)=>a*Math.sin(2*Math.PI*n*x/512+p);
 if(!indoor){
  S.far=mk(512,110,()=>{const hf=x=>40+per(x,16,2,0.5)+per(x,9,5,1.3)+per(x,4,11,2)+per(x,1.6,29,0.4);
   if(nm==='agri'){const pk=(x,c0,w0,hh)=>Math.max(0,hh*(1-Math.abs(((x-c0+768)%512)-256)/w0));const hf2=x=>Math.max(24+per(x,4,3,1),pk(x,300,150,104),pk(x,130,90,66));
    g.beginPath();g.moveTo(0,110);for(let x=0;x<=512;x+=2)g.lineTo(x,110-hf2(x));g.lineTo(512,110);g.closePath();g.fillStyle=lg(0,0,0,110,[shade(th.far,0.18),th.far,shade(th.far,-0.12)]);g.fill();
    for(let x=0;x<512;x++){const hh=hf2(x);if(hh>56){const sd=Math.min(hh-50,34)+Math.sin(x*0.5)*2.5;g.fillStyle=lg(0,110-hh,0,110-hh+sd,['#ffffff','rgba(235,242,250,0.7)']);g.fillRect(x,110-hh,1.2,sd);}}
    g.globalCompositeOperation='source-atop';g.fillStyle=lg(0,40,0,110,['rgba(255,255,255,0)','rgba(255,240,225,0.4)']);g.fillRect(0,0,512,110);g.globalCompositeOperation='source-over';return;}
   if(nm==='isikgol'){const hf3=x=>52+per(x,14,4,0.3)+per(x,9,9,1.1)+Math.abs(per(x,8,17,0.7));g.beginPath();g.moveTo(0,110);for(let x=0;x<=512;x+=2)g.lineTo(x,110-hf3(x));g.lineTo(512,110);g.closePath();g.fillStyle=lg(0,20,0,110,[shade(th.far,0.15),th.far,shade(th.far,-0.1)]);g.fill();
    for(let x=0;x<512;x++){const hh=hf3(x);const sd=Math.max(0,(hh-44)*1.1)+Math.sin(x*0.9)*1.5;if(sd>0){g.fillStyle=lg(0,110-hh,0,110-hh+sd,['#ffffff','rgba(230,240,252,0.6)']);g.fillRect(x,110-hh,1.2,sd);}}
    g.globalCompositeOperation='source-atop';g.fillStyle=lg(0,40,0,110,['rgba(255,255,255,0)','rgba(200,230,255,0.45)']);g.fillRect(0,0,512,110);g.globalCompositeOperation='source-over';return;}
   if(nm==='karadeniz'){const hf4=x=>58+per(x,18,3,0.2)+per(x,10,7,1.4)+per(x,4,15,0.6);g.beginPath();g.moveTo(0,110);for(let x=0;x<=512;x+=2)g.lineTo(x,110-hf4(x));g.lineTo(512,110);g.closePath();g.fillStyle=lg(0,10,0,110,[shade(th.far,0.2),th.far,shade(th.far,-0.15)]);g.fill();
    for(let k=0;k<3;k++){g.fillStyle=`rgba(240,246,248,${0.35-k*0.08})`;g.beginPath();g.moveTo(0,70+k*12);for(let x=0;x<=512;x+=8)g.lineTo(x,70+k*12+per(x,4,3+k,k));g.lineTo(512,84+k*12);g.lineTo(0,84+k*12);g.closePath();g.fill();}return;}
   if(nm==='kapadokya'){g.beginPath();g.moveTo(0,110);for(let x=0;x<=512;x+=2){const h=30+per(x,6,3,1)+(Math.sin(x*0.05)>0.6?14:0);g.lineTo(x,110-h);}g.lineTo(512,110);g.closePath();g.fillStyle=lg(0,60,0,110,[shade(th.far,0.15),th.far]);g.fill();return;}
   g.beginPath();g.moveTo(0,110);for(let x=0;x<=512;x+=2)g.lineTo(x,110-hf(x));g.lineTo(512,110);g.closePath();g.fillStyle=lg(0,30,0,110,[shade(th.far,0.12),th.far,shade(th.far,-0.1)]);g.fill();
   for(let x=0;x<512;x+=1){const d=hf(x+1)-hf(x);if(d<0){g.fillStyle=`rgba(255,240,220,${Math.min(0.25,-d*0.25)})`;g.fillRect(x,110-hf(x),1.2,hf(x)*0.5);}}
   if(nm!=='steppe'&&nm!=='dusk')for(let x=0;x<512;x++){const h=hf(x);if(h>48){const sd=Math.max(0,Math.min(8,(h-48)*0.9)+Math.sin(x*0.8)*1.2);g.fillStyle=lg(0,110-h,0,110-h+sd,['#ffffff','rgba(230,240,250,0.6)']);g.fillRect(x,110-h,1.2,sd);}}
   g.globalCompositeOperation='source-atop';g.fillStyle=lg(0,40,0,110,['rgba(255,255,255,0)',nm==='night'?'rgba(80,100,160,0.35)':'rgba(255,240,225,0.4)']);g.fillRect(0,40,512,70);g.globalCompositeOperation='source-over';});
  S.mid=mk(512,80,()=>{const hm=x=>26+per(x,8,2,2)+per(x,5,5,0.2)+per(x,2,13,1);const r=srand(nm.charCodeAt(1)*17);
   if(nm==='pamukkale'){for(let row=0;row<4;row++){const y0=34+row*12;for(let i=0;i<9;i++){const x0=i*58+row*21+(r()*10),w=44+r()*10;g.beginPath();g.moveTo(x0,y0+10);g.quadraticCurveTo(x0+w/2,y0+16,x0+w,y0+10);g.lineTo(x0+w,y0+2);g.quadraticCurveTo(x0+w/2,y0-2,x0,y0+2);g.closePath();g.fillStyle=lg(0,y0,0,y0+14,['#ffffff','#eef2f0','#cfd6d2']);g.fill();g.strokeStyle='rgba(120,140,140,0.5)';g.lineWidth=0.5;g.stroke();
     g.beginPath();g.ellipse(x0+w/2,y0+3.5,w*0.38,2.4,0,0,7);g.fillStyle=lg(0,y0+1,0,y0+6,['#9ae6f0','#3ab4cc']);g.fill();for(let k=0;k<4;k++){g.fillStyle='rgba(255,255,255,0.7)';g.fillRect(x0+6+k*9,y0+10+((k*7)%3),0.6,3+(k%2)*2);}}}
    g.globalCompositeOperation='source-atop';g.fillStyle=lg(0,10,0,80,['rgba(255,255,255,0.15)','rgba(255,255,255,0)']);g.fillRect(0,0,512,80);g.globalCompositeOperation='source-over';return;}
   if(nm==='isikgol'){g.fillStyle=lg(0,40,0,80,['#7ae0f4','#2ab0d4','#1a7aa8']);g.fillRect(0,44,512,36);for(let i=0;i<70;i++){const x=r()*512,y=48+r()*30;ln(x,y,x+3+r()*7,y,'rgba(255,255,255,0.5)',0.4);}
    g.beginPath();g.moveTo(0,46);for(let x=0;x<=512;x+=4)g.lineTo(x,46-5-per(x,3,4,1));g.lineTo(512,46);g.closePath();g.fillStyle=th.near;g.fill();
    for(let i=0;i<6;i++){const x=30+i*85+r()*20,b=42,s=0.9;g.fillStyle='#f4ecd8';g.beginPath();g.moveTo(x-6*s,b);g.lineTo(x-6*s,b-4*s);g.quadraticCurveTo(x,b-9*s,x+6*s,b-4*s);g.lineTo(x+6*s,b);g.closePath();g.fill();g.fillStyle='#2a6ab0';g.fillRect(x-6*s,b-3.4*s,12*s,0.9*s);g.fillStyle='#3a2414';g.fillRect(x-1.2*s,b-2.6*s,2.4*s,2.6*s);}return;}
   if(nm==='van'){g.fillStyle=lg(0,40,0,80,['#6ab4e0','#3a84c0','#2a5e90']);g.fillRect(0,46,512,34);for(let i=0;i<60;i++){const x=r()*512,y=50+r()*28;ln(x,y,x+3+r()*6,y,'rgba(255,255,255,0.45)',0.4);}
    g.beginPath();g.moveTo(0,48);for(let x=0;x<=512;x+=4)g.lineTo(x,48-6-per(x,4,3,0));g.lineTo(512,48);g.closePath();g.fillStyle=th.near;g.fill();return;}
   g.beginPath();g.moveTo(0,80);for(let x=0;x<=512;x+=2)g.lineTo(x,80-hm(x));g.lineTo(512,80);g.closePath();g.fillStyle=lg(0,40,0,80,[shade(th.near,0.12),th.near,th.nearD]);g.fill();
   if(nm==='kapadokya'){for(let i=0;i<14;i++){const x=15+r()*480,b=80-hm(x)+4,h=18+r()*22,w=5+r()*4;g.beginPath();g.moveTo(x-w,b);g.quadraticCurveTo(x-w*0.6,b-h*0.7,x-w*0.35,b-h);g.lineTo(x+w*0.35,b-h);g.quadraticCurveTo(x+w*0.6,b-h*0.7,x+w,b);g.closePath();g.fillStyle=lg(x-w,0,x+w,0,['#ecd4b0','#d8b088','#a8805a']);g.fill();ell(x,b-h,w*0.8,2.4);g.fillStyle='#8a6a4a';g.fill();if(r()<0.5){rrect(x-0.8,b-h*0.5,1.6,2.4,0.8);g.fillStyle='#4a3020';g.fill();}}return;}
   const steppeLike=nm==='steppe'||nm==='dusk';
   for(let i=0;i<(steppeLike?8:46);i++){const x=8+r()*496,b=80-hm(x)+3;
    if(steppeLike){const s=0.9+r()*0.5;g.fillStyle='#efe2c0';g.beginPath();g.moveTo(x-6*s,b);g.lineTo(x-6*s,b-4*s);g.quadraticCurveTo(x,b-9*s,x+6*s,b-4*s);g.lineTo(x+6*s,b);g.closePath();g.fill();g.fillStyle='#b8352b';g.fillRect(x-6*s,b-3.4*s,12*s,0.9*s);g.fillStyle='#3a2414';g.fillRect(x-1.2*s,b-2.6*s,2.4*s,2.6*s);continue;}
    if(nm==='karadeniz'&&i%9===0){const s=1;g.fillStyle='#3a2414';g.fillRect(x-5,b-8,10,8);g.fillStyle='#9a6a3a';g.fillRect(x-4.4,b-7.4,8.8,7);g.fillStyle='#f4ecd8';g.fillRect(x-2.6,b-5.6,2,2);g.fillRect(x+0.8,b-5.6,2,2);g.fillStyle='#5a5a62';poly([x-6.5,b-8,x,b-12.5,x+6.5,b-8]);g.fill();continue;}
    const h=8+r()*10,pine=nm==='night'||nm==='karadeniz'||nm==='isikgol'&&r()<0.5||nm==='forest'&&r()<0.6;if(pine){g.fillStyle=lg(x-3,0,x+3,0,[shade(th.nearD,-0.2),th.nearD]);poly([x,b-h,x-3.2,b,x+3.2,b]);g.fill();}else{g.fillStyle=rg(x-1.5,b-h*0.7,0.3,h*0.6,[shade(th.near,0.2),th.nearD]);circ(x,b-h*0.55,h*0.45);g.fill();}}
   g.globalCompositeOperation='source-atop';g.fillStyle=lg(0,10,0,80,['rgba(255,255,255,0.18)','rgba(255,255,255,0)']);g.fillRect(0,0,512,80);g.globalCompositeOperation='source-over';});
  S.near=mk(512,70,()=>{const r=srand(nm.charCodeAt(2)*31+5);
   for(let i=0;i<7;i++){const x=20+i*72+r()*30,h=26+r()*22;
    if(nm==='steppe'||nm==='dusk'||nm==='kapadokya'){for(let b=0;b<14;b++){const bx=x+(b-7)*1.6,hh=h*0.45*(0.6+r()*0.5),l=(b-7)*0.7;g.beginPath();g.moveTo(bx-0.8,70);g.quadraticCurveTo(bx+l*0.3,70-hh*0.6,bx+l,70-hh);g.quadraticCurveTo(bx+l*0.2+0.6,70-hh*0.5,bx+0.8,70);g.closePath();g.fillStyle=b%2?shade(th.grass,-0.1):shade(th.grassD,-0.15);g.fill();}continue;}
    if(nm==='night'||nm==='karadeniz'||nm==='forest'&&i%2){for(let k=0;k<3;k++){const ty=70-4-k*(h/3.6),tw=10*(1-k*0.22),th2=h/2.8;g.fillStyle=lg(x-tw,0,x+tw,0,[shade(th.nearD,-0.2),th.nearD,shade(th.nearD,-0.3)]);poly([x,ty-th2,x-tw,ty,x+tw,ty]);g.fill();g.fillStyle='rgba(255,255,255,0.12)';poly([x,ty-th2,x-tw*0.5,ty-th2*0.4,x,ty-th2*0.5]);g.fill();}g.fillStyle='#3a2414';g.fillRect(x-1,66,2,4);continue;}
    g.fillStyle=lg(x-1.5,0,x+1.5,0,['#3a2618','#6b4a2e']);poly([x-1.8,70,x-1,70-h+5,x+1,70-h+5,x+1.8,70]);g.fill();
    for(let k=0;k<7;k++){const bx=x+(r()-0.5)*16,by=70-h-(r()-0.3)*8,br=6+r()*4;g.fillStyle=rg(bx-br*0.35,by-br*0.45,0,br*1.15,[shade(th.near,0.25),th.near,th.nearD]);circ(bx,by,br);g.fill();}}});
 }else{
  S.far=mk(512,192,()=>{const r=srand(nm.charCodeAt(0)*7);g.fillStyle=lg(0,0,0,192,[th.sky[0],th.sky[1]]);g.fillRect(0,0,512,192);
   if(nm==='kale'){for(let x=0;x<512;x+=64){for(let y=20;y<192;y+=12)for(let k=0;k<4;k++){rrect(x+k*16+((y/12)%2?8:0),y,15,11,1.2);g.fillStyle=shade(th.near,(r()-0.5)*0.15);g.fill();}rrect(x+24,70,16,28,7);g.fillStyle='#1a0a06';g.fill();rrect(x+26,72,12,26,6);g.fillStyle='rgba(255,120,40,0.45)';g.fill();}}
   else{for(let x=0;x<512;x+=40){const w=10+r()*10;rrect(x+r()*10,0,w,192,3);g.fillStyle=lg(x,0,x+w,0,[shade(th.far,0.1),th.far,shade(th.far,-0.2)]);g.fill();}
    for(let i=0;i<30;i++){const x=r()*512,y=20+r()*150;g.fillStyle=nm==='cave'?'rgba(255,170,90,0.5)':'rgba(140,200,255,0.5)';poly([x,y-3,x+1.6,y,x,y+3,x-1.6,y]);g.fill();}}
   g.fillStyle=lg(0,0,0,192,['rgba(0,0,0,0.25)','rgba(0,0,0,0)','rgba(0,0,0,0.3)']);g.fillRect(0,0,512,192);});
 }
 return BGP[nm]=S;}
function tileImg(img,tw,th,off,y){let x=-(((off%tw)+tw)%tw);for(;x<W;x+=tw)g.drawImage(img,x,y,tw+0.4,th);}
function drawBGV(theme,c){const th=THEMES[theme],S=sceneOf(theme);g.imageSmoothingEnabled=true;
 if(S.indoor){tileImg(S.far,512,192,c*0.3,0);if(theme==='kale'){g.fillStyle=lg(0,120,0,H,['rgba(255,90,30,0)','rgba(255,90,30,0.32)']);g.fillRect(0,120,W,H-120);}g.imageSmoothingEnabled=false;return;}
 g.fillStyle=lg(0,0,0,H,[th.sky[0],th.sky[1]]);g.fillRect(0,0,W,H);
 if(th.stars||theme==='night'){const r=srand(77);for(let i=0;i<60;i++){circ(((r()*W*2-c*0.02)%W+W)%W,r()*110,0.25+r()*0.45);g.fillStyle=`rgba(240,240,255,${0.3+r()*0.6})`;g.fill();}
  const mx=W-56,my=38;glow(mx,my,40,'200,215,255',0.4);circ(mx,my,11);fs(rg(mx-3,my-3,0,12,['#ffffff','#f4f0d8']),null);circ(mx+5,my-3,9.5);g.fillStyle=th.sky[0];g.fill();}
 else{const sx=W-60-c*0.01,sy=theme==='steppe'||theme==='dusk'?78:40;const sc=th.sun||'#fff2c8';glow(sx,sy,60,'255,210,150',0.45);circ(sx,sy,theme==='steppe'||theme==='dusk'?20:13);fs(rg(sx-3,sy-3,0,20,['#fffdf0',sc]),null);glow(sx,sy,24,'255,240,210',0.5);}
 const r=srand(3);for(let i=0;i<5;i++){const x=((i*131-c*0.05-frame*0.03)%(W+120)+W+120)%(W+120)-60,y=16+(i*19)%50;g.fillStyle=theme==='night'?'rgba(120,140,200,0.25)':'rgba(255,255,255,0.75)';for(let k=0;k<5;k++){ell(x+k*6-12,y+Math.sin(k+i)*1.5,6+((k*3+i)%4)*1.2,3+((k+i)%3)*0.8);g.fill();}}
 if(theme==='kapadokya')for(let i=0;i<3;i++){const x=((i*170-c*0.08+frame*0.05)%(W+60)+W+60)%(W+60)-30,y=30+i*14+Math.sin(frame*0.02+i)*3;ell(x,y,4.5,5);fs(lg(x-4,0,x+4,0,['#f0c040','#d8402a']),OL,0.3);rrect(x-1.6,y+6.5,3.2,2.2,0.5);fs('#8a5a32',null);}
 tileImg(S.far,512,110,c*0.12,52);tileImg(S.mid,512,80,c*0.3,92);tileImg(S.near,512,70,c*0.55,96);
 g.imageSmoothingEnabled=false;}

/* ---------- ışık / atmosfer ---------- */
let VIGC=null;
function postFX(theme){if(!VIGC||VIGC.__w!==W||VIGC.__h!==VH){VIGC=mk(W,VH,()=>{g.fillStyle=rg(W/2,VH/2,Math.min(W,VH)*0.42,Math.max(W,VH)*0.72,['rgba(20,8,0,0)','rgba(20,8,0,0.45)']);g.fillRect(0,0,W,VH);});VIGC.__w=W;VIGC.__h=VH;}
 const cool=theme==='night'||theme==='under'||theme==='sky'||theme==='van';g.save();g.globalCompositeOperation='soft-light';g.fillStyle=lg(0,0,0,VH,cool?['rgba(90,130,220,0.3)','rgba(255,200,160,0.1)']:['rgba(255,140,70,0.28)','rgba(255,200,130,0.12)']);g.fillRect(0,0,W,VH);g.restore();
 g.imageSmoothingEnabled=true;g.drawImage(VIGC,0,0,W,VH);g.imageSmoothingEnabled=false;}

/* ---------- işlevleri değiştir ---------- */
drawBG=function(theme,c){g=ctx;drawBGV(theme,c);};
drawBushes=function(){};
const _drawTile=drawTile;
drawTile=function(ch,tx,ty,sx,sy){g=ctx;if(drawTileV(ch,tx,ty,sx,sy))return;_drawTile(ch,tx,ty,sx,sy);};
const _drawEnt=drawEnt;
drawEnt=function(e,sx){g=ctx;const y=e.y;
 switch(e.t){
 case'a':drawAlbasti(e,sx,y);return;
 case'd':drawKirpi(e,sx,y);return;
 case'k':drawKarga(e,sx,y);return;
 case'b':drawTosbaga(e,sx,y,e.st!=='walk');return;
 case'f':if(e.hid)return;drawBalik(e,sx,y);return;
 case'cpop':drawCoinAt(sx+4,y+5,frame*0.3);return;
 case'oneup':drawOneUp(sx,y);return;
 case'bowl':drawCorba(sx,y);return;
 case'flame':drawAlev(sx,y);return;
 case'kut':drawKut(sx,y);return;
 case'S':drawTamga(sx,y);return;
 case'pd':if(e.y>=H)return;drawLavaRuh(e,sx,y);return;
 case'fb':drawAtesZincir(e);return;
 case'rock':drawKaya(sx,y);return;
 case'lf':if(themeAt(Math.floor(e.x/T))==='kapadokya'){drawBalloonV(e,sx,y);return;}drawSal(e,sx,y);return;
 case'G':if(lv.goalOpen)drawTug(e,sx);return;
 case'C':drawBayrak(e,sx);return;
 case'E':drawYelbegen(e,sx);return;
 case'tul':{if(e.st==='loose'&&e.timer<90&&(frame>>2)%2)return;const st=e.st==='fly'?'glide':(!e.onG?'air':(Math.abs(e.vx)>0.1?'run':'stand'));const bob=e.st==='wait'?Math.sin(frame*0.1):0;feetShadow(sx+7,e.y+e.h,8);drawTulparHorse(sx-3,e.y+bob-2,e.face||1,(e.anim||frame)*0.3,st);
  if(e.st==='wait'&&(frame>>4)%2){glow(sx+7,e.y-9,6,'255,210,90',0.5);txt('!',sx+7,e.y-14,'#e0b048',9,'center',true);}return;}
 }
 _drawEnt(e,sx);};
drawPlayer=function(c){g=ctx;if(pl.hidden)return;if(pl.inv>0&&(frame>>2)%2&&state==='play')return;
 const pal=pl.kut>0&&(frame>>2)%2?2:(pl.size===2?1:0),big=pl.size>0;const sx=pl.x-c,sy=pl.y,cx=sx+pl.w/2;
 const air=!pl.onG,dying=state==='dying';
 if(pl.kut>0)glow(cx,sy+pl.h/2,16,'255,220,100',0.45);
 if(pl.mount){const ty=sy+pl.h-14;const st=!pl.onG?(pl.gliding?'glide':'air'):(Math.abs(pl.vx)>0.2?'run':'stand');feetShadow(cx,sy+pl.h,9);
  const b=pl.bite||0,thr=b>22?21:(b>12?11:(b>0?1+b/12*10:0)),ax=cx-pl.face*2,ay=ty+(big?9.5:7);drawAlp(ax,ay,pl.face,{pal,big,anim:0,vx:0,air:false,sit:true,throwT:thr});drawTulparHorse(sx-3,ty-2,pl.face,(pl.anim||0)*0.3+frame*(st==='glide'?0.15:0),st);
  if(b>0||(pl.caught&&pl.caught.t>0)){const ss=big?1:.74,sv=big?1:.68,ta=thr>0?-1.25+(1-thr/10)*1.2:0.35,lx=1.4-5.7*Math.sin(ta),ly=-14.9+5.7*Math.cos(ta);drawKement(ax+pl.face*ss*lx,ay+sv*ly,ty+3);}return;}
 if(!air&&!dying)feetShadow(cx,sy+pl.h,5.5);
 if(dying){g.save();g.translate(cx,sy+pl.h);g.scale(1,-1);drawAlp(0,0,pl.face,{pal,big,anim:0,vx:0,air:true});g.restore();return;}
 drawAlp(cx,sy+pl.h,pl.face,{pal,big,anim:(pl.anim||0)*0.32,vx:pl.vx,air,throwT:pl.thr||0});};
drawWorld=(function(old){return function(){g=ctx;old();};})(drawWorld);
const _drawHUD=drawHUD;
drawHUD=function(){g=ctx;postFX(lv?lv.theme:'night');
 g.fillStyle=lg(0,0,0,21,['rgba(40,22,10,0.88)','rgba(16,8,3,0.82)']);g.fillRect(0,0,W,20);g.fillStyle='#d79a4a';g.fillRect(0,20,W,0.7);g.fillStyle='rgba(255,230,180,0.18)';g.fillRect(0,1.2,W,0.4);
 const p2=n=>String(n).padStart(2,'0'),u=(W-256)/4;
 txt(t('hero'),6,1.5,'#f3d58a',6.4,'left',true);txt(String(score).padStart(6,'0'),6,9.5,'#fff8e8',7.4,'left',true);
 drawCoinAt(61+u,13,frame*0.06);txt('×'+p2(coins),66+u,9.5,'#fff8e8',7.4,'left',true);
 {const [ww,ss]=wsOf(lvIdx);txt(t('world')+' '+ww+'-'+ss,100+u*2,1.5,'#f3d58a',6.4,'left',true);txt((lvIdx+1)+'/1923',100+u*2,9.5,'#fff8e8',7.4,'left',true);}
 txt(t('time'),156+u*3,1.5,'#f3d58a',6.4,'left',true);txt(String(timeLeft).padStart(3,'0'),156+u*3,9.5,timeLeft<=100&&(frame>>4)%2?'#ff7a5a':'#fff8e8',7.4,'left',true);
 for(let i=0;i<5;i++){const x=W-50+i*9.5,y=10.5;circ(x,y,3.8);fs(lv.got[i]?rg(x-1,y-1.2,0.3,4.4,['#fff6c8','#f0c040','#a8742a']):'rgba(60,40,25,0.9)','#5a3418',0.45);if(lv.got[i]){ln(x-1.4,y-1.8,x,y-0.3,'#7a3a12',0.6);ln(x+1.4,y-1.8,x,y-0.3,'#7a3a12',0.6);ln(x,y-0.3,x,y+2,'#7a3a12',0.6);}}
 if(save.auto)txt(t('auto'),W-54,1.5,'#8fd0ea',5.6);};
// başlık / bölüm kartı / son: vektör Alp ve Tulpar
drawTitle=(function(){return function(){g=ctx;const top=VH-H;g.fillStyle=THEMES.night.sky[0];g.fillRect(0,0,W,top+2);const r=srand(9);for(let i=0;i<70;i++){circ(r()*W,r()*Math.max(1,top+60),0.3+r()*0.4);g.fillStyle=`rgba(240,240,255,${0.3+r()*0.6})`;g.fill();}
 g.save();g.translate(0,top);drawBGV('night',titleCam);{const o=md(titleCam,16),b=Math.floor(titleCam/16);const th=THEMES.night;for(let i=0;i*16-o<W+16;i++)for(let j=0;j<3;j++)g.drawImage(tileCanvas('night',th,'#',(j===0?2:0)+((b+i)&1)),i*16-o,152+j*16,16,16);}
 const fy=96+Math.sin(frame*0.05)*6,fx=md(frame*0.6,W+80)-40;drawAlp(fx+8,fy+15,1,{pal:0,big:false,anim:0,vx:0,air:false,sit:true});drawTulparHorse(fx,fy+8,1,frame*0.2,'glide');
 postFX('night');g.restore();};})();
drawIntro=function(){g=ctx;g.fillStyle=rg(W/2,H/2,10,W,['#2e1a0c','#0e0805']);g.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=8){poly([x,0,x+4,4,x+8,0]);g.fillStyle='#8a1e12';g.fill();poly([x,H,x+4,H-4,x+8,H]);g.fill();}
 {const [ww,ss]=wsOf(lvIdx);txt(t('world')+' '+ww+'-'+ss,W/2,40,'#f3d58a',14,'center',true);}txt(t('level')+' '+(lvIdx+1)+' / 1923',W/2,62,'#c9a46a',8,'center');txt(lv.name,W/2,78,'#fff8e8',10,'center',true);
 if(lv.bossX0)txt(t('yel'),W/2,93,'#ff8a6a',8,'center',true);if(lv.tulparOut)txt(t('gate'),W/2,150,'#8fd0ea',7,'center');
 const ax=W/2-30,ay=128;glow(ax+4,ay-8,14,'255,190,90',0.3);drawAlp(ax+4,ay,1,{pal:0,big:true,anim:0,vx:0,air:false});txt('× '+lives,ax+14,ay-14,'#fff8e8',9,'left',true);
 if(pl.mount)drawTulparHorse(W/2+18,ay-16,1,frame*0.1,'stand');txt(t('hero')+' '+String(score).padStart(6,'0'),W/2,ay+8,'#c9a46a',8,'center');
 txt('Bir Mr. Anduv! yapımıdır.',W/2,H-15,'#b89a70',7,'center');postFX('dusk');};
drawEnding=function(){g=ctx;g.fillStyle=lg(0,0,0,H,['#2a1830','#a85a6a','#e98a58','#f8dca0']);g.fillRect(0,0,W,H);
 glow(W/2,150,70,'255,200,120',0.5);circ(W/2,150,26);fs(rg(W/2-6,144,1,28,['#fffbe8','#ffe2a0','#ffc070']),null);
 g.imageSmoothingEnabled=true;const S=sceneOf('dusk');tileImg(S.far,512,110,frame*0.2,60);tileImg(S.mid,512,80,frame*0.5,104);g.imageSmoothingEnabled=false;
 txt(t('end1'),W/2,26,'#fff8e8',11,'center',true);
 const fx=W/2-10+Math.sin(frame*0.04)*30,fy2=92+Math.sin(frame*0.07)*4;glow(fx+10,fy2+6,20,'200,230,255',0.35);drawAlp(fx+8,fy2+7,1,{pal:0,big:false,anim:0,vx:0,sit:true});drawTulparHorse(fx,fy2,1,frame*0.2,'glide');
 const tot=Object.values(save.tamga).reduce((a,b)=>a+b,0);txt(t('end2')+tot+' / '+TOTAL*5,W/2,48,'#fff8e8',8,'center');txt(t('end3'),W/2,62,'#f3d58a',9,'center',true);
 g.fillStyle='rgba(20,12,8,0.8)';g.fillRect(0,H-15,W,15);txt('Bir Mr. Anduv! yapımıdır.',W/2,H-12,'#f3d58a',8,'center',true);postFX('dusk');};
drawAlpHook=(x,y,f,o)=>{g=ctx;drawAlp(x,y,f,o);};
drawArtHook=(cx,fn)=>{const old=g;g=cx;try{fn({drawAlp,drawTulparHorse,drawBGV,glow,circ,ell,rrect,lg,rg,fs,shade});}finally{g=old;}};
/* ---------- çizimli afiş tabelası (Çizim Planı F3) ----------
   Eski 48×18 yazılı tabela yerine iki ayaklı ahşap çerçevede 72×24 afiş: solda oyunun küçük sahnesi, ad, söz (pano.js, MrPano).
   Afişi olmayan panolar (Twitch, Kick…) aynı çerçevede yazılı kalır. Alt kenar eskisiyle aynı yerde; yalnız süs, çarpışma yok. */
const AFIS_AD={};AFISLER.forEach(a=>AFIS_AD[a[0]]=a);
const _drawDecoEski=drawDeco;
drawDeco=function(d,c){if(d.t!=='board')return _drawDecoEski(d,c);g=ctx;
 const sx=d.x*T-c,by=d.y*T;if(sx>W+16||sx<-80)return;
 const bw=72,bh=24,x0=sx+24-bw/2,y0=by+18-bh,gy=160,A=window.MrPano?AFIS_AD[d.text.replace(' / ',' · ')]:null;
 // ayaklar ve çapraz destek
 for(const px of[x0+13,x0+bw-16.5]){feetShadow(px+1.7,gy,4.2,0.28);rrect(px,y0+bh-2,3.4,gy-(y0+bh)+2,0.9);fs(lg(px,0,px+3.4,0,['#9a6a3a','#6a4426','#3a2414']),OL,0.5);
  ln(px+1,y0+bh+6,px+1,gy-3,'rgba(255,230,190,0.18)',0.4);}
 ln(x0+15,y0+bh+4,x0+bw-15,gy-12,'#5a3820',1.6);ln(x0+15,y0+bh+4,x0+bw-15,gy-12,'rgba(255,220,170,0.15)',0.4);
 // çerçeve
 rrect(x0-2,y0-2,bw+4,bh+4,1.8);fs(lg(0,y0-2,0,y0+bh+2,['#b07a44','#7a4e2a','#4a2c16']),OL,0.6);
 g.save();rrect(x0,y0,bw,bh,0.8);g.clip();
 if(A)MrPano.ciz(g,A,x0,y0,bw,bh,{olcek:BS,en:LANG==='en',yaziFont:FB,sozFont:FR});
 else{const pr=PANO_RENK[d.text]||['#a8743c','#fff4d0'];g.fillStyle=lg(x0,y0,x0+bw,y0+bh,[pr[0],shade(pr[0],-0.35)]);g.fillRect(x0,y0,bw,bh);
  const lns=d.text.includes(' / ')?d.text.split(' / '):[d.text];let s=lns.length>1?8:10;const f=()=>{g.font=s+'px '+FB;return lns.every(l=>g.measureText(l).width<=bw-8);};while(!f()&&s>4)s-=0.5;
  g.textAlign='center';g.textBaseline='middle';lns.forEach((l,i)=>{const yy=y0+bh/2+(i-(lns.length-1)/2)*(s+1.5);g.fillStyle='rgba(0,0,0,0.45)';g.fillText(l,x0+bw/2+0.5,yy+0.5);g.fillStyle=pr[1];g.fillText(l,x0+bw/2,yy);});}
 // üstten vuran ışık ve camsı parıltı
 g.fillStyle=lg(0,y0,0,y0+bh,['rgba(255,240,200,0.22)','rgba(255,240,200,0)','rgba(0,0,0,0.18)']);g.fillRect(x0,y0,bw,bh);
 const sw=((frame+d.x*37)%420)/420;if(sw<0.16){const xx=x0-20+(sw/0.16)*(bw+40);g.fillStyle=lg(xx-10,0,xx+10,0,['rgba(255,255,255,0)','rgba(255,255,255,0.35)','rgba(255,255,255,0)']);g.fillRect(x0,y0,bw,bh);}
 g.restore();
 // iki küçük lamba
 for(const lx of[x0+14,x0+bw-14]){rrect(lx-2.6,y0-4.4,5.2,2.4,0.8);fs('#2a2a30',OL,0.4);glow(lx,y0-1.5,7,'255,226,150',0.45);}
};
