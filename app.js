const $=s=>document.querySelector(s),B=document.body;
// Nama tamu diambil dari link: ?to=Nama+Tamu
const bagianLink=location.search.slice(1).split('&').filter(x=>x&&!x.includes('=')).map(x=>{try{return decodeURIComponent(x.replace(/\+/g,' '))}catch{return x}});
const tamu=(new URLSearchParams(location.search).get('to')||(bagianLink[0]||'').replace(/[-_]+/g,' ')).replace(/\s+/g,' ').trim().slice(0,70);
if(tamu){$('#tamu').textContent=tamu;$('#nama').value=tamu}
// Susun layer pembuka
const hero=$('#hero'),ad=$('#adegan'),acak=(s=>()=>(s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0,(s>>>0)/4294967296))(7);
const N=[];
function lapis(l){const[w,h,ax,ay]=ASET[l.n],o=document.createElement('div'),im=new Image();o.className='l';im.fetchPriority='low';im.src=`aset-${l.n}.webp`;im.alt='';im.decoding='async';
  if(l.w){const g=document.createElement('div');g.className='goyang';g.style.cssText=`height:100%;transform-origin:${ax/w*100}% ${ay/h*100}%;--g:${l.w*.85}deg;--d:${(4.2+acak()*3).toFixed(2)}s;--j:${(-acak()*9).toFixed(2)}s`;g.append(im);o.append(g)}else o.append(im);
  o.style.transformOrigin=`${ax/w*100}% ${ay/h*100}%`;ad.append(o);N.push({l,o,w,h,ax,ay});return o}
LAYER.slice(0,PANEL_AT).forEach(lapis);
const pn=document.createElement('div');pn.id='panel';pn.className='l';pn.style.cssText='background:url(aset-panel-lengkung.webp) center top/100% 100%';const pp=document.createElement('div');pp.id='papan';ad.append(pp);pp.append(pn);
const jd=document.createElement('div');jd.id='judul';jd.innerHTML='<p>Undangan Pernikahan</p><p class="nm">Syarah<i>&amp;</i>Andrey</p><p>Sabtu, 15 Mei 2027</p>';pp.append(jd);
const tr=document.createElement('div');tr.id='turun';tr.innerHTML='<i></i><span>Scroll down</span>';hero.append(tr);tr.onclick=()=>keIsi();
LAYER.slice(PANEL_AT).forEach(lapis);
// kanvas karakter: di depan bunga samping, di belakang bunga tengah
const kv=document.createElement('canvas');kv.id='tekuk';kv.setAttribute('role','img');kv.setAttribute('aria-label','Ilustrasi Syarah dan Andrey');N[N.length-5].o.before(kv);
for(let i=0;i<11;i++){const k=new Image();k.src=`aset-kelopak-${i%3?1:2}.webp`;k.alt='';k.className='kel';k.style.cssText=`left:${acak()*100}%;top:0;--d:${9+acak()*8}s;--j:${-acak()*16}s;--x:${(acak()-.3)*160}px;--r:${(acak()-.5)*900}deg`;ad.append(k)}
let S=1,buka=0;
const MASUK={L:[-520,40],R:[520,40],B:[0,420],T:[0,-420],cl:[-160,0]};
function tata(){const W=hero.clientWidth,H=hero.clientHeight;S=Math.max(W/1080,H/1920);const kx=W/S/1080;
  N.forEach(q=>{const{l,o,w,h,ax,ay}=q,x=W/2+(l.x-540)*kx*S,y=H-(1920-l.y)*S;o.style.width=w*S+'px';o.style.height=h*S+'px';o.style.left=x-ax*S+'px';o.style.top=y-ay*S+'px'});
  const pw=Math.min(W*.84,860*S),pt=H*.17;Object.assign(pn.style,{width:pw+'px',left:(W-pw)/2+'px',top:pt+'px',height:H-pt+'px'});letak()}
