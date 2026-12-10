(() => {
 const $=id=>document.getElementById(id), screens=['start','confirm','loading','result'];let username='';
 function show(id){screens.forEach(s=>$(s).classList.toggle('active',s===id));window.scrollTo({top:0,behavior:'smooth'});}
 $('profileForm').addEventListener('submit',e=>{e.preventDefault();username=$('username').value.trim().replace(/^@+/, '');if(!/^[a-zA-Z0-9._]{1,30}$/.test(username)){ $('username').setCustomValidity('Digite um nome de usuário válido.');$('username').reportValidity();$('username').setCustomValidity('');return;} $('handle').textContent='@'+username;$('avatar').textContent=username.slice(0,1).toUpperCase();show('confirm');});
 $('backBtn').onclick=()=>show('start');$('confirmBtn').onclick=()=>{show('loading');$('progressBar').style.width='0';let n=0;const t=setInterval(()=>{n+=20;$('progressBar').style.width=n+'%';if(n>=100){clearInterval(t);$('resultHandle').textContent='@'+username;$('resultAvatar').textContent=username.slice(0,1).toUpperCase();show('result');}},360);};
 $('restart').onclick=()=>{$('username').value='';show('start');};
 const modal=$('modal');$('openInfo').onclick=()=>{modal.classList.add('open');modal.setAttribute('aria-hidden','false');};function close(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}$('closeModal').onclick=close;modal.addEventListener('click',e=>{if(e.target===modal)close();});document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 $('contactForm').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);if(!data.get('name')||!data.get('email'))return;$('formStatus').textContent='Solicitação registrada nesta demonstração. Nenhum dado foi enviado a um servidor.';e.currentTarget.reset();});
})();
