const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const screens=$$('.screen');let xp=Number(localStorage.getItem('ngulikXP')||190),name=localStorage.getItem('ngulikName')||'Ngulik Learner';
function toast(t){let el=$('#toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
function go(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));$('#bottomNav').style.display=['welcome','login','register','verify','interests'].includes(id)?'none':'flex';$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.go===id || (id==='path-detail'&&b.dataset.go==='paths') || (['new-post','discussion'].includes(id)&&b.dataset.go==='community') || (['certificates','portfolio'].includes(id)&&b.dataset.go==='profile')));window.scrollTo(0,0);history.replaceState(null,'','#'+id)}
document.addEventListener('click',e=>{let b=e.target.closest('[data-go]');if(b){e.preventDefault();go(b.dataset.go)}});
function updateUser(){$('#userName').textContent=name;$('#profileName').textContent=name;$('#xpTop').textContent=xp;$('#profileXP').textContent=xp}
updateUser();go(location.hash.slice(1)||'welcome');
$('#loginBtn').onclick=()=>{name=$('#loginEmail').value.split('@')[0]||'Ngulik Learner';localStorage.setItem('ngulikName',name);updateUser();go('home')};
$('#googleBtn').onclick=()=>{toast('Login Google hanya simulasi.');go('home')};
$('#registerBtn').onclick=()=>{let n=$('#regName').value.trim(),p=$('#regPass').value;if(!n||!$('#regEmail').value||p.length<6||p!==$('#regPass2').value){toast('Lengkapi data dan pastikan password sama (min. 6 karakter).');return}name=n;localStorage.setItem('ngulikName',name);updateUser();go('verify')};
$$('.choice').forEach(b=>b.onclick=()=>{b.classList.toggle('selected')});
$$('.chip').forEach(b=>b.onclick=()=>{b.parentElement.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));b.classList.add('active')});
let selectedAnswer=false;$$('.answer').forEach((b,i)=>b.onclick=()=>{$$('.answer').forEach(x=>x.classList.remove('correct','wrong'));b.classList.add(i===0?'correct':'wrong');selectedAnswer=i===0});
$('#submitChallenge').onclick=()=>{if(!selectedAnswer){toast('Pilih jawaban yang tepat terlebih dahulu.');return}xp+=10;localStorage.setItem('ngulikXP',xp);updateUser();go('result')};
$('#taskFile').onchange=e=>$('#fileName').textContent=e.target.files[0]?.name||'';
$('#likeVideo').onclick=()=>toast('Video ditambahkan ke daftar suka.');
$('#payBtn').onclick=()=>{toast('Pembayaran demo berhasil. Tidak ada transaksi sungguhan.');go('payment-success')};
$('#publishBtn').onclick=()=>{if(!$('#postTitle').value.trim()||!$('#postBody').value.trim()){toast('Isi judul dan konten postingan.');return}toast('Postingan demo berhasil dibuat.');go('community')};
$('#replyBtn').onclick=()=>{if(!$('#replyText').value.trim()){toast('Tulis balasan terlebih dahulu.');return}toast('Balasan demo terkirim.');$('#replyText').value=''};
$('#searchInput').oninput=e=>{$$('#searchResults .list-card').forEach(c=>c.style.display=c.textContent.toLowerCase().includes(e.target.value.toLowerCase())?'flex':'none')};
$('#downloadCert').onclick=()=>window.print();
$('#savePortfolio').onclick=()=>toast('Portofolio demo disimpan pada sesi ini.');
$('#addWork').onclick=()=>$('#portfolioFile').click();
if('serviceWorker' in navigator && location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
