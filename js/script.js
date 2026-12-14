
(() => {
 const sportPredictorCard=[...document.querySelectorAll('.project-card')].find(card=>card.querySelector('h3')?.textContent.trim()==='SportPredictor');
 if(sportPredictorCard){
  const preview=sportPredictorCard.querySelector('.project-image');
  const previewImage=preview?.querySelector('img');
  if(preview && previewImage){
   previewImage.src='assets/Screenshot%202026-12-14%20144558.png';
   previewImage.alt='BetPredict AI match signals dashboard';
   previewImage.loading='eager';
   previewImage.style.width='100%';
   previewImage.style.height='100%';
   previewImage.style.objectFit='cover';
   previewImage.style.objectPosition='center';
   previewImage.style.display='block';
   preview.style.background='#0c0b10';
  }
  const liveLink=sportPredictorCard.querySelector('[data-link-pending="live"]');
  if(liveLink){liveLink.href='https://ndzipha-devloveper.github.io/sportbets/';liveLink.target='_blank';liveLink.rel='noopener';liveLink.removeAttribute('data-link-pending');}
 }
 const menu=document.getElementById('menuToggle'),nav=document.getElementById('navLinks');
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open);});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}));
 document.getElementById('year').textContent=new Date().getFullYear();
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduced){const host=document.getElementById('particles');for(let i=0;i<22;i++){const p=document.createElement('i');p.className='particle';p.style.left=(Math.random()*100)+'%';p.style.setProperty('--duration',(18+Math.random()*23)+'s');p.style.setProperty('--delay',(-Math.random()*35)+'s');p.style.setProperty('--drift',((Math.random()-.5)*100)+'px');p.style.width=p.style.height=(2+Math.random()*3)+'px';host.appendChild(p);}}
 if(!reduced && 'IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.12});document.querySelectorAll('[data-reveal]').forEach(el=>obs.observe(el));}
 const typed=document.getElementById('typedText');
 if(typed && !reduced){const phrases=['I am a final-year Software Engineering student.','I am a Cloud Computing enthusiast.','I build backend solutions and practical software.','I enjoy learning, solving problems and collaborating.'];let phrase=0,index=phrases[0].length,deleting=false;const tick=()=>{const current=phrases[phrase];typed.textContent=current.slice(0,index);let delay=deleting?34:62;if(!deleting&&index===current.length){deleting=true;delay=1650;}else if(deleting&&index===0){deleting=false;phrase=(phrase+1)%phrases.length;delay=350;}else index+=deleting?-1:1;window.setTimeout(tick,delay);};window.setTimeout(()=>{index=0;tick();},1600);}
})();
