const $=s=>document.querySelector(s),B=document.body;
// Nama tamu diambil dari link: ?to=Nama+Tamu
const tamu=(new URLSearchParams(location.search).get('to')||'').replace(/\s+/g,' ').trim().slice(0,70);
if(tamu){$('#tamu').textContent=tamu;$('#nama').value=tamu}
// Susun layer pembuka
const hero=$('#hero'),ad=$('#adegan'),acak=(s=>()=>(s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0,(s>>>0)/4294967296))(7);
const N=[];
function lapis(l){const[w,h,ax,ay]=ASET[l.n],o=document.createElement('div'),im=new Image();o.className='l';im.src=`aset-${l.n}.webp`;im.alt='';im.decoding='async';
  if(l.w){const g=document.createElement('div');g.className='goyang';g.style.cssText=`height:100%;transform-origin:${ax/w*100}% ${ay/h*100}%;--g:${l.w*.85}deg;--d:${(4.2+acak()*3).toFixed(2)}s;--j:${(-acak()*9).toFixed(2)}s`;g.append(im);o.append(g)}else o.append(im);
  o.style.transformOrigin=`${ax/w*100}% ${ay/h*100}%`;ad.append(o);N.push({l,o,w,h,ax,ay});return o}
LAYER.slice(0,PANEL_AT).forEach(lapis);
const pn=document.createElement('div');pn.id='panel';pn.className='l';pn.style.cssText='background:url(aset-panel-lengkung.webp) center top/100% 100%';ad.append(pn);
const jd=document.createElement('div');jd.id='judul';jd.innerHTML='<p>Undangan Pernikahan</p><p class="nm">Syarah<i>&amp;</i>Andrey</p><p>Sabtu, 15 Mei 2027</p><div id="turun"></div>';ad.append(jd);
LAYER.slice(PANEL_AT).forEach(lapis);
for(let i=0;i<11;i++){const k=new Image();k.src=`aset-kelopak-${i%3?1:2}.webp`;k.alt='';k.className='kel';k.style.cssText=`left:${acak()*100}%;top:0;--d:${9+acak()*8}s;--j:${-acak()*16}s;--x:${(acak()-.3)*160}px;--r:${(acak()-.5)*900}deg`;ad.append(k)}
let S=1,buka=0;
const MASUK={L:[-520,40],R:[520,40],B:[0,420],T:[0,-420],cl:[-160,0]};
function tata(){const W=hero.clientWidth,H=hero.clientHeight;S=Math.max(W/1080,H/1920);const kx=W/S/1080;
  N.forEach(q=>{const{l,o,w,h,ax,ay}=q,x=W/2+(l.x-540)*kx*S,y=H-(1920-l.y)*S;o.style.width=w*S+'px';o.style.height=h*S+'px';o.style.left=x-ax*S+'px';o.style.top=y-ay*S+'px'});
  const pw=Math.min(W*.84,860*S),pt=H*.17;Object.assign(pn.style,{width:pw+'px',left:(W-pw)/2+'px',top:pt+'px',height:H-pt+'px'});letak()}
