/* == personal.js == */
(() => {
  'use strict';
  document.documentElement.classList.add('has-js');
  const $ = (s,r=document) => r.querySelector(s);
  const $$ = (s,r=document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const menu = $('.ms-mobile-menu');
  const resources = $('.ms-resources');
  $$('.ms-mobile-menu a,.ms-resources a').forEach(a => a.addEventListener('click', () => { menu.open=false; resources.open=false; }));
  document.addEventListener('pointerdown', event => {
    [menu,resources].forEach(d => { if(d.open&&!d.contains(event.target)) d.open=false; });
  });
  document.addEventListener('keydown', event => {
    if(event.key!=='Escape') return;
    [menu,resources].forEach(d => { if(d.open){d.open=false;$('summary',d).focus();} });
  });
  const rail=$('.ms-project-rail'),prev=$('[data-project-prev]'),next=$('[data-project-next]');
  const moveProjects=direction=>rail.scrollBy({left:direction*($('.ms-project-card',rail).getBoundingClientRect().width+24),behavior:reduced.matches?'auto':'smooth'});
  prev&&prev.addEventListener('click',()=>moveProjects(-1));next&&next.addEventListener('click',()=>moveProjects(1));
  const railState=()=>{if(prev)prev.disabled=rail.scrollLeft<4;if(next)next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-4;};
  rail.addEventListener('scroll',railState,{passive:true});window.addEventListener('resize',railState);railState();
  const dialog=$('.ms-search-dialog'),search=$('#portfolio-search'),results=$('.ms-search-results');
  const index=[{label:'Download resume',href:$('a[download]').getAttribute('href'),download:true}];
  $$('main h2,main h3,.ms-skill summary').forEach((heading,i)=>{
    if(!heading.id)heading.id='search-target-'+i;
    if(heading.closest('[data-company-back]'))return;
    const host=heading.closest('.ms-project-card,.ms-skill,[data-experience],section');
    index.push({label:heading.textContent.trim(),href:'#'+heading.id,keywords:host.textContent.toLowerCase()});
  });
  index.push({label:'Contact Muhammad Shahab',href:'#site-footer'});
  let searchTrigger;
  const renderSearch=()=>{
    const query=search.value.trim().toLowerCase();results.replaceChildren();
    const matches=index.filter(item=>!query||(item.label+' '+(item.keywords||'')).toLowerCase().includes(query)).slice(0,20);
    matches.forEach(item=>{
      const a=document.createElement('a');a.textContent=item.label;a.href=item.href;
      if(item.download)a.download='';
      a.addEventListener('click',()=>{
        dialog.close();
        if(item.href.startsWith('#')){
          const target=document.getElementById(item.href.slice(1));
          const company=target.closest('[data-experience]');
          if(company&&company.classList.contains('is-flipped'))company.dispatchEvent(new CustomEvent('show-responsibilities'));
          const details=target.closest('details');if(details)details.open=true;
          target.tabIndex=-1;
          requestAnimationFrame(()=>{target.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'});target.focus({preventScroll:true});});
        }
      });
      results.append(a);
    });
    $('.ms-search-empty').hidden=matches.length>0;
  };
  const openSearch=trigger=>{menu.open=false;resources.open=false;searchTrigger=trigger;search.value='';renderSearch();dialog.showModal();search.focus();};
  $$('[data-open-search]').forEach(b=>b.addEventListener('click',()=>openSearch(b)));
  search.addEventListener('input',renderSearch);
  search.addEventListener('keydown',event=>{if(event.key==='ArrowDown'&&$('a',results)){event.preventDefault();$('a',results).focus();}});
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{if(searchTrigger){const target=searchTrigger.getClientRects().length?searchTrigger:$('summary',menu);target.focus({preventScroll:true});}});
  document.addEventListener('keydown',event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();if(!dialog.open)openSearch($('[data-open-search]'));}});
  $('[data-copy-email]').addEventListener('click',async()=>{
    const status=$('[data-copy-feedback]');
    status.textContent='Copying email…';
    try{const copied=await Promise.race([navigator.clipboard.writeText('muhammadshahabpmp@gmail.com').then(()=>true),new Promise(resolve=>setTimeout(()=>resolve(false),1800))]);status.textContent=copied?'Email copied.':'Email: muhammadshahabpmp@gmail.com';}
    catch{status.textContent='Email: muhammadshahabpmp@gmail.com';}
  });
  const motion=$('[data-motion-region]'),motionButton=$('[data-motion-toggle]');
  if(motionButton)motionButton.addEventListener('click',()=>{
    const paused=motion.classList.toggle('is-paused');motionButton.setAttribute('aria-pressed',String(paused));motionButton.querySelector('[data-motion-label]').textContent=paused?'Resume motion':'Pause motion';
  });
  if('IntersectionObserver'in window){
    if(motion)new IntersectionObserver(entries=>entries.forEach(entry=>motion.classList.toggle('is-playing',entry.isIntersecting&&!reduced.matches))).observe(motion);
    const navLinks=[];
    new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(!entry.isIntersecting)return;navLinks.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});});
    },{rootMargin:'-15% 0px -65% 0px'}).observe($('#experiences'));
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}),{rootMargin:'-15% 0px -65% 0px'});
    $$('#recent-work,#beyond-work,#blog').forEach(section=>observer.observe(section));
  }
  reduced.addEventListener('change',()=>{if(motion&&reduced.matches)motion.classList.remove('is-playing');});
})();
;
/* == original-motion.js == */
/* Motion reconstructed from the supplied reference's public component code; no original hydration or analytics. */
(() => {
  'use strict';
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const hero=$('.ms-hero'),roleBox=$('.ms-roles'),roles=$$('[data-role]');
  document.documentElement.classList.add('motion-ready');
  if(!reduced.matches){
    /* Intro: the compass logo arrives in front, its needle swings and settles, then the screen zooms into it and the site opens. */
    const loader=document.createElement('div');loader.className='ms-reference-loader';loader.setAttribute('aria-hidden','true');
    const stage=document.createElement('div');stage.className='ms-loader-stage';
    const source=$('.ms-brand .ms-navigator');
    if(source){const logo=source.cloneNode(true);logo.removeAttribute('width');logo.removeAttribute('height');logo.classList.add('ms-loader-logo');stage.append(logo);}
    const label=document.createElement('span');label.className='ms-loader-name';
    label.innerHTML='<span class="ms-loader-first">MUHAMMAD</span> <span class="ms-loader-last">SHAHAB</span>';
    stage.append(label);loader.append(stage);document.body.append(loader);
    document.documentElement.classList.add('ms-intro-running');
    setTimeout(()=>loader.classList.add('is-zoom'),2000);
    setTimeout(()=>{loader.remove();document.documentElement.classList.remove('ms-intro-running');},2900);
  }
  const sequence=[0,1];
  let position=0,heroVisible=true,roleHover=false,roleFocus=false,roleInterval,lastSwipe=0;
  roles.forEach(b=>{const inner=document.createElement('span');inner.className='ms-role-inner';while(b.firstChild)inner.append(b.firstChild);b.append(inner);});
  const selectRole=(next,direction='next',focus=false)=>{
    position=(next+sequence.length)%sequence.length;const active=sequence[position];
    roleBox.classList.toggle('is-previous',direction==='previous');
    const leaving=roles.find(b=>b.classList.contains('is-selected')&&Number(b.dataset.role)!==active);
    roles.forEach(b=>{const yes=Number(b.dataset.role)===active;b.classList.toggle('is-leaving',b===leaving);b.classList.toggle('is-selected',yes);b.setAttribute('aria-pressed',String(yes));b.tabIndex=yes?0:-1;
      const inner=$('.ms-role-inner',b);inner.style.animation='none';void inner.offsetWidth;inner.style.animation='';
    });
    if(focus)roles.find(b=>Number(b.dataset.role)===active).focus({preventScroll:true});
  };
  const cycle=(direction=1,focus=false)=>selectRole(position+direction,direction<0?'previous':'next',focus);
  roles.forEach(b=>b.addEventListener('click',()=>{
    if(performance.now()-lastSwipe<400)return;
    const next=sequence.indexOf(Number(b.dataset.role));if(next===position)cycle(1,true);else selectRole(next,next<position?'previous':'next',true);
  }));
  roleBox.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();cycle(e.key==='ArrowRight'?1:-1,true);}});
  roleBox.addEventListener('mouseenter',()=>roleHover=true);roleBox.addEventListener('mouseleave',()=>roleHover=false);
  roleBox.addEventListener('focusin',()=>roleFocus=true);roleBox.addEventListener('focusout',()=>setTimeout(()=>roleFocus=roleBox.contains(document.activeElement),0));
  let swipeStart;
  roleBox.addEventListener('pointerdown',e=>swipeStart={x:e.clientX,y:e.clientY});
  window.addEventListener('pointerup',e=>{if(!swipeStart)return;const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;swipeStart=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5){lastSwipe=performance.now();cycle(dx<0?1:-1);}});
  selectRole(0);
  roleInterval=setInterval(()=>{if(heroVisible&&!document.hidden&&!reduced.matches&&!roleHover&&!roleFocus)cycle();},3000);
  /* Hero "Daily in" row: every tool from the Tools section, four at a time, dropping in from the top every 3 seconds. Clean, tile-free logos for the hero. */
  const toolRow=$('.ms-hero-tools-set');
  if(toolRow){
    const clean={'ClickUp':'assets/own/tool-icons/clean/clickup.svg','SuiteCRM':'assets/own/tool-icons/clean/suitecrm.svg','Vapi':'assets/own/tool-icons/clean/vapi.svg','Retell':'assets/own/tool-icons/clean/retell.svg'};
    const light=new Set(['GitHub','Notion']);
    // empty space built into some logo files (px each side at 20px), trimmed so every gap is exactly the same
    const trim={'Jenkins':[3.9,3.9],'MS Office':[3.7,3.3],'Power BI':[2.5,2.5],'ClickUp':[2,2],'Azure DevOps':[1.1,1.1],'n8n':[.7,.7],'Retell':[.7,.7],'Notion':[0,.8],'HubSpot':[.4,.4]};
    const tools=$$('.ms-tool-badge').map(b=>{const name=b.textContent.trim();return {name,src:clean[name]||$('img',b).getAttribute('src')};});
    const slots=$$('.ms-hero-tool',toolRow);let start=0;
    const fill=(slot,tool)=>{const img=$('img',slot);img.src=tool.src;img.classList.toggle('is-light',light.has(tool.name));const t=trim[tool.name]||[0,0];img.style.margin=`0 ${-t[1]}px 0 ${-t[0]}px`;$('b',slot).textContent=tool.name;};
    tools.forEach(t=>{const pre=new Image();pre.src=t.src;});
    const label=$('.ms-hero-tools-label');
    const show=animate=>{
      const fillAll=()=>slots.forEach((slot,k)=>fill(slot,tools[(start+k)%tools.length]));
      if(!animate){fillAll();return;}
      slots.forEach(slot=>{slot.style.animationDelay='0ms';slot.classList.remove('is-in');slot.classList.add('is-out');});
      setTimeout(()=>{
        const before=label.getBoundingClientRect().left;fillAll();
        const shift=before-label.getBoundingClientRect().left;
        if(shift){label.style.transition='none';label.style.transform=`translateX(${shift}px)`;void label.offsetWidth;label.style.transition='transform .45s cubic-bezier(.22,1,.36,1)';label.style.transform='';}
        slots.forEach((slot,k)=>{slot.classList.remove('is-out');slot.style.animationDelay=k*70+'ms';void slot.offsetWidth;slot.classList.add('is-in');});
      },300);
    };
    show(false);
    setInterval(()=>{if(heroVisible&&!document.hidden&&!reduced.matches){start=(start+slots.length)%tools.length;show(true);}},3000);
  }
  const heroAction=$('.ms-hero .ms-button');
  const actionText=[...heroAction.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE).map(n=>n.textContent).join('').trim();
  [...heroAction.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE).forEach(n=>n.remove());
  const roll=document.createElement('span');roll.className='ms-cta-roll';
  const primaryLabel=document.createElement('span');primaryLabel.textContent=actionText;
  const repeatedLabel=document.createElement('span');repeatedLabel.textContent=actionText;repeatedLabel.setAttribute('aria-hidden','true');roll.append(primaryLabel,repeatedLabel);heroAction.append(roll);
  // Eyes: same radius clamp, 0.18 interpolation, blink window and idle states as the reference.
  const eyes=$('[data-eyes]'),eyeNodes=$$('.ms-eye',eyes),pupils=$$('.ms-pupil',eyes);
  const target=[{x:0,y:0},{x:0,y:0}],current=[{x:0,y:0},{x:0,y:0}];
  let lastActivity=Date.now(),raf=0,expression=0,expressionTimeout;
  const renderEyes=()=>{
    raf=0;if(!heroVisible||reduced.matches||document.hidden)return;
    let moving=false;
    pupils.forEach((p,i)=>{current[i].x+=(target[i].x-current[i].x)*.18;current[i].y+=(target[i].y-current[i].y)*.18;p.style.transform=`translate3d(${current[i].x.toFixed(2)}px,${current[i].y.toFixed(2)}px,0)`;if(Math.abs(current[i].x-target[i].x)+Math.abs(current[i].y-target[i].y)>.08)moving=true;});
    if(moving)raf=requestAnimationFrame(renderEyes);
  };
  const queueEyes=()=>{if(!raf)raf=requestAnimationFrame(renderEyes);};
  const wakeEyes=()=>{lastActivity=Date.now();if(eyes.classList.contains('is-sleeping')){eyes.classList.remove('is-sleeping');eyes.classList.add('is-waking');setTimeout(()=>eyes.classList.remove('is-waking'),350);}};
  const lookAt=(x,y)=>{
    if(reduced.matches||!heroVisible)return;wakeEyes();
    eyeNodes.forEach((eye,i)=>{const r=eye.getBoundingClientRect(),dx=x-r.left-r.width/2,dy=y-r.top-r.height/2,angle=Math.atan2(dy,dx),distance=Math.min(.14*Math.hypot(dx,dy),.36*r.width/2);target[i].x=Math.cos(angle)*distance;target[i].y=Math.sin(angle)*distance;});queueEyes();
  };
  window.addEventListener('pointermove',e=>lookAt(e.clientX,e.clientY),{passive:true});
  window.addEventListener('touchmove',e=>{if(e.touches[0])lookAt(e.touches[0].clientX,e.touches[0].clientY);},{passive:true});
  const expressEyes=()=>{
    if(reduced.matches)return;
    if(eyes.classList.contains('is-sleeping')){wakeEyes();return;}
    wakeEyes();clearTimeout(expressionTimeout);eyes.classList.remove('is-winking','is-surprised');eyes.classList.add(expression++%2?'is-surprised':'is-winking');
    expressionTimeout=setTimeout(()=>eyes.classList.remove('is-winking','is-surprised'),700);
  };
  eyes.addEventListener('click',expressEyes);eyes.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();expressEyes();}});
  const scheduleBlink=()=>setTimeout(()=>{if(heroVisible&&!document.hidden&&!reduced.matches&&!eyes.classList.contains('is-sleeping')){eyes.classList.add('is-blinking');setTimeout(()=>eyes.classList.remove('is-blinking'),140);}scheduleBlink();},3500+Math.random()*4000);
  scheduleBlink();
  setInterval(()=>{
    if(!heroVisible||document.hidden||reduced.matches)return;
    const idle=Date.now()-lastActivity;
    if(idle>=8000){eyes.classList.add('is-sleeping');target.forEach(p=>{p.x=0;p.y=28;});queueEyes();}
    else if(idle>=3000){const positions=[[-22,-6],[22,-6],[0,-24],[-14,-16],[14,-16],[0,0]],point=positions[Math.floor(Math.random()*positions.length)];target.forEach(p=>{p.x=point[0];p.y=point[1];});queueEyes();}
  },1000);
  // Seamless original project motion reuses the real cards, so every visible contribution control remains usable.
  const rail=$('.ms-project-rail'),realCards=$$('[data-project-real]',rail),pauseProjects=$('[data-project-pause]');
  let projectVisible=false,projectHover=false,projectPaused=false,projectFrame=0,projectLast=0,projectManualUntil=0,projectPosition=rail.scrollLeft;
  const projectTick=time=>{
    if(!projectVisible||reduced.matches||document.hidden){projectFrame=0;projectLast=0;return;}
    const delta=projectLast?Math.min(time-projectLast,40):0;projectLast=time;
    if(!projectHover&&!projectPaused&&!rail.contains(document.activeElement)&&!$('details[open]',rail)&&performance.now()>projectManualUntil){
      const loop=realCards.reduce((n,card)=>n+card.getBoundingClientRect().width+24,0);
      projectPosition+=delta*loop/35000;
      let first=rail.querySelector('[data-project-real]'),stride=first.getBoundingClientRect().width+24;
      while(projectPosition>=stride){rail.append(first);projectPosition-=stride;first=rail.querySelector('[data-project-real]');stride=first.getBoundingClientRect().width+24;}
      rail.scrollLeft=projectPosition;
    }else{projectPosition=rail.scrollLeft;}
    projectFrame=requestAnimationFrame(projectTick);
  };
  const startProjects=()=>{if(!projectFrame&&projectVisible&&!reduced.matches)projectFrame=requestAnimationFrame(projectTick);};
  rail.addEventListener('mouseenter',()=>projectHover=true);rail.addEventListener('mouseleave',()=>projectHover=false);
  rail.addEventListener('pointerdown',()=>projectManualUntil=performance.now()+6000);
  rail.addEventListener('wheel',()=>projectManualUntil=performance.now()+6000,{passive:true});
  rail.addEventListener('toggle',event=>{if(event.target.matches('details')&&event.target.open){const card=event.target.closest('[data-project-real]');if(card)card.scrollIntoView({block:'nearest',inline:'center',behavior:reduced.matches?'auto':'smooth'});}},true);

  $$('[data-project-prev],[data-project-next]').forEach(b=>b.addEventListener('click',()=>projectManualUntil=performance.now()+6000));
  pauseProjects&&pauseProjects.addEventListener('click',()=>{projectPaused=!projectPaused;if(!projectPaused){projectManualUntil=0;projectPosition=rail.scrollLeft;}pauseProjects.setAttribute('aria-pressed',String(projectPaused));pauseProjects.textContent=projectPaused?'Resume projects':'Pause projects';});
  if('IntersectionObserver'in window){
    new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;if(heroVisible)queueEyes();}).observe(hero);
    new IntersectionObserver(entries=>{projectVisible=entries[0].isIntersecting;startProjects();}).observe(rail);
  }
  // Original reference tool-icon drop: desktop entrance and name-click replay.
  const surprise=$('.ms-name-surprise');let stickerLayer,lastDrop=-Infinity;
  const stickerIcons=['ai','antigravity','chatgpt','clickup','cloude','consultancy-icon','content-icon','creative-and-brand-icon','doc','figma','github','google-meet','grammarly','mail','notion','pinterest','ps','slack','vscode'];
  const dropIcons=()=>{
    return; /* falling-icons easter egg removed: its unrelated brand icons are no longer shipped */
    if(reduced.matches||performance.now()-lastDrop<1000)return;
    lastDrop=performance.now();if(stickerLayer)stickerLayer.remove();
    stickerLayer=document.createElement('div');stickerLayer.className='ms-sticker-layer';stickerLayer.setAttribute('aria-hidden','true');
    const shuffled=[...stickerIcons];
    for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
    const spread=86/shuffled.length;
    shuffled.forEach((name,i)=>{
      const image=document.createElement('img');image.className='ms-falling-sticker';image.alt='';image.src=`assets/images/easteregg/${document.documentElement.dataset.theme==='light'?'light':'dark'}/${name}.svg?v=2`;
      const size=56+Math.floor(Math.random()*24);
      image.style.cssText=`left:${Math.max(5,Math.min(93,6+i*spread+.9*spread*(Math.random()-.5)))}%;width:${size}px;height:${size}px;--fall-duration:${2.3+Math.random()}s;--fall-delay:${Math.random()*.5}s;--sway:${(Math.random()-.5)*120}px;--rotate:${(Math.random()-.5)*60}deg`;
      stickerLayer.append(image);
    });
    document.body.append(stickerLayer);const layer=stickerLayer;setTimeout(()=>layer.remove(),4200);
  };
  surprise.addEventListener('click',dropIcons);
  window.addEventListener('trigger-emoji-drop',dropIcons);
  const resources=$('.ms-resources');let resourceTimer;
  resources.addEventListener('mouseenter',()=>{clearTimeout(resourceTimer);if(matchMedia('(hover:hover)').matches)resources.open=true;});
  resources.addEventListener('mouseleave',()=>{resourceTimer=setTimeout(()=>{if(!resources.contains(document.activeElement))resources.open=false;},160);});
  const copyButton=$('[data-copy-email]'),copyStatus=$('[data-copy-feedback]'),copyLabel=$('span',copyButton),copyIcon=$('svg',copyButton),originalIcon=copyIcon.innerHTML;let copyTimer;
  new MutationObserver(()=>{
    if(copyStatus.textContent!=='Email copied.')return;
    clearTimeout(copyTimer);copyLabel.textContent='Copied!';copyButton.classList.add('is-copied');copyIcon.innerHTML='<path d="M5 12l4 4L19 6"/>';
    copyTimer=setTimeout(()=>{copyLabel.textContent='Copy Email';copyButton.classList.remove('is-copied');copyIcon.innerHTML=originalIcon;},2000);
  }).observe(copyStatus,{childList:true,characterData:true,subtree:true});
  window.addEventListener('scroll',()=>$('.ms-header').classList.toggle('is-scrolled',scrollY>15),{passive:true});
  reduced.addEventListener('change',()=>{
    if(reduced.matches){if(raf)cancelAnimationFrame(raf);raf=0;if(projectFrame)cancelAnimationFrame(projectFrame);projectFrame=0;eyes.classList.remove('is-sleeping','is-winking','is-surprised','is-blinking');pupils.forEach(p=>p.style.transform='none');if(stickerLayer)stickerLayer.remove();}
    else{startProjects();queueEyes();}
  });
})();
;
/* == academic.js == */
/* Staggered credential entrance. Content remains visible without JavaScript. */
(() => {
 document.querySelectorAll('#academic,#certifications').forEach(section=>{
 const items=[...section.querySelectorAll('[data-credential-reveal]')];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches||!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
 },{threshold:.12});
 section.classList.add('ms-academic-motion');
 items.forEach(item=>observer.observe(item));
 section.addEventListener('focusin',event=>{
  const item=event.target.closest('[data-credential-reveal]');
  if(item){item.classList.add('is-visible');observer.unobserve(item);}
 });
 reduced.addEventListener('change',()=>{
  if(reduced.matches){observer.disconnect();items.forEach(item=>item.classList.add('is-visible'));}
 });
 });
})();
;
/* == navigator-brand.js == */
/* Restore the old navigator needle's scroll direction and hover response. */
(() => {
 const logo=document.querySelector('.ms-brand .ms-navigator');
 if(!logo)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let queued=false;
 const update=()=>{
  queued=false;
  const range=document.documentElement.scrollHeight-innerHeight;
  logo.style.setProperty('--navigator-turn',reduced.matches?'0deg':(range>0?scrollY/range*360:0).toFixed(2)+'deg');
 };
 addEventListener('scroll',()=>{
  if(!queued&&!reduced.matches){queued=true;requestAnimationFrame(update);}
 },{passive:true});
 addEventListener('resize',update,{passive:true});
 reduced.addEventListener('change',update);
 update();
})();
;
/* == skills.js == */
/* Turn each skill's comma list into chips so the open row can animate them in. */
(() => {
 document.querySelectorAll('.ms-skill').forEach(row=>{
  const p=row.querySelector(':scope>p');
  if(!p||row.querySelector('.ms-skill-chips'))return;
  const parts=p.textContent.split(/,\s*(?![^()]*\))/).map(s=>s.trim()).filter(Boolean);
  if(parts.length<2)return;
  const ul=document.createElement('ul');ul.className='ms-skill-chips';
  ul.setAttribute('aria-label',row.querySelector('summary').textContent);
  parts.forEach((t,i)=>{const li=document.createElement('li');li.className='ms-gooey-action';li.textContent=t;li.style.setProperty('--i',i);ul.appendChild(li);});
  p.replaceWith(ul);
 });
})();
;
/* == gooey.js == */
/* Give every green button the same water-drop hover, whichever part of the page it is in. */
(() => {
 const GREENS=[[0,181,255],[0,152,224]];
 const isGreen=bg=>{
  const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(bg);
  if(!m||(m[4]!==undefined&&parseFloat(m[4])<.9))return false;
  return GREENS.some(g=>Math.abs(g[0]-m[1])<14&&Math.abs(g[1]-m[2])<14&&Math.abs(g[2]-m[3])<14);
 };
 const SELECTOR='main *,footer *,header *';
 /* Menu links and the expand/collapse rows are buttons too: give them the same animation. */
 const adopt=()=>document.querySelectorAll('.ms-resources a,.ms-mobile-menu a,.ms-search-dialog a').forEach(el=>el.classList.add('ms-gooey-action'));
 const HEADER='.ms-resume,.ms-search-button,.ms-mobile-search,.ms-desktop-nav a,.ms-resources>summary';
 const scan=()=>{
  adopt();
  /* Labels and chips that cannot be clicked are plain: no button animation. */
  document.querySelectorAll('.ms-gooey-action').forEach(el=>{if(/^(LI|P|SPAN)$/.test(el.tagName)&&!el.classList.contains('ms-gooey-icon'))el.classList.remove('ms-gooey-action','ms-btn59');});
  document.querySelectorAll('.ms-foundation-dates').forEach(el=>el.classList.remove('ms-gooey-action','ms-btn59'));
  document.querySelectorAll(SELECTOR).forEach(el=>{
   if(el.closest('.ms-foundation-dates'))return;
   if(!/^(A|BUTTON|SUMMARY|DETAILS)$/.test(el.tagName))return;
   if(el.classList.contains('ms-gooey-action')||el.closest('dialog'))return;
   if(el.classList.contains('ms-name-surprise')||el.tagName==='SVG'||el.tagName==='svg'||el.tagName==='IMG'||el.tagName==='path')return;
   if(el.children.length>5||el.offsetWidth>700)return;
   if(isGreen(getComputedStyle(el).backgroundColor))el.classList.add('ms-gooey-action');
  });
  markGreen();
 };
 /* Remember which buttons are green at rest; they take the shared gradient (hover colours do not count). */
 const markGreen=()=>document.querySelectorAll('.ms-gooey-action:not(.ms-btn59)').forEach(el=>{if(!el.matches(':hover')&&!el.matches(HEADER)&&isGreen(getComputedStyle(el).backgroundColor))el.classList.add('ms-btn59');});
 /* Picture-only green circles (How I Work icons) get a round wrapper that can carry the effect. */
 const wrapIcons=()=>document.querySelectorAll('.ms-process-card .shrink-0>img').forEach(img=>{
  if(img.parentElement.classList.contains('ms-gooey-icon'))return;
  const w=document.createElement('span');w.className='ms-gooey-icon ms-gooey-action';
  img.replaceWith(w);w.appendChild(img);
 });
 wrapIcons();scan();
 /* Header buttons stay dark; a nav button turns blue when it is clicked or its section is on screen. */
 document.querySelectorAll('.ms-desktop-nav>a').forEach(a=>a.addEventListener('click',()=>{document.querySelectorAll('.ms-desktop-nav>a').forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','location');}));
 /* The header button for the section in view is blue; sections without a button leave all of them dark. */
 const SECTIONS=[['#top','#top'],['#experiences','#experiences'],['#recent-work','#recent-work'],['#capabilities','#capabilities'],['#tools','#tools'],['#certifications','#certifications'],['#academic','#academic'],['#languages','#languages'],['#philosophy',null],['#services',null],['#blog','#blog'],['footer',null]];
 let navPending=false;
 const updateNav=()=>{
  navPending=false;
  const line=innerHeight*.35;let active=null;
  SECTIONS.forEach(([sel,href])=>{const el=document.querySelector(sel);if(!el||el.getBoundingClientRect().top>line)return;if(sel==='footer'){const blog=document.querySelector('#blog');if(active==='#blog'&&blog&&blog.getBoundingClientRect().bottom>line)return;}active=href;});
  /* The tools block lives inside the skills section: it only counts while it is actually on screen. */
  const tools=document.querySelector('#tools');if(active==='#tools'&&tools&&tools.getBoundingClientRect().bottom<line)active='#capabilities';
  document.querySelectorAll('.ms-desktop-nav>a').forEach(x=>{if(active&&x.getAttribute('href')===active)x.setAttribute('aria-current','location');else x.removeAttribute('aria-current');});
  /* Sections that live in the Resources dropdown light up the Resources button and their own link. */
  const inMenu=document.querySelectorAll('.ms-resources a'),menuHit=[...inMenu].some(x=>x.getAttribute('href')===active);
  inMenu.forEach(x=>{if(x.getAttribute('href')===active)x.setAttribute('aria-current','location');else x.removeAttribute('aria-current');});
  const sum=document.querySelector('.ms-resources>summary');if(sum){if(menuHit)sum.setAttribute('aria-current','location');else sum.removeAttribute('aria-current');}
 };
 const scheduleNav=()=>{if(!navPending){navPending=true;requestAnimationFrame(updateNav);}};
 addEventListener('scroll',scheduleNav,{passive:true});addEventListener('resize',scheduleNav,{passive:true});updateNav();

 let t=0;
 const later=()=>{clearTimeout(t);t=setTimeout(scan,120);};
 addEventListener('load',()=>{wrapIcons();scan();setTimeout(scan,800);});
 document.addEventListener('click',later,true);
 document.addEventListener('pointerover',e=>{if(e.target.closest&&!e.target.closest('.ms-gooey-action'))later();},{passive:true});
 new MutationObserver(later).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();
;
/* == heading-scroll.js == */
/* Sticky headings retain their text only; descriptions stay in the opening view. */
(() => {
 const headings=[...document.querySelectorAll('.ms-section-title')];
 const FADE=260;
 let pending=false;
 const update=()=>{
  pending=false;
  headings.forEach(heading=>{
   const top=parseFloat(getComputedStyle(heading).top)||0;
   const section=heading.closest('section');
   const stuck=heading.getBoundingClientRect().top<=top+1 && section.getBoundingClientRect().top<0;
   heading.classList.toggle('is-heading-stuck',stuck);
   /* Fade the heading out slowly once it would start to ride over the next content. */
   const sectionTop=section.getBoundingClientRect().top;
   if(!stuck && heading.dataset.msOffset===undefined) heading.dataset.msOffset=heading.getBoundingClientRect().top-sectionTop;
   const offset=parseFloat(heading.dataset.msOffset)||0;
   const past=top-(sectionTop+offset);
   const fade=Math.min(1,Math.max(0,past/FADE));
   heading.style.opacity=fade>0?String(1-fade):'';
   heading.style.pointerEvents=fade>=1?'none':'';
  });
 };
 const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(update);}};
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',()=>{headings.forEach(h=>delete h.dataset.msOffset);schedule();},{passive:true});
 document.fonts.ready.then(schedule);
 schedule();
})();
;