function letak(){const y=0,G=maju01();N.forEach(({l,o})=>{const m=MASUK[l.m]||[0,0];let dx=0,dy=0,z=1;if(!buka){dx=m[0]*S*1.6;dy=m[1]*S*1.6;if(l.m=='far'){z=1.7;dy=150*S}}dy+=y*(.5-(l.d||0));if(buka){if(l.m=='L')dx-=G*70*S;else if(l.m=='R')dx+=G*70*S;else if(l.m=='far'){dy+=G*60*S;z*=1+G*.12}else if(l.m=='B')dy+=G*120*S;else if(l.m=='T')dy-=G*50*S}o.style.transform=`translate(${dx}px,${dy}px) rotate(${l.r||0}deg) scale(${(l.f?-1:1)*l.s*z},${l.s*z})`})}
tata();addEventListener('resize',tata);let tk=0;addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(()=>{tk=0;if(scrollY<innerHeight*2)letak()})},{passive:true});
$('#bukaBtn').onclick=()=>{putar();scrollTo(0,0);N.forEach(({l,o})=>o.style.transition=`transform ${l.m=='far'?4.2:2.4}s cubic-bezier(.16,.75,.2,1) ${l.t||0}s`);buka=1;B.classList.add('buka');mulaiTekuk();letak();setTimeout(pasangHias,2500);setTimeout(()=>N.forEach(({o})=>o.style.transition=''),5200)};
new IntersectionObserver(e=>hero.classList.toggle('diam',!e[0].isIntersecting)).observe(hero);
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('tampak')),{threshold:.12});document.querySelectorAll('.muncul').forEach(e=>io.observe(e));
// Hiasan bunga di tiap bagian: [bagian, aset, lebar px, posisi css, rotasi, balik]
let hiasAda=0;function pasangHias(){if(hiasAda)return;hiasAda=1;[['#ayat','ranting-emas',110,'left:-26px;bottom:20px',18],['#ayat','peoni-merah-muda',150,'left:-62px;bottom:-34px',0],['#ayat','lili-1',140,'left:36px;bottom:-54px',-8],['#ayat','ranting-hijau',120,'right:-30px;bottom:10px',-16,1],['#ayat','kembang-sepatu-1',140,'right:-56px;bottom:-34px',0],['#ayat','peoni-hijau',120,'right:44px;bottom:-60px',0],
 ['#mem','ranting-hijau',130,'left:-44px;top:240px',30],['#mem','bunga-kecil-emas',120,'left:-46px;top:330px',34],['#mem','ranting-emas',120,'right:-40px;top:800px',-30,1],['#mem','bunga-kecil-putih',130,'right:-46px;top:900px',-34],
 ['#cerita','ranting-emas',110,'right:-40px;top:-20px',-32,1],['#cerita','bunga-kecil-putih',110,'left:-48px;top:-10px',30],
 ['#doa','daun-besar',70,'right:-22px;top:20px',-60],['#doa','lili-2',130,'right:-56px;top:-14px',-20],['#doa','ranting-emas',90,'left:-34px;top:40px',38],
 ['#rsvp','peoni-putih',150,'right:-66px;top:-60px',0],['#rsvp','kembang-sepatu-2',120,'left:-58px;top:-40px',0],
 ['#hadiah','ranting-hijau',150,'left:-24px;bottom:30px',12],['#hadiah','ranting-emas',130,'left:70px;bottom:30px',10],['#hadiah','ranting-hijau',150,'right:-24px;bottom:30px',-12,1],['#hadiah','ranting-emas',130,'right:70px;bottom:30px',-10,1],['#hadiah','kuncup-lili',60,'left:46%;bottom:60px',4],['#hadiah','peoni-merah-muda',190,'left:-60px;bottom:-60px',0],['#hadiah','peoni-hijau',170,'right:-50px;bottom:-60px',0],['#hadiah','kembang-sepatu-1',160,'left:74px;bottom:-56px',-12],['#hadiah','lili-1',190,'right:62px;bottom:-60px',10],['#hadiah','peoni-putih',120,'left:42%;bottom:-50px',0]
].forEach(([s,n,w,p,r,f])=>{const[a,b,ax,ay]=ASET[n],o=document.createElement('div');o.className='hias';o.style.cssText=`${p};width:${w}px;transform:rotate(${r}deg) scaleX(${f?-1:1})`;o.innerHTML=`<img class="goyang" loading="lazy" alt="" src="aset-${n}.webp" style="height:auto;aspect-ratio:${a}/${b};transform-origin:${ax/a*100}% ${ay/b*100}%;--g:2.6deg;--d:${(4.5+acak()*3).toFixed(1)}s;--j:-${(acak()*8).toFixed(1)}s">`;$(s).append(o)});}
// Berdua: berdiri tegak, masuk dari luar layar ke pinggir, lalu tubuhnya menekuk ke tengah (seperti puppet pin)
const diamkan=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rad=Math.PI/180,mulus=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},pantul=x=>{x=Math.max(0,Math.min(1,x));const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
// uk: ukuran gambar, cx: sumbu tubuh, leher: tinggi leher (0 bawah - 1 atas), arah: 1 condong ke kanan, -1 ke kiri
const SOSOK=[{src:'aset-condong-andrey.webp?v=d29411',uk:[767,1266],tg:1010,cx:367,leher:.593,kepala:248,arah:1,badan:29,tengok:19,x:.35,dasar:12},{src:'aset-condong-syarah.webp?v=d29411',uk:[625,1173],tg:1060,cx:307,leher:.69,kepala:203,arah:-1,badan:27,tengok:19,x:.655,dasar:52}];
// gerak mengikuti gulir: 0 = halaman pertama, 1 = karakter besar di tengah
// sekali gulir langsung berpindah: karakter membesar dan bunga membuka sambil halaman bergeser
let gl0=0,gt=0,sib=0;function maju01(){return buka?gl0:0}
function gerakGulir(){if(gl0==gt)return;const lama=gl0;gl0+=(gt-gl0)*.085;if(Math.abs(gt-gl0)<.002)gl0=gt;const g=gl0,H=hero.clientHeight;letak();pp.style.transform=g?`translateY(${g*H*.2}px) scale(${1-g*.62})`:'';pp.style.opacity=1-mulus((g-.3)/.35);harap.style.opacity=mulus((g-.3)/.45);harap.firstChild.style.transform=`translateY(${(1-mulus((g-.3)/.5))*22}px)`}
function geser(ke,ms){const a=scrollY,t0=performance.now();sib=1;(function f(){const q=Math.min(1,(performance.now()-t0)/ms),e=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;scrollTo({top:a+(ke()-a)*e,behavior:'instant'});if(q<1)requestAnimationFrame(f);else setTimeout(()=>sib=0,140)})()}
const batas=()=>$('#tahan').offsetHeight;
function keIsi(){if(!buka||sib)return;gt=1;sib=1;setTimeout(()=>geser(batas,950),diamkan?0:430)}
function keAtas(){if(!buka||sib)return;sib=1;geser(()=>0,850);setTimeout(()=>gt=0,diamkan?0:380)}
{const boleh=()=>buka&&!buku.open&&!document.querySelector('dialog[open]');let y0=0;
 addEventListener('wheel',e=>{if(!boleh()||e.ctrlKey)return;if(sib)return e.preventDefault();const h=batas();if(e.deltaY>0&&scrollY<h*.6){e.preventDefault();keIsi()}else if(e.deltaY<0&&scrollY>4&&scrollY<=h+2){e.preventDefault();keAtas()}},{passive:false});
 addEventListener('touchstart',e=>{y0=e.touches[0].clientY},{passive:true});
 addEventListener('touchmove',e=>{if(!boleh()||e.touches.length>1)return;if(sib){if(e.cancelable)e.preventDefault();return}const d=y0-e.touches[0].clientY,h=batas();if(d>5&&scrollY<h*.6){if(e.cancelable)e.preventDefault();keIsi()}else if(d<-5&&scrollY>4&&scrollY<=h+2){if(e.cancelable)e.preventDefault();keAtas()}},{passive:false});
 let ly=0;addEventListener('scroll',()=>{const y=scrollY,h=batas(),turun=y>ly;ly=y;if(!boleh()||sib)return;if(turun&&!gt&&y>h*.08&&y<h)keIsi();else if(turun&&y>=h)gt=1;else if(!turun&&gt&&y<h*.86)keAtas()},{passive:true})}
const harap=$('#harap');
let tkT0=0,tkAda=1,tkGL=null;
function tulang(o,s,baris,k){// posisi dan sudut tiap ruas dari bawah ke atas
  const L=o.uk[1]*s,ds=L/baris,r=[];let x=0,y=0;for(let i=0;i<=baris;i++){const u=(i/baris*o.uk[1]-(o.uk[1]-o.tg))/o.tg,a=o.arah*rad*(o.badan*k.badan*mulus(u/(o.leher*.95))+o.tengok*k.kepala*mulus((u-o.leher+.09)/.17));r.push([x,y,a]);x+=Math.sin(a)*ds;y-=Math.cos(a)*ds}return r}
function siapTekuk(){const gl=kv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true});if(!gl)return null;const sh=(t,c)=>{const q=gl.createShader(t);gl.shaderSource(q,c);gl.compileShader(q);return q},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec4 v;uniform vec2 u;varying vec2 t;void main(){t=v.zw;gl_Position=vec4(v.x/u.x*2.-1.,1.-v.y/u.y*2.,0,1);}'));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 t;uniform sampler2D g;void main(){gl_FragColor=texture2D(g,t);}'));gl.linkProgram(p);gl.useProgram(p);
  const B0=60,K=6,ix=[];for(let i=0;i<B0;i++)for(let j=0;j<K;j++){const n=i*(K+1)+j;ix.push(n,n+1,n+K+1,n+1,n+K+2,n+K+1)}
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());const l=gl.getAttribLocation(p,'v');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,0,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  SOSOK.forEach(o=>{o.tx=null;const im=new Image();im.fetchPriority='high';im.onload=()=>{o.tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,o.tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)};im.src=o.src});
  return{gl,B0,K,n:ix.length,u:gl.getUniformLocation(p,'u'),d:new Float32Array((B0+1)*(K+1)*4)}}