function letak(){const y=Math.min(scrollY,innerHeight);N.forEach(({l,o})=>{const m=MASUK[l.m]||[0,0];let dx=0,dy=0,z=1;if(!buka){dx=m[0]*S*1.6;dy=m[1]*S*1.6;if(l.m=='far'){z=1.7;dy=150*S}}dy+=y*(.5-(l.d||0));o.style.transform=`translate(${dx}px,${dy}px) rotate(${l.r||0}deg) scale(${(l.f?-1:1)*l.s*z},${l.s*z})`})}
tata();addEventListener('resize',tata);let tk=0;addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(()=>{tk=0;if(scrollY<innerHeight*1.1)letak()})},{passive:true});
// Sampul mulai bergerak setelah gambarnya siap (paling lama 3 detik)
Promise.race([Promise.all([...document.querySelectorAll('.condong img')].map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,3000))]).then(()=>B.classList.add('mulai'));
$('#bukaBtn').onclick=()=>{putar();scrollTo(0,0);N.forEach(({l,o})=>o.style.transition=`transform ${l.m=='far'?4.2:2.4}s cubic-bezier(.16,.75,.2,1) ${l.t||0}s`);buka=1;B.classList.add('buka');letak();setTimeout(()=>N.forEach(({o})=>o.style.transition=''),5200)};
new IntersectionObserver(e=>hero.classList.toggle('diam',!e[0].isIntersecting)).observe(hero);
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('tampak')),{threshold:.12});document.querySelectorAll('.muncul').forEach(e=>io.observe(e));
// Hiasan bunga di tiap bagian: [bagian, aset, lebar px, posisi css, rotasi, balik]
[['#ayat','ranting-emas',110,'left:-26px;bottom:20px',18],['#ayat','peoni-merah-muda',150,'left:-62px;bottom:-34px',0],['#ayat','lili-1',140,'left:36px;bottom:-54px',-8],['#ayat','ranting-hijau',120,'right:-30px;bottom:10px',-16,1],['#ayat','kembang-sepatu-1',140,'right:-56px;bottom:-34px',0],['#ayat','peoni-hijau',120,'right:44px;bottom:-60px',0],
 ['#mem','ranting-hijau',130,'left:-44px;top:240px',30],['#mem','bunga-kecil-emas',120,'left:-46px;top:330px',34],['#mem','ranting-emas',120,'right:-40px;top:800px',-30,1],['#mem','bunga-kecil-putih',130,'right:-46px;top:900px',-34],
 ['#cerita','ranting-emas',110,'right:-40px;top:-20px',-32,1],['#cerita','bunga-kecil-putih',110,'left:-48px;top:-10px',30],
 ['#doa','daun-besar',70,'right:-22px;top:20px',-60],['#doa','lili-2',130,'right:-56px;top:-14px',-20],['#doa','ranting-emas',90,'left:-34px;top:40px',38],
 ['#rsvp','peoni-putih',150,'right:-66px;top:-60px',0],['#rsvp','kembang-sepatu-2',120,'left:-58px;top:-40px',0],
 ['#hadiah','ranting-hijau',150,'left:-24px;bottom:30px',12],['#hadiah','ranting-emas',130,'left:70px;bottom:30px',10],['#hadiah','ranting-hijau',150,'right:-24px;bottom:30px',-12,1],['#hadiah','ranting-emas',130,'right:70px;bottom:30px',-10,1],['#hadiah','kuncup-lili',60,'left:46%;bottom:60px',4],['#hadiah','peoni-merah-muda',190,'left:-60px;bottom:-60px',0],['#hadiah','peoni-hijau',170,'right:-50px;bottom:-60px',0],['#hadiah','kembang-sepatu-1',160,'left:74px;bottom:-56px',-12],['#hadiah','lili-1',190,'right:62px;bottom:-60px',10],['#hadiah','peoni-putih',120,'left:42%;bottom:-50px',0]
].forEach(([s,n,w,p,r,f])=>{const[a,b,ax,ay]=ASET[n],o=document.createElement('div');o.className='hias';o.style.cssText=`${p};width:${w}px;transform:rotate(${r}deg) scaleX(${f?-1:1})`;o.innerHTML=`<img class="goyang" loading="lazy" alt="" src="aset-${n}.webp" style="height:auto;aspect-ratio:${a}/${b};transform-origin:${ax/a*100}% ${ay/b*100}%;--g:2.6deg;--d:${(4.5+acak()*3).toFixed(1)}s;--j:-${(acak()*8).toFixed(1)}s">`;$(s).append(o)});
// Hitung mundur
const H0=new Date('2027-05-15T00:00:00+07:00');(function h(){let s=Math.max(0,(H0-Date.now())/1e3|0);$('#hit').innerHTML=[['Hari',86400],['Jam',3600],['Menit',60],['Detik',1]].map(([n,d])=>{const v=s/d|0;s%=d;return`<div><b>${v}</b>${n}</div>`}).join('');setTimeout(h,1000)})();
// RSVP ke Google Sheets (lewat Google Form)
$('#f').onsubmit=async e=>{e.preventDefault();const b=$('#f button'),st=$('#stat'),h=$('[name=h]:checked').value;if(!DATA.form){st.textContent='RSVP belum aktif.';return}b.disabled=true;st.textContent='Mengirim…';const d=new URLSearchParams();d.set(DATA.kolom.nama,$('#nama').value.trim());d.set(DATA.kolom.pesan,$('#pesan').value.trim()||'-');d.set(DATA.kolom.hadir,h);
 try{await fetch(DATA.form,{method:'POST',mode:'no-cors',body:d});st.textContent=h=='Hadir'?'Terima kasih! Sampai jumpa di hari bahagia kami.':'Terima kasih atas doa dan kabarnya.';$('#pesan').value='';b.textContent='Terkirim'}catch{st.textContent='Belum terkirim. Periksa internetmu, lalu coba lagi.';b.disabled=false}};
