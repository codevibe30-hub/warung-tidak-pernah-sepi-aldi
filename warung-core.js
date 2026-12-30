// "WARUNG YANG TIDAK PERNAH SEPI" — episode bikinan sendiri, sumber kit: creative-aldi-horror-animation
// Engine/design/style murni repo kit; penataan elemen/layer/komposisi menyesuaikan cerita.
// Short: bidang kit 1080x1920. Long: kanvas lebar 1920x1080 + kamera 16:9 memakai helper/lapis engine yang sama (bukan crop/stretch).
import {LINES} from './lines.js';

export async function buat(E, LAND){
 const {kf,kedip,talk,rng,lin,rad,kuas,kayu,garis}=E;
 const W=LAND?1920:1080, H=LAND?1080:1920;
 if(LAND){E.P.kam.aspect=16/9;E.P.kam.fov=2*Math.atan(620/2600)*180/Math.PI;E.P.kam.updateProjectionMatrix();}
 const S=LAND?0.52:0.66;                 // skala tokoh duduk
 const yMeja=LAND?690:1170;              // permukaan meja panjang
 const OUT='#24130f';
 const RIAN={rupa:{gaya:'cukur',kulit:'#b87f56'},baju:{jenis:'kaos',warna:'#3a6ea5'}};
 const DARMA={rupa:{gaya:'botak',kumis:true,keriput:true,warnaRambut:'#b9b2ab',kulit:'#b87f56'},baju:{jenis:'kemeja',warna:'#6b4a2f',manset:'#573b24'}};
 const SARI={rupa:{gaya:'panjang',jepit:'#e0b04c',kulit:'#cf9061'},baju:{jenis:'kaos',warna:'#4f8f8a'}};
 const IMAS={rupa:{gaya:'kerudung',kain:'#e8dcc0',keriput:true,kulit:'#c08a62'},baju:{jenis:'gamis',warna:'#7a5a6e',manset:'#64485a'}};
 const PEREMPUAN={rupa:{gaya:'panjang',kulit:'#d9d6c9',warnaRambut:'#14101c',mata:'hitam'},baju:{jenis:'daster',warna:'#454552'}};
 const PUCAT=(gaya,warna)=>({rupa:{gaya,kulit:'#c9ccbf',warnaRambut:'#1a1620',mata:'hitam'},baju:{jenis:'kaos',warna}});
 const DEDI=PUCAT('cukur','#5a5f58'), UJANG=PUCAT('acak','#4c5058');
 const ASING=[PUCAT('cukur','#6a6258'),PUCAT('bob','#5c5468'),PUCAT('sanggul','#66584c'),PUCAT('botak','#545c60')];

 // ---------- subtitle: potong per frasa, label nama pemeran untuk dialog ----------
 const maks=LAND?48:30, SEG=[];
 for(const l of LINES){
   const kata=l.text.split(/\s+/), potong=[]; let cur='';
   for(const k of kata){ if((cur+' '+k).trim().length>maks&&cur){potong.push(cur);cur=k;} else cur=(cur+' '+k).trim(); }
   if(cur)potong.push(cur);
   const total=potong.join(' ').length||1; let t=l.start;
   potong.forEach((p,i)=>{const d=(l.end-l.start)*(p.length/total);
     SEG.push([t,Math.min(t+d+0.25,l.end+0.3),(l.speaker==='NARATOR'?'':l.speaker+': ')+p]); t+=d;});
 }
 function subtitle(x,T){
   const s=SEG.find(g=>T>=g[0]&&T<g[1]); if(!s)return;
   let u=LAND?46:48; x.font=`800 ${u}px Nunito`;
   while(x.measureText(s[2]).width>W-90&&u>24){u-=2;x.font=`800 ${u}px Nunito`;}
   x.textAlign='center'; x.lineWidth=13; x.strokeStyle='rgba(8,5,8,.95)';
   const y=H-(LAND?64:150); x.strokeText(s[2],W/2,y); x.fillStyle='#fff'; x.fillText(s[2],W/2,y);
 }

 // ---------- lapisan ----------
 function lapisBaru(z,add){
   let x,m;
   if(LAND){const c=document.createElement('canvas');c.width=2240;c.height=1400;x=c.getContext('2d');
     x.translate(160,160);x.lineCap=x.lineJoin='round';m=E.P.lapis(x,z,{add});
     const s=(2600-z)/2600;m.scale.set(s*2240/1400,s*1400/2240,1);}
   else{x=E.kanvas();m=E.P.lapis(x,z,{add});}
   const bersih=()=>{x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,x.canvas.width,x.canvas.height);x.restore();};
   return {m,x,bersih,segar:()=>E.P.segar(m)};
 }
 function shot(mulai,bgStatis,dinamis,kam){
   E.adegan(mulai,()=>{
     const bg=lapisBaru(-520),mid=lapisBaru(0),fr=lapisBaru(130),sb=lapisBaru(300);
     if(bgStatis){bgStatis(bg.x);bg.segar();}
     return {s:E.P.susun(bg.m,mid.m,fr.m,sb.m,E.P.debu(7,'rgba(255,225,180,1)')),
       gerak(t,T,d){E.P.bidik(kam||[[0,0,10],[0,14,150]],t,d);
         mid.bersih();fr.bersih();sb.bersih();
         dinamis(mid.x,fr.x,t,T,d); subtitle(sb.x,T);
         mid.segar();fr.segar();sb.segar();}};
   });
 }

 // ---------- elemen gambar (helper repo) ----------
 const acak=rng(99);
 function langit(x,mode){ // senja | malam terang | pagi
   const st=mode==='senja'?[[0,'#2c4a72'],[.55,'#7a5a68'],[1,'#e08a4c']]
     :mode==='pagi'?[[0,'#7fb2c9'],[.6,'#c9d9c2'],[1,'#f2dfae']]
     :[[0,'#16324e'],[.6,'#2a5a72'],[1,'#4a7a86']];
   x.fillStyle=lin(x,0,-160,0,H*.75,st);x.fillRect(-160,-160,W+320,H);
   if(mode!=='pagi'){x.fillStyle='#f7e8bd';x.beginPath();x.arc(W*.86,H*.13,LAND?40:52,0,7);x.fill();
     x.fillStyle=rad(x,W*.86,H*.13,240,[[0,'rgba(255,240,200,.5)'],[1,'rgba(255,240,200,0)']]);x.fillRect(W*.86-240,H*.13-240,480,480);}
   kuas(x,rng(3),120,[-160,-160,W+320,H*.6],200,24,['#ffffff','#2a4a66'],.08,.07);
 }
 function dindingWarung(x,y0,warna='#2a6a72'){
   x.fillStyle=lin(x,0,y0,0,H,[[0,warna],[1,'#1c4a52']]);x.fillRect(-160,y0,W+320,H-y0+160);
   kuas(x,rng(11),LAND?500:700,[-160,y0,W+320,H-y0],150,22,['#3b8a8a','#173f49','#4c9a90'],1.4,.13);
   for(let X=-40;X<W+160;X+=170){x.strokeStyle='rgba(4,16,22,.55)';x.lineWidth=7;
     x.beginPath();x.moveTo(X,y0);x.lineTo(X+3,H+160);x.stroke();}
 }
 function lantai(x,y0,warna='#5a3a28'){
   x.fillStyle=lin(x,0,y0,0,H+160,[[0,warna],[1,'#33200f']]);x.fillRect(-160,y0,W+320,H-y0+160);
   kuas(x,rng(61),220,[-160,y0,W+320,H-y0],170,7,['#2a1608','#9a6a40'],0,.28);
 }
 function tenda(x,judul='WARUNG PAK DARMA'){
   const yA=LAND?70:150;
   // atap tenda
   const p=new Path2D();p.moveTo(-160,yA+150);p.lineTo(W/2,yA-70);p.lineTo(W+160,yA+150);p.lineTo(W+160,yA+215);p.lineTo(-160,yA+215);p.closePath();
   x.fillStyle=lin(x,0,yA-70,0,yA+215,[[0,'#8a4a3a'],[1,'#6b3428']]);x.fill(p);x.save();x.clip(p);
   for(let i=0;i<14;i++){x.fillStyle=i%2?'rgba(255,225,180,.16)':'rgba(40,10,10,.18)';
     x.fillRect(-160+i*(W+320)/14,yA-80,(W+320)/14,300);}
   x.restore();garis(x,p,10);
   // banner
   const bw=LAND?760:720,bx=W/2-bw/2,by=yA+225;
   x.fillStyle='#f2e3c2';x.strokeStyle=OUT;x.lineWidth=9;
   x.beginPath();x.roundRect(bx,by,bw,86,14);x.fill();x.stroke();
   x.fillStyle='#7a2e22';x.font=`800 ${LAND?52:50}px Nunito`;x.textAlign='center';
   x.fillText(judul,W/2,by+60);
   // tiang
   [-30,W-30].forEach(X=>kayu(x,rng(X),X,yA+140,34,H,'#4a2c1c',true,40));
 }
 function lampuGantung(x,X,Y,r=1,nyala=1){
   x.strokeStyle=OUT;x.lineWidth=6;x.beginPath();x.moveTo(X,Y-150*r);x.lineTo(X,Y);x.stroke();
   const s=new Path2D();s.moveTo(X-62*r,Y+44*r);s.quadraticCurveTo(X-52*r,Y-34*r,X,Y-40*r);
   s.quadraticCurveTo(X+52*r,Y-34*r,X+62*r,Y+44*r);s.closePath();
   x.fillStyle='#a8542c';x.fill(s);garis(x,s,8);
   if(nyala>0){x.fillStyle=`rgba(255,227,160,${nyala})`;x.beginPath();x.ellipse(X,Y+46*r,44*r,13*r,0,0,7);x.fill();
     x.fillStyle=rad(x,X,Y+60*r,430*r,[[0,`rgba(255,190,90,${.34*nyala})`],[1,'rgba(255,190,90,0)']]);
     x.fillRect(X-430*r,Y-370*r,860*r,860*r);}
 }
 function mejaPanjang(x,y=yMeja,x0=-60,x1=W+60){
   const p=new Path2D();p.moveTo(x0,y);p.lineTo(x1,y);p.lineTo(x1+50,y+150);p.lineTo(x0-50,y+150);p.closePath();
   x.fillStyle='#7a4a2c';x.fill(p);x.save();x.clip(p);
   kuas(x,rng(70),200,[x0,y,x1-x0,160],200,6,['#3a1e0e','#b07a48'],0,.32);
   x.fillStyle=rad(x,W/2,y+40,760,[[0,'rgba(255,200,110,.34)'],[1,'rgba(30,10,10,.34)']]);
   x.fillRect(x0-60,y-10,x1-x0+120,180);x.restore();garis(x,p,10);
   kayu(x,rng(5),x0-30,y+150,x1-x0+60,54,'#4a2a18',false,50);
   // bangku panjang depan
   kayu(x,rng(6),x0+30,y+300,x1-x0-60,42,'#5f3a22',false,44);
   [-.42,.42].forEach(k=>kayu(x,rng(7),W/2+k*(x1-x0)-24,y+342,48,190,'#42260f',true,26));
 }
 function gelas(x,X,Y,s=1,uap=0,T=0,isi='#c98a4a'){
   x.save();x.translate(X,Y);x.scale(s,s);
   x.fillStyle='rgba(8,4,8,.35)';x.beginPath();x.ellipse(4,10,46,13,0,0,7);x.fill();
   const p=new Path2D('M-38,-86L38,-86L30,6Q0,16-30,6Z');
   x.fillStyle='rgba(210,230,235,.55)';x.fill(p);
   x.save();x.clip(p);x.fillStyle=isi;x.fillRect(-40,-58,80,70);x.restore();garis(x,p,7);
   x.strokeStyle='rgba(255,255,255,.65)';x.lineWidth=6;x.beginPath();x.moveTo(-24,-76);x.lineTo(-18,-8);x.stroke();
   if(uap>0){x.strokeStyle=`rgba(255,250,240,${.55*uap})`;x.lineWidth=7;x.lineCap='round';
     [-14,12].forEach((dx,i)=>{x.beginPath();x.moveTo(dx,-96);
       x.bezierCurveTo(dx-16,-140,dx+18,-168,dx+Math.sin(T*2.2+i*2)*14,-216);x.stroke();});}
   x.restore();
 }
 function foto(x,X,Y,w,h,rupa,warnaBaju='#5a4a42'){
   x.fillStyle='rgba(0,8,14,.4)';x.fillRect(X+10,Y+12,w,h);
   kayu(x,rng(X|0),X,Y,w,h,'#6b3b22',true,26);
   x.fillStyle='#c9b490';x.fillRect(X+16,Y+16,w-32,h-32);
   x.strokeStyle=OUT;x.lineWidth=5;x.strokeRect(X+16,Y+16,w-32,h-32);
   x.save();x.beginPath();x.rect(X+18,Y+18,w-36,h-36);x.clip();
   x.fillStyle='#8a7a5e';x.fillRect(X+18,Y+18,w-36,h-36);
   E.orang(x,{x:X+w/2,y:Y+h+120*(w/190),s:.34*(w/190),tokoh:{rupa,baju:{jenis:'kaos',warna:warnaBaju}},
     kepala:{blink:0,fear:.15}});
   x.restore();
 }
 function sesajen(x,X,Y,s=1,api=0,T=0,fotoRupa=null){
   x.save();x.translate(X,Y);x.scale(s,s);
   // tampah
   x.fillStyle='#a87f4c';x.strokeStyle=OUT;x.lineWidth=8;
   x.beginPath();x.ellipse(0,0,230,58,0,0,7);x.fill();x.stroke();
   x.strokeStyle='rgba(90,55,20,.55)';x.lineWidth=5;
   [-.6,-.3,0,.3,.6].forEach(k=>{x.beginPath();x.ellipse(0,0,230*Math.abs(k)+40,58*Math.abs(k)+12,0,0,7);x.stroke();});
   // kembang tujuh rupa
   const warna=['#e86a8a','#f2e3c2','#e0b04c','#c94f6d','#f7f3e8','#d97b4c','#a86ab8'];
   for(let i=0;i<26;i++){const a=i*2.4,r=40+((i*53)%150),fx=Math.cos(a)*r,fy=-16+Math.sin(a)*r*.24-((i*29)%26);
     x.fillStyle=warna[i%7];for(let k=0;k<5;k++){x.beginPath();
       x.ellipse(fx+Math.cos(k*1.256)*11,fy+Math.sin(k*1.256)*8,11,7,k*1.256,0,7);x.fill();}
     x.fillStyle='#e0b04c';x.beginPath();x.arc(fx,fy,5,0,7);x.fill();}
   // kopi hitam
   gelas(x,150,-6,.72,api>0?0:.7,T,'#1c1008');
   // foto kecil di sesajen
   if(fotoRupa)foto(x,-215,-150,120,150,fotoRupa);
   if(api>0){for(let i=0;i<7;i++){const fx=-150+i*50,fh=(190+Math.sin(T*11+i*1.7)*46)*api;
     const p=new Path2D();p.moveTo(fx-34,6);p.quadraticCurveTo(fx-40,-fh*.55,fx+Math.sin(T*9+i)*18,-fh);
     p.quadraticCurveTo(fx+42,-fh*.5,fx+34,6);p.closePath();
     x.fillStyle=i%2?'rgba(240,120,40,.88)':'rgba(250,180,60,.9)';x.fill(p);}
     x.fillStyle=rad(x,0,-120,520,[[0,`rgba(255,150,50,${.4*api})`],[1,'rgba(255,150,50,0)']]);
     x.fillRect(-520,-640,1040,760);}
   x.restore();
 }
 function duduk(x,X,tokoh,kepala,s=S,y=yMeja,lengan){
   E.orang(x,{x:X,y:y+520*s,s,tokoh,kepala,lengan});
 }
 function berdiri(x,X,tokoh,kepala,s=S*1.12,yKaki=H-190,lengan,langkah){
   E.orang(x,{x:X,y:yKaki,s,tokoh,kepala,lengan,langkah});
 }
 const bicara=(l,T)=>({open:talk(T,l.start,l.end)*.85});
 function kepalaUntuk(speaker,l,T,fear=.35,gx=0){
   return {gx,gy:.08,fear,blink:kedip(T%7,1.1,3.4,5.6),
     ...(l&&l.speaker===speaker?bicara(l,T):{})};
 }
 // barisan pembeli asing diam + perempuan bangku ujung + bangku kosong berpiring
 function barisan(x,fr,T,l,o={}){
   const n=LAND?4:3, x0=LAND?300:190, dx=LAND?330:300;
   const xUjung=LAND?1620:880;
   if(!o.kosong)for(let i=0;i<n;i++){
     const X=x0+i*dx, tokoh=o.dediUjang&&i>=n-2?(i===n-2?DEDI:UJANG):ASING[i%4];
     const menoleh=o.menoleh?{turn:-.55,gx:-.8}:{};
     duduk(x,X,tokoh,{gx:o.menoleh?-.8:0,gy:.3,fear:o.dediUjang&&i>=n-2?.1:.25,
       blink:o.menoleh?0:kedip(T%9,i*1.7+1),...menoleh},S*(o.jauh?.82:1),yMeja-(o.jauh?90:0));
     E.piring(x,X+6,yMeja+34-(o.jauh?90:0),.62,true);
     gelas(x,X+120,yMeja+40-(o.jauh?90:0),.8,.5,T);
   }
   if(o.perempuan!==false){
     const bangun=o.perempuanBerdiri?kf(T,[ [o.bangunT||0,0],[(o.bangunT||0)+2.2,1]]):0;
     duduk(x,xUjung,PEREMPUAN,{gx:o.perempuanGx??.55,gy:.12,fear:.05,blink:0,
       smile:0,...(l&&l.speaker==='PEREMPUAN'?bicara(l,T):{})},S,yMeja-bangun*300);
     E.piring(x,xUjung+4,yMeja+36,.66,true);           // piringnya utuh
     gelas(x,xUjung+128,yMeja+42,.85,1,T);              // gelas penuh mengepul
     // bangku kosong sebelahnya: piring penuh + gelas mengepul, tidak ada orang
     const xKosong=xUjung-(LAND?300:270);
     E.piring(x,xKosong,yMeja+38,.7,true);
     gelas(x,xKosong+122,yMeja+44,.9,1,T);
   }
 }
 function bgWarung(mode='malam',judul){
   return x=>{langit(x,mode);dindingWarung(x,LAND?330:560);lantai(x,LAND?820:1420);
     tenda(x,judul);lampuGantung(x,W*.3,LAND?300:520,1);lampuGantung(x,W*.72,LAND?300:520,1);};
 }
 function bgDapur(teplok=false){
   return x=>{dindingWarung(x,0,'#3a5f58');lantai(x,LAND?820:1420,'#4a3220');
     // rak piring
     [LAND?300:560,LAND?430:720].forEach(Y=>{kayu(x,rng(Y),60,Y,LAND?560:420,26,'#5f3a22',false,36);
       for(let i=0;i<(LAND?7:5);i++)E.piring(x,120+i*76,Y-8,.42,i%2===0);});
     // kompor + panci
     const kx=LAND?1420:700,ky=LAND?700:1180;
     kayu(x,rng(8),kx-190,ky,380,300,'#3c3436',true,50);
     x.fillStyle='#22262c';x.strokeStyle=OUT;x.lineWidth=8;
     x.beginPath();x.ellipse(kx,ky-70,150,44,0,0,7);x.fill();x.stroke();
     x.fillStyle='#8b949b';x.fillRect(kx-140,ky-190,280,124);x.strokeRect(kx-140,ky-190,280,124);
     x.fillStyle='rgba(255,250,240,.5)';
     [-60,40].forEach((dx,i)=>{x.strokeStyle='rgba(255,250,240,.55)';x.lineWidth=8;
       x.beginPath();x.moveTo(kx+dx,ky-210);x.bezierCurveTo(kx+dx-24,ky-280,kx+dx+28,ky-320,kx+dx,ky-390);x.stroke();});
     if(teplok){lampuGantung(x,W/2,LAND?330:600,1.15,.9);}
     else{lampuGantung(x,W*.34,LAND?300:520,1);lampuGantung(x,W*.74,LAND?300:520,1);}
   };
 }
 function bgPintuBelakang(gelap=false){
   return x=>{dindingWarung(x,0,gelap?'#1e444c':'#2a6a72');lantai(x,LAND?820:1420);
     const px=W/2-(LAND?260:240),py=LAND?250:520,pw=LAND?520:480,ph=LAND?640:900;
     kayu(x,rng(91),px-40,py-40,pw+80,44,'#5a3020',false,36);
     kayu(x,rng(92),px-40,py,44,ph,'#5a3020',true,36);
     kayu(x,rng(93),px+pw-4,py,44,ph,'#5a3020',true,36);
     kayu(x,rng(94),px,py,pw,ph,'#6a3823',true,120);
     x.strokeStyle='#2a130d';x.lineWidth=12;
     x.strokeRect(px+pw*.12,py+ph*.07,pw*.76,ph*.36);x.strokeRect(px+pw*.12,py+ph*.55,pw*.76,ph*.36);
     x.fillStyle='#d8a748';x.strokeStyle=OUT;x.lineWidth=7;
     x.beginPath();x.arc(px+pw-64,py+ph*.5,20,0,7);x.fill();x.stroke();
     // celah cahaya/bau kembang di bawah pintu
     x.fillStyle=rad(x,W/2,py+ph,420,[[0,'rgba(255,190,90,.4)'],[1,'rgba(255,190,90,0)']]);
     x.fillRect(W/2-420,py+ph-120,840,300);
     lampuGantung(x,W*.16,LAND?300:520,.9,gelap?.45:1);
   };
 }
 function bgJalan(mode='senja'){
   return x=>{langit(x,mode);
     // rumah-rumah kampung
     [[.06,.52,300],[.78,.5,340]].forEach(([fx,fy,w],i)=>{
       const X=W*fx,Y=H*fy;kayu(x,rng(i+3),X,Y,w,H*.34,'#33555c',true,60);
       const p=new Path2D();p.moveTo(X-40,Y);p.lineTo(X+w/2,Y-150);p.lineTo(X+w+40,Y);p.closePath();
       x.fillStyle='#4a2e28';x.fill(p);garis(x,p,9);
       x.fillStyle='#ffc66e';x.fillRect(X+w*.36,Y+H*.1,74,86);
       x.strokeStyle=OUT;x.lineWidth=8;x.strokeRect(X+w*.36,Y+H*.1,74,86);});
     lantai(x,LAND?800:1380,'#4c4238');
     // jalan
     const p=new Path2D();p.moveTo(W*.34,H+160);p.lineTo(W*.46,LAND?800:1380);
     p.lineTo(W*.58,LAND?800:1380);p.lineTo(W*.72,H+160);p.closePath();
     x.fillStyle='#6a5c4c';x.fill(p);kuas(x,rng(4),120,[W*.3,LAND?800:1380,W*.44,H*.3],120,6,['#4c4034','#8a7a62'],0,.3);
   };
 }
 function bgPosRonda(){
   return x=>{langit(x,'pagi');lantai(x,LAND?800:1360,'#5c5a48');
     const px=LAND?560:180,py=LAND?330:640,pw=LAND?800:720,ph=LAND?520:760;
     kayu(x,rng(21),px,py+ph*.42,pw,ph*.58,'#6a4a30',true,90);
     const p=new Path2D();p.moveTo(px-70,py+ph*.44);p.lineTo(px+pw/2,py-40);p.lineTo(px+pw+70,py+ph*.44);p.closePath();
     x.fillStyle='#7a3a2c';x.fill(p);garis(x,p,10);
     x.fillStyle='#f2e3c2';x.strokeStyle=OUT;x.lineWidth=8;
     x.beginPath();x.roundRect(px+pw/2-190,py+ph*.5,380,72,12);x.fill();x.stroke();
     x.fillStyle='#7a2e22';x.font='800 44px Nunito';x.textAlign='center';
     x.fillText('POS RONDA',px+pw/2,py+ph*.5+52);
     kayu(x,rng(22),px+40,py+ph*.72,pw-80,40,'#54371f',false,40); // bangku pos
   };
 }

 // ---------- staging per scene ----------
 // ctx: {l: baris VO aktif, fase: sub-shot, T}
 function gambarScene(sc,mid,fr,T,l,fase){
   const x=mid, f=fr;
   const xRian=LAND?330:280, xSari=LAND?560:520;
   switch(sc){
    case 1: case 4: case 7: case 8: {
      barisan(x,f,T,l,{dediUjang:sc===8,menoleh:sc===8&&fase>0});
      if(sc!==8||fase===0)berdiri(x,xRian,RIAN,kepalaUntuk('RIAN',l,T,sc===1?.55:.8,.7),S*1.14);
      else berdiri(x,xRian,RIAN,{gx:.85,gy:-.1,fear:1.15,blink:0,...(l.speaker==='RIAN'?bicara(l,T):{})},S*1.2);
      if(sc===4||sc===8)berdiri(x,xSari,SARI,kepalaUntuk('SARI',l,T,.75,.6),S*1.08);
      mejaPanjang(f);
      if(sc===8&&fase>0){ // piring jatuh
        E.piring(f,xRian+170,H-(LAND?210:330),.8,false);
        f.strokeStyle='rgba(255,240,210,.7)';f.lineWidth=6;
        for(let i=0;i<5;i++){f.beginPath();f.moveTo(xRian+110+i*30,H-(LAND?250:380));
          f.lineTo(xRian+90+i*44,H-(LAND?300:450));f.stroke();}
      }
      break;}
    case 2: { // jalan kampung, antrean wajah asing ke warung terang
      for(let i=0;i<(LAND?6:4);i++){const X=W*(.3+i*.085),Y=(LAND?900:1560)-i*8;
        berdiri(x,X,ASING[i%4],{gx:0,gy:.25,fear:.2,blink:kedip(T%9,i*1.3)},S*(1.05-i*.05),Y);}
      // warung terang di ujung jalan
      const wx=LAND?1420:640,wy=LAND?560:980;
      x.fillStyle=rad(x,wx+180,wy+160,520,[[0,'rgba(255,200,110,.55)'],[1,'rgba(255,200,110,0)']]);
      x.fillRect(wx-340,wy-360,1040,1040);
      kayu(x,rng(31),wx,wy,380,340,'#2a6a72',true,60);
      const p=new Path2D();p.moveTo(wx-50,wy);p.lineTo(wx+190,wy-170);p.lineTo(wx+430,wy);p.closePath();
      x.fillStyle='#8a4a3a';x.fill(p);garis(x,p,9);
      x.fillStyle='#ffd992';x.fillRect(wx+40,wy+60,300,190);x.strokeStyle=OUT;x.lineWidth=8;x.strokeRect(wx+40,wy+60,300,190);
      break;}
    case 3: case 11: { // dapur
      berdiri(x,LAND?760:400,DARMA,kepalaUntuk('PAK DARMA',l,T,.3,.5),S*1.16);
      berdiri(x,LAND?1130:720,RIAN,kepalaUntuk('RIAN',l,T,sc===11?.85:.5,-.55),S*1.12);
      if(sc===3)berdiri(x,LAND?420:190,SARI,kepalaUntuk('SARI',l,T,.6,.7),S*1.05);
      mejaPanjang(f,yMeja+90,LAND?240:60,LAND?1280:760);
      E.piring(f,LAND?700:380,yMeja+140,.6,true);gelas(f,LAND?900:560,yMeja+146,.8,.7,T);
      break;}
    case 5: case 10: case 13: { // ruang belakang
      if(sc===5){berdiri(x,W/2-(LAND?430:330),RIAN,kepalaUntuk('RIAN',l,T,.95,.8),S*1.18);}
      if(sc===10){berdiri(x,W/2-(LAND?520:380),RIAN,kepalaUntuk('RIAN',l,T,1.1,.7),S*1.14);
        // meja kayu + sesajen + foto-foto karyawan
        mejaPanjang(f,yMeja+70,W/2-(LAND?560:430),W/2+(LAND?560:430));
        sesajen(f,W/2+40,yMeja+120,LAND?.95:1.05,0,T,RIAN.rupa);
        foto(f,W/2-(LAND?520:400),yMeja-40,120,150,SARI.rupa);
        foto(f,W/2+(LAND?400:290),yMeja-40,120,150,DEDI.rupa);
        foto(f,W/2+(LAND?250:150),yMeja+180,110,138,UJANG.rupa);
      }
      if(sc===13){berdiri(x,W/2-(LAND?560:400),RIAN,{gx:.7,fear:1.1,blink:0,
          lengan:{ki:[.9,-.4],ka:[1.5,.2]},...(l.speaker==='RIAN'?bicara(l,T):{})},S*1.16);
        berdiri(x,W/2+(LAND?620:430),DARMA,{gx:-.7,fear:1,blink:0,
          lengan:{ki:[1.6,.3],ka:[1.2,-.5]},...(l.speaker==='PAK DARMA'?bicara(l,T):{})},S*1.14);
        mejaPanjang(f,yMeja+70,W/2-(LAND?520:400),W/2+(LAND?520:400));
        sesajen(f,W/2,yMeja+130,LAND?1.05:1.15,kf(T,[ [l.start,0],[l.start+1.6,1]]),T,RIAN.rupa);
      }
      break;}
    case 6: { // pos ronda pagi, Ujang terbaring ditutup kain, Rian + Pak Darma
      const bx=LAND?760:330,by=LAND?760:1330;
      x.fillStyle='#d8d2c2';x.strokeStyle=OUT;x.lineWidth=9;
      const p=new Path2D();p.moveTo(bx-320,by);p.quadraticCurveTo(bx-200,by-120,bx-40,by-96);
      p.quadraticCurveTo(bx+180,by-80,bx+330,by);p.closePath();x.fill(p);garis(x,p,9);
      kuas(x,rng(8),60,[bx-320,by-120,650,120],90,8,['#b8b09a','#efe9da'],.2,.3);
      berdiri(x,LAND?420:230,RIAN,kepalaUntuk('RIAN',l,T,.7,.55),S*1.12);
      berdiri(x,LAND?1500:850,DARMA,kepalaUntuk('PAK DARMA',l,T,.45,-.5),S*1.14);
      break;}
    case 9: { // kasir + foto lama Sari
      foto(x,LAND?820:330,LAND?300:560,LAND?300:330,LAND?380:420,SARI.rupa,'#4f8f8a');
      berdiri(x,LAND?520:250,RIAN,kepalaUntuk('RIAN',l,T,1,.75),S*1.16);
      berdiri(x,LAND?1400:810,SARI,kepalaUntuk('SARI',l,T,.55,-.6),S*1.1);
      mejaPanjang(f,yMeja+110,LAND?300:80,LAND?1620:1000); // meja kasir
      gelas(f,LAND?980:560,yMeja+160,.8,0,T,'#1c1008');
      break;}
    case 12: { // pintu warung malam, Bu Imas datang, perempuan berdiri
      barisan(x,f,T,l,{perempuanBerdiri:l.speaker==='PEREMPUAN'||fase>1,bangunT:l.start});
      berdiri(x,LAND?300:250,IMAS,kepalaUntuk('BU IMAS',l,T,.7,.7),S*1.12);
      berdiri(x,LAND?620:520,DARMA,kepalaUntuk('PAK DARMA',l,T,.8,-.6),S*1.14);
      mejaPanjang(f);
      break;}
    case 14: { // warung kosong senja
      barisan(x,f,T,l,{kosong:true,perempuan:false});
      berdiri(x,LAND?620:360,DARMA,kepalaUntuk('PAK DARMA',l,T,.35,.4),S*1.12);
      berdiri(x,LAND?920:600,IMAS,kepalaUntuk('BU IMAS',l,T,.4,-.3),S*1.1);
      berdiri(x,LAND?1280:850,RIAN,kepalaUntuk('RIAN',l,T,.3,-.5),S*1.12);
      mejaPanjang(f);
      break;}
    case 15: { // warung kecil Rian, twist akhir
      barisan(x,f,T,l,{kosong:fase===0,perempuan:fase>0});
      berdiri(x,xRian,RIAN,kepalaUntuk('RIAN',l,T,fase>0?1.1:.4,.75),S*1.14);
      mejaPanjang(f);
      if(fase>=2){ // sesajen + foto ibu di bawah meja kasir
        sesajen(f,LAND?760:470,H-(LAND?300:470),LAND?.8:.9,0,T,IMAS.rupa);
      }
      break;}
   }
 }
 const BG={
   1:()=>bgWarung('malam'),2:()=>bgJalan('senja'),3:()=>bgDapur(false),
   4:()=>bgWarung('malam'),5:()=>bgPintuBelakang(true),6:()=>bgPosRonda(),
   7:()=>bgWarung('malam'),8:()=>bgWarung('malam'),9:()=>bgWarung('malam'),
   10:()=>bgPintuBelakang(false),11:()=>bgDapur(true),12:()=>bgWarung('malam'),
   13:()=>bgPintuBelakang(false),14:()=>bgWarung('senja'),
   15:()=>bgWarung('malam','WARUNG RIAN'),
 };
 // shot per baris VO; baris panjang dipecah sub-shot (kamera/framing berubah)
 LINES.forEach((l,idx)=>{
   const dur=l.end-l.start, n=dur>17?3:dur>10.5?2:1;
   for(let k=0;k<n;k++){
     const mulai=(idx===0&&k===0)?0:l.start+(dur*k/n)-0.12;
     const kam=[[k%2?-30:0,0,20+k*90],[k%2?26:-18,16,170+k*110]];
     shot(mulai,BG[l.scene](),(mid,fr,t,T)=>gambarScene(l.scene,mid,fr,T,l,k),kam);
   }
 });
 // ekor: tahan shot terakhir sampai durasi habis (adegan terakhir berlaku terus)
}