tkGL=siapTekuk();
function gambarTekuk(t){const g=tkGL;if(!g)return;const{gl,B0,K,d}=g,W=hero.clientWidth,H=hero.clientHeight,dp=Math.min(2,devicePixelRatio||1);if(kv.width!=Math.round(W*dp)||kv.height!=Math.round(H*dp)){kv.width=Math.round(W*dp);kv.height=Math.round(H*dp)}gl.viewport(0,0,kv.width,kv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(g.u,W,H);
  const s=Math.min(W*.00096,H*.00049);SOSOK.forEach((o,n)=>{if(!o.tx)return;const jd=n*.18,masuk=pantul((t-jd)/1.25),q=(t-1.95-jd)/1.35,ancang=-.09*Math.sin(Math.PI*Math.max(0,Math.min(1,(t-1.6-jd)/.5))),k0=q<=0?0:pantul(q),hidup=mulus((t-3.6)/1),ay=Math.sin((t-3.6)*1.25+n)*hidup;
    const k={badan:k0+ancang+ay*.035,kepala:(q-.12<=0?0:pantul((q-.12)/.95))+ancang*.6+ay*.05},akhir=tulang(o,s,40,{badan:1,kepala:1}),kp=akhir[Math.round(40*(1-o.kepala/o.uk[1]))][0];
    const x1=W*o.x-kp,x0=o.arah>0?-o.uk[0]*s*.62:W+o.uk[0]*s*.62,bx=x0+(x1-x0)*masuk,lang=(1-Math.min(1,Math.max(0,(t-jd)/1.25))),by=H+o.dasar*s/.36+(o.uk[1]-o.tg)*s-Math.abs(Math.sin((t-jd)*8.5))*7*lang,sp=tulang(o,s,B0,k);
    const zm=1+gl0*.36,ang=gl0*H*.075;let i=0;for(let r=0;r<=B0;r++){const[px,py,a]=sp[r],ca=Math.cos(a),sa=Math.sin(a);for(let c=0;c<=K;c++){const ox=(c/K*o.uk[0]-o.cx)*s;d[i++]=W/2+(bx+px+ox*ca-W/2)*zm;d[i++]=H+(by+py+ox*sa-H)*zm-ang;d[i++]=c/K;d[i++]=1-r/B0}}
    gl.bindTexture(gl.TEXTURE_2D,o.tx);gl.bufferData(gl.ARRAY_BUFFER,d,gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_SHORT,0)})}
function mulaiTekuk(){tkT0=performance.now()+(diamkan?-9e3:5700);let sd=0;(function f(){const n=performance.now();if(tkGL&&n>tkT0-100&&!sd&&!SOSOK.every(o=>o.tx)&&n-tkT0<2e4){if(!diamkan)tkT0=n+100}else if(n>tkT0)sd=1;const t=(n-tkT0)/1e3;if(t>2)B.classList.add('condong');if(tkAda)gerakGulir();if(tkAda&&t>-.1)gambarTekuk(diamkan?9:t);requestAnimationFrame(f)})()}
new IntersectionObserver(e=>tkAda=e[0].isIntersecting).observe(hero);
// Hitung mundur
const H0=new Date('2027-05-15T09:00:00+07:00');(function h(){let s=Math.max(0,(H0-Date.now())/1e3|0);$('#hit').innerHTML=[['Hari',86400],['Jam',3600],['Menit',60],['Detik',1]].map(([n,d])=>{const v=s/d|0;s%=d;return`<div><b>${v}</b>${n}</div>`}).join('');setTimeout(h,1000)})();
// RSVP ke Google Sheets (lewat Google Form)
$('#f').onsubmit=async e=>{e.preventDefault();const b=$('#f button'),st=$('#stat'),h=$('[name=h]:checked').value;if(!DATA.form){st.textContent='RSVP belum aktif.';return}b.disabled=true;st.textContent='Mengirim…';const d=new URLSearchParams();d.set(DATA.kolom.nama,$('#nama').value.trim());d.set(DATA.kolom.pesan,$('#pesan').value.trim()||'-');d.set(DATA.kolom.hadir,h);
 try{await fetch(DATA.form,{method:'POST',mode:'no-cors',body:d});tambahSendiri($('#nama').value.trim(),h,$('#pesan').value.trim());st.textContent=h=='Hadir'?'Terima kasih! Sampai jumpa di hari bahagia kami.':'Terima kasih atas doa dan kabarnya.';$('#pesan').value='';b.textContent='Terkirim'}catch{st.textContent='Belum terkirim. Periksa internetmu, lalu coba lagi.';b.disabled=false}};
// Kartu rekening: nomor dibuka dengan kunci di link tamu (&k=...)
let kunci=new URLSearchParams(location.search).get('k')||bagianLink[1];
// tamu terdaftar: kunci dibuka lewat nama di link, tanpa kode
async function kunciTamu(){if(kunci||!tamu||!window.crypto||!crypto.subtle||typeof DAFTAR=='undefined')return;try{const u=x=>Uint8Array.from(atob(x),q=>q.charCodeAt()),n=tamu.replace(/\s*&\s*/g,' dan ').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,''),m=await crypto.subtle.importKey('raw',new TextEncoder().encode(n),'PBKDF2',false,['deriveBits']),d=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:u(DAFTAR.s),iterations:100000,hash:'SHA-256'},m,320)),w=DAFTAR.t[btoa(String.fromCharCode(...d.slice(0,8)))];if(!w)return;const c=u(w),K=await crypto.subtle.importKey('raw',d.slice(8),'AES-GCM',false,['decrypt']);kunci=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:c.slice(0,12)},K,c.slice(12)))}catch{}}
async function bukaNomor(){await kunciTamu();if(!kunci||!crypto.subtle)return[];try{const[s,i,c]=DATA.terkunci.split('.').map(x=>Uint8Array.from(atob(x),q=>q.charCodeAt())),b=await crypto.subtle.importKey('raw',new TextEncoder().encode(kunci),'PBKDF2',false,['deriveKey']),K=await crypto.subtle.deriveKey({name:'PBKDF2',salt:s,iterations:200000,hash:'SHA-256'},b,{name:'AES-GCM',length:256},false,['decrypt']);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:i},K,c)))}catch{return[]}}
bukaNomor().then(no=>DATA.rekening.forEach((nama,i)=>{const n=no[i],k=document.createElement('div');k.innerHTML='<div class="kartu"><div class="bank"><span>BANK BRI</span><span>Debit</span></div><div class="chip"></div><p class="no"></p><p class="an"></p></div><button class="salin" type="button"></button>';k.querySelector('.no').textContent=n||'•••• •• •••••• •• •';k.querySelector('.an').textContent='a.n. '+nama;const b=k.querySelector('button');b.textContent=n?'Salin Nomor':'Nomor hanya tampil di link tamu';b.disabled=!n;b.onclick=async()=>{try{await navigator.clipboard.writeText(n.replace(/\D/g,''));b.textContent='Tersalin'}catch{b.textContent=n}setTimeout(()=>b.textContent='Salin Nomor',2000)};$('#kartu').append(k)}));