// Kartu rekening: nomor dibuka dengan kunci di link tamu (&k=...)
const kunci=new URLSearchParams(location.search).get('k');
async function bukaNomor(){if(!kunci||!crypto.subtle)return[];try{const[s,i,c]=DATA.terkunci.split('.').map(x=>Uint8Array.from(atob(x),q=>q.charCodeAt())),b=await crypto.subtle.importKey('raw',new TextEncoder().encode(kunci),'PBKDF2',false,['deriveKey']),K=await crypto.subtle.deriveKey({name:'PBKDF2',salt:s,iterations:200000,hash:'SHA-256'},b,{name:'AES-GCM',length:256},false,['decrypt']);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:i},K,c)))}catch{return[]}}
bukaNomor().then(no=>DATA.rekening.forEach((nama,i)=>{const n=no[i],k=document.createElement('div');k.innerHTML='<div class="kartu"><div class="bank"><span>BANK BRI</span><span>Debit</span></div><div class="chip"></div><p class="no"></p><p class="an"></p></div><button class="salin" type="button"></button>';k.querySelector('.no').textContent=n||'•••• •• •••••• •• •';k.querySelector('.an').textContent='a.n. '+nama;const b=k.querySelector('button');b.textContent=n?'Salin Nomor':'Nomor ada di link undanganmu';b.disabled=!n;b.onclick=async()=>{try{await navigator.clipboard.writeText(n.replace(/\D/g,''));b.textContent='Tersalin'}catch{b.textContent=n}setTimeout(()=>b.textContent='Salin Nomor',2000)};$('#kartu').append(k)}));

// Musik latar: mulai saat "Buka Undangan" ditekan
const tm=$('#musik'),au=new Audio();let mau=0,jeda=0;
{const m=DATA.musik,j=$('#judulLagu');for(let i=0;i<4;i++){const s=document.createElement('span');s.textContent=m.judul+' · '+m.oleh;j.append(s)}
 if(m.berkas){au.src=m.berkas;au.loop=true;au.preload='auto';au.volume=.7}else tm.style.display='none';au.onerror=()=>tm.style.display='none'}
function putar(){mau=1;au.play().catch(()=>{})}
function hening(){mau=0;au.pause()}
const tandai=()=>{const on=!au.paused;tm.setAttribute('aria-pressed',on);tm.setAttribute('aria-label',(on?'Jeda ':'Putar ')+DATA.musik.judul)};au.onplay=au.onpause=tandai;
tm.onclick=()=>au.paused?putar():hening();
document.addEventListener('visibilitychange',()=>{if(document.hidden){jeda=!au.paused;au.pause()}else if(jeda&&mau){jeda=0;putar()}});
// Cerita: garis waktu di halaman dan pop-up seperti presentasi
const jejak=$('#jejak'),buku=$('#buku'),pg=$('#panggung');let ke=0,siapGambar=0;
jejak.innerHTML='<i></i>';CERITA.forEach((s,i)=>{const l=document.createElement('li');l.className='muncul';l.innerHTML=`<button type="button"><img src="cerita-${s.n}-kecil.webp" alt="" loading="lazy" width="118" height="158"><span><small>${s.kapan}</small><b>${s.judul}</b></span></button>`;l.firstChild.onclick=()=>bukaBuku(i);jejak.append(l);io.observe(l)});
addEventListener('scroll',()=>{const r=jejak.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)jejak.style.setProperty('--maju',Math.max(0,Math.min(1,(innerHeight*.62-r.top)/r.height)))},{passive:true});
$('#garisan').innerHTML=CERITA.map(()=>'<span></span>').join('');
function susun(){if(siapGambar)return;siapGambar=1;CERITA.forEach(s=>{const d=document.createElement('div');d.className='adegan';d.innerHTML=`<img class="latar" src="cerita-${s.n}-0.webp" alt="">`+Array.from({length:s.g},(_,i)=>`<div class="g" style="--i:${i};position:absolute;inset:0"><div class="gy" style="--i:${i}"><img src="cerita-${s.n}-${i+1}.webp" alt=""></div></div>`).join('')+(s.dialog?`<div class="balon">${s.dialog.map(t=>`<p>“${t}”</p>`).join('')}</div>`:'');pg.append(d)})}
function lihat(i){ke=i;const s=CERITA[i];[...pg.children].forEach((d,k)=>d.classList.toggle('kini',k==i));[...$('#garisan').children].forEach((g,k)=>g.className=k<i?'lewat':'');void buku.offsetWidth;$('#garisan').children[i].className='kini';
  $('#isiKisah').innerHTML=`<p class="kapan">${s.kapan}</p><h3>${s.judul}</h3><p class="ucap">${s.teks.split(' ').map((w,k)=>`<span style="--k:${k}">${w}</span>`).join(' ')}</p>`;$('#mundur').disabled=!i;$('#maju').textContent=i==CERITA.length-1?'Selesai':'Lanjut'}