// Musik latar: mulai saat "Buka Undangan" ditekan
const tm=$('#musik'),au=new Audio();let mau=0,jeda=0;
{const m=DATA.musik,j=$('#judulLagu');for(let i=0;i<4;i++){const s=document.createElement('span');s.textContent=m.judul+' · '+m.oleh;j.append(s)}
 if(m.berkas){au.src=m.berkas;au.loop=true;au.preload='none';au.volume=.7}else tm.style.display='none';au.onerror=()=>tm.style.display='none'}
function putar(){mau=1;au.play().catch(()=>{})}
function hening(){mau=0;au.pause()}
const tandai=()=>{const on=!au.paused;tm.setAttribute('aria-pressed',on);tm.setAttribute('aria-label',(on?'Jeda ':'Putar ')+DATA.musik.judul)};au.onplay=au.onpause=tandai;
tm.onclick=()=>au.paused?putar():hening();
document.addEventListener('visibilitychange',()=>{if(document.hidden){jeda=!au.paused;au.pause()}else if(jeda&&mau){jeda=0;putar()}});
// Cerita: garis waktu di halaman dan pop-up seperti presentasi
const jejak=$('#jejak'),buku=$('#buku'),pg=$('#panggung');let ke=0,siapGambar=0;
jejak.innerHTML='<i></i>';CERITA.forEach((s,i)=>{const l=document.createElement('li');l.className='muncul';l.innerHTML=`<button type="button"><img src="cerita-${s.n}-kecil.webp?v=d29411" alt="" loading="lazy" width="118" height="158"><span><small>${s.kapan}</small><b>${s.judul}</b></span></button>`;l.firstChild.onclick=()=>bukaBuku(i);jejak.append(l);io.observe(l)});
addEventListener('scroll',()=>{const r=jejak.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)jejak.style.setProperty('--maju',Math.max(0,Math.min(1,(innerHeight*.62-r.top)/r.height)))},{passive:true});
$('#garisan').innerHTML=CERITA.map(()=>'<span></span>').join('');
const JD=[[1.7,3.6],[4.3,6.1]],JC=[1.7,5,8.3,11.4];let kanvas=null,giliran=0;
function susun(){if(siapGambar)return;siapGambar=1;const kv=document.createElement('canvas');kv.id='kanvas';kv.setAttribute('aria-hidden','true');
 const bisa=!matchMedia('(prefers-reduced-motion:reduce)').matches&&typeof GERAK!='undefined'&&GERAK.siap(kv);if(bisa){kanvas=kv;kv.addEventListener('webglcontextlost',()=>{kanvas=null;kv.remove();[...pg.querySelectorAll('.latar')].forEach((m,i)=>m.src=`cerita-${CERITA[i].n}-0.webp?v=11de57`)})}
 CERITA.forEach((s,q)=>{const d=document.createElement('div');d.className='adegan'+(kanvas?' hidup':'');d.innerHTML=`<img class="latar" ${q>1?'loading="lazy" ':''}src="${kanvas?`cerita-${s.n}-0.webp?v=11de57`:`cerita-${s.n}-0.webp?v=11de57`}" alt="" style="object-position:50% ${({jarak:25,pesta:45,restu:70,menikah:33,lamaran:62,kucing:62,kenalan:80,sendiri:80})[s.n]||100}%">`+(s.dialog?`<div class="balon">${s.dialog.map((t,i)=>`<p style="--t:${(s.jd||JD)[i][0]-.25}s">“${t}”</p>`).join('')}</div>`:'')+(s.chat?`<div class="chat">${s.chat.map(([o,t],i)=>`<p class="o${o} n${i>>1}" style="--t:${JC[i]}s">${t}</p><p class="o${o} n${i>>1} tik" style="--t:${JC[i]-1.1}s"><i></i><i></i><i></i></p>`).join('')}</div>`:'');pg.append(d)});if(kanvas)pg.append(kv)}
function lihat(i){ke=i;const s=CERITA[i],gi=++giliran;[...pg.children].forEach((d,k)=>{if(d.id!='kanvas'){d.classList.toggle('kini',k==i);d.classList.remove('jalan')}});[...$('#garisan').children].forEach((g,k)=>g.className=k<i?'lewat':'');buku.style.setProperty('--lama',(s.lama||12)+'s');
  const mulai=()=>{if(gi!=giliran)return;giliran++;const g=$('#garisan').children[i];g.className='';void g.offsetWidth;g.className='kini';pg.children[i].classList.add('jalan');if(kanvas&&CERITA[i+1])setTimeout(()=>kanvas&&GERAK.muat(CERITA[i+1].n).catch(()=>{}),900)};
  if(kanvas){GERAK.main(s.n,{dialog:s.dialog&&(s.jd||JD),chat:s.chat&&s.chat.map(([o],q)=>({o,t:JC[q]}))},mulai).catch(()=>{if(ke==i)pg.children[i].querySelector('.latar').src=`cerita-${s.n}-0.webp?v=11de57`;mulai()})}else mulai();
  $('#isiKisah').innerHTML=`<p class="kapan">${s.kapan}</p><h3>${s.judul}</h3><p class="ucap">${s.teks.split(' ').map((w,k)=>`<span style="--k:${k}">${w}</span>`).join(' ')}</p>`;$('#mundur').disabled=!i;$('#maju').textContent=i==CERITA.length-1?'Selesai':'Lanjut'}