const maju=()=>ke<CERITA.length-1?lihat(ke+1):tutupBuku(),mundur=()=>ke&&lihat(ke-1);
function bukaBuku(i){susun();buku.showModal();B.style.overflow='hidden';lihat(i);history.pushState({buku:1},'')}
function tutupBuku(){if(history.state&&history.state.buku)history.back();else buku.close()}
addEventListener('popstate',()=>buku.open&&buku.close());buku.onclose=()=>{B.style.overflow='';[...pg.children].forEach(d=>d.classList.remove('kini'));[...$('#garisan').children].forEach(g=>g.className='')};buku.oncancel=e=>{e.preventDefault();tutupBuku()};
$('#bukaCerita').onclick=()=>bukaBuku(0);$('#tutup').onclick=tutupBuku;$('#maju').onclick=maju;$('#mundur').onclick=mundur;
$('#garisan').addEventListener('animationend',()=>{if(ke<CERITA.length-1)lihat(ke+1)});
// Tekan lama untuk berhenti sejenak, usap atau ketuk untuk pindah
let tx=0,tw=0;pg.onpointerdown=e=>{tx=e.clientX;tw=Date.now();buku.classList.add('tahan')};
pg.onpointerup=e=>{buku.classList.remove('tahan');const d=e.clientX-tx;if(Math.abs(d)>45)return d<0?(ke<CERITA.length-1&&maju()):mundur();if(Date.now()-tw<350)e.clientX<pg.getBoundingClientRect().left+pg.clientWidth*.32?mundur():ke<CERITA.length-1&&maju()};pg.onpointercancel=pg.onpointerleave=()=>buku.classList.remove('tahan');
buku.onkeydown=e=>{if(e.key=='ArrowRight'&&ke<CERITA.length-1)maju();if(e.key=='ArrowLeft')mundur()};
// Peta: geser dengan satu jari, cubit untuk memperbesar
addEventListener('DOMContentLoaded',()=>{if(!window.L)return;const el=$('#peta');new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();
  const m=L.map(el,{scrollWheelZoom:false}).setView(DATA.lokasi,16);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);m.attributionControl.setPrefix('');
  L.marker(DATA.lokasi,{alt:'Lokasi acara',icon:L.divIcon({className:'',iconSize:[34,44],iconAnchor:[17,43],popupAnchor:[0,-40],html:'<svg class="pin" viewBox="0 0 34 44"><path d="M17 43C17 43 32 26 32 16.500A15 15 0 0 0 2 16.500C2 26 17 43 17 43z" fill="#6a1a2c" stroke="#ecd0a0" stroke-width="2"/><circle cx="17" cy="16.500" r="5.500" fill="#ecd0a0"/></svg>'})}).addTo(m).bindPopup('Syarah &amp; Andrey<br>Gang Indah, Rantau Prapat');
  $('#pusat').onclick=()=>m.setView(DATA.lokasi,16)},{rootMargin:'400px'}).observe(el)});