const maju=()=>ke<CERITA.length-1?lihat(ke+1):tutupBuku(),mundur=()=>ke&&lihat(ke-1);
function bukaBuku(i){susun();buku.showModal();B.style.overflow='hidden';lihat(i);history.pushState({buku:1},'')}
let menutup=0;function tutupBuku(){if(!buku.open||menutup)return;menutup=1;if(history.state&&history.state.buku)history.back();else buku.close()}
addEventListener('popstate',()=>buku.open&&buku.close());buku.onclose=()=>{giliran++;if(kanvas)GERAK.selesai();menutup=0;B.style.overflow='';[...pg.children].forEach(d=>d.classList.remove('kini','jalan'));[...$('#garisan').children].forEach(g=>g.className='')};buku.oncancel=e=>{e.preventDefault();tutupBuku()};
$('#bukaCerita').onclick=()=>bukaBuku(0);$('#tutup').onclick=tutupBuku;$('#maju').onclick=maju;$('#mundur').onclick=mundur;
$('#garisan').addEventListener('animationend',()=>maju());
// Tekan lama untuk berhenti sejenak, usap atau ketuk untuk pindah
let tx=0,tw=0;pg.onpointerdown=e=>{tx=e.clientX;tw=Date.now();buku.classList.add('tahan');if(kanvas)GERAK.tahan(1)};
const lepas=()=>{buku.classList.remove('tahan');if(kanvas)GERAK.tahan(0)};pg.onpointerup=e=>{lepas();const d=e.clientX-tx;if(Math.abs(d)>45)return d<0?maju():mundur();if(Date.now()-tw<350)e.clientX<pg.getBoundingClientRect().left+pg.clientWidth*.32?mundur():maju()};pg.onpointercancel=pg.onpointerleave=lepas;
buku.onkeydown=e=>{if(e.key=='ArrowRight'&&ke<CERITA.length-1)maju();if(e.key=='ArrowLeft')mundur()};
// Kalender: iPhone, iPad, dan Mac membuka aplikasi Kalender, yang lain ke Google Calendar
if(/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)){const k=$('#kalender');k.href='acara.ics';k.removeAttribute('target')}
// Ucapan dan doa dari para tamu
const daftar=$('#daftar'),jml=$('#jumlah');let ucapan=[],sendiri=[];try{sendiri=JSON.parse(localStorage.getItem('ucapanku')||'[]')}catch{}
function bacaCSV(t){const R=[];let b=[],s='',q=0;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){s+='"';i++}else q=0}else s+=c}else if(c=='"')q=1;else if(c==','){b.push(s);s=''}else if(c=='\n'){b.push(s.replace(/\r$/,''));R.push(b);b=[];s=''}else s+=c}if(s||b.length){b.push(s.replace(/\r$/,''));R.push(b)}return R}
function tulisUcapan(){const sama=(a,b)=>a[1].trim()==b[1].trim()&&a[2].trim()==b[2].trim(),semua=[...sendiri.filter(a=>!ucapan.some(b=>sama(a,b))),...ucapan];daftar.replaceChildren(...semua.map(([h,n,p])=>{const l=document.createElement('li'),e=document.createElement('em'),b=document.createElement('b'),m=document.createElement('p');e.textContent=/tidak|belum/i.test(h)?'Belum bisa hadir':'Hadir';if(/tidak|belum/i.test(h))e.className='tidak';b.textContent=n;m.textContent=p;l.append(e,b,m);return l}));jml.textContent=semua.length?semua.length+' ucapan':'Jadilah yang pertama mengirim doa.';daftar.hidden=!semua.length}
async function ambilUcapan(){if(!DATA.ucapan)return;try{const r=await fetch(DATA.ucapan+'&t='+Math.floor(Date.now()/6e4));if(!r.ok)throw 0;ucapan=bacaCSV(await r.text()).filter(b=>b.length>=3&&b[1].trim()&&b[2].trim()&&!/^#/.test(b[0]));tulisUcapan()}catch{if(!ucapan.length&&!sendiri.length)jml.textContent='Ucapan belum bisa dimuat. Coba lagi nanti, ya.'}}
function tambahSendiri(n,h,p){if(!p)return;sendiri.unshift([h,n,p]);sendiri=sendiri.slice(0,5);try{localStorage.setItem('ucapanku',JSON.stringify(sendiri))}catch{}tulisUcapan();daftar.scrollTop=0;setTimeout(ambilUcapan,2e4)}
let ucT=0;new IntersectionObserver(e=>{clearInterval(ucT);if(e[0].isIntersecting){ambilUcapan();ucT=setInterval(ambilUcapan,6e4)}},{rootMargin:'600px'}).observe($('#ucapan'));
// Peta: halaman hanya menampilkan kartu alamat; peta dibuka sebagai jendela, jadi gulir halaman tidak tersangkut
let petaSiap=0;const kotakPeta=$('#kotakPeta'),pesanPeta=$('#pesanPeta');
function muatPeta(){if(petaSiap)return;petaSiap=1;pesanPeta.textContent='Memuat peta…';const gagal=()=>{petaSiap=0;pesanPeta.textContent='Peta belum bisa dimuat. Tekan "Buka di Google Maps", ya.'};
  if(!$('#gayaPeta')){const c=document.createElement('link');c.id='gayaPeta';c.rel='stylesheet';c.href='maplibre-gl.css';document.head.append(c)}const s=document.createElement('script');s.src='maplibre-gl.js';s.onerror=gagal;s.onload=()=>{try{
  const[lt,bj]=DATA.lokasi,m=new maplibregl.Map({container:'peta',style:'https://tiles.openfreemap.org/styles/liberty',center:[bj,lt],zoom:15.6,dragRotate:false,pitchWithRotate:false,touchPitch:false,scrollZoom:false,attributionControl:{compact:true},locale:{'NavigationControl.ZoomIn':'Perbesar','NavigationControl.ZoomOut':'Perkecil'}});m.touchZoomRotate.disableRotation();m.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-left');window.peta=m;m.once('load',()=>pesanPeta.textContent='');setTimeout(()=>{if(pesanPeta.textContent)pesanPeta.textContent='Sinyal lambat, peta masih dimuat…'},8000);
  const p=document.createElement('div');p.innerHTML='<svg class="pin" viewBox="0 0 34 44"><path d="M17 43C17 43 32 26 32 16.5A15 15 0 0 0 2 16.5C2 26 17 43 17 43z" fill="#6a1a2c" stroke="#ecd0a0" stroke-width="2"/><circle cx="17" cy="16.5" r="5.5" fill="#ecd0a0"/></svg>';p.style.cssText='width:34px;height:44px;cursor:pointer';new maplibregl.Marker({element:p,anchor:'bottom'}).setLngLat([bj,lt]).setPopup(new maplibregl.Popup({offset:44,closeButton:false}).setHTML('Syarah &amp; Andrey<br>Gang Indah, Rantau Prapat')).addTo(m);
  $('#pusat').onclick=()=>m.easeTo({center:[bj,lt],zoom:15.6})}catch{gagal()}};document.head.append(s)}
let gulirPeta=0;
$('#cekLokasi').onclick=()=>{gulirPeta=scrollY;kotakPeta.showModal();document.documentElement.style.overflow='hidden';requestAnimationFrame(()=>{muatPeta();if(window.peta&&peta.resize){peta.resize();$('#pusat').click()}})};
const tutupPeta=()=>{if(!kotakPeta.open||kotakPeta.classList.contains('pergi'))return;kotakPeta.classList.add('pergi');setTimeout(()=>{kotakPeta.classList.remove('pergi');kotakPeta.close()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:240)};
$('#tutupPeta').onclick=tutupPeta;kotakPeta.onclick=e=>{if(e.target==kotakPeta)tutupPeta()};kotakPeta.addEventListener('close',()=>{document.documentElement.style.overflow='';scrollTo({top:gulirPeta,behavior:'instant'})});

// penutup: menyapa bergantian; diketuk = sapaan berikutnya dan hati
{const d=$('#dua'),k=d.querySelector('.kata'),K=['Datang ya!','Kami tunggu, ya!','Mohon doanya, ya!','Sampai jumpa di Rantau Prapat!'];let n=-1,jam=0,lihatD=0;
const sapa=()=>{clearTimeout(jam);k.classList.remove('ada');setTimeout(()=>{n=(n+1)%K.length;k.textContent=K[n];k.classList.add('ada')},n<0?500:280);if(lihatD)jam=setTimeout(sapa,4600)};
new IntersectionObserver(e=>{lihatD=e[0].isIntersecting;d.classList.toggle('main',lihatD);clearTimeout(jam);if(lihatD)sapa()},{threshold:.3}).observe(d);
d.onclick=()=>{sapa();for(let i=0;i<6;i++){const s=document.createElement('span');s.className='hati';s.style.cssText=`left:${14+i*13}%;animation-delay:${i*90}ms;--x:${(i%2?1:-1)*(8+i*5)}px;--r:${(i%2?1:-1)*14}deg`;s.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22"><path fill="#e2736f" d="M12 21S3 15 3 8.600A4.900 4.900 0 0 1 12 6a4.900 4.900 0 0 1 9 2.600C21 15 12 21 12 21z"/></svg>';d.append(s);setTimeout(()=>s.remove(),2400)}}}

// potret mempelai: bergerak sendiri saat ovalnya terlihat, berhenti saat lewat (hemat baterai)
if(typeof buatGerak!='undefined'&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('.bingkai').forEach(d=>{const n=d.dataset.n,b=d.querySelector('.hai'),[T,A,B]=n=='syarah'?[9.6,1.55,5.9]:[8.7,1.3,5.1];let g=null,kv=null,nyala=0,jam=0,mulai=0;
const balon=()=>{if(!nyala||!mulai)return;const u=((performance.now()-mulai)/1000)%T;b.classList.toggle('ada',u>A&&u<B)};
const siap=()=>{if(kv)return;kv=document.createElement('canvas');kv.setAttribute('aria-hidden','true');g=buatGerak();if(!g.siap(kv)){kv=null;g=0;return}kv.addEventListener('webglcontextlost',()=>{g.selesai();kv.remove();g=0;clearInterval(jam);b.classList.remove('ada')});d.querySelector('.foto').append(kv);g.muat(n).catch(()=>{})};
new IntersectionObserver(e=>{if(e[0].isIntersecting&&g===null)siap()},{rootMargin:'120% 0px'}).observe(d);
new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v==nyala)return;nyala=v;clearInterval(jam);if(v){if(g===null)siap();if(!g)return;mulai=0;g.main(n,{},()=>{mulai=performance.now();if(!nyala)return}).catch(()=>{});jam=setInterval(balon,120)}else{b.classList.remove('ada');if(g)g.selesai()}},{threshold:.45}).observe(d);d.gerak=()=>g});
