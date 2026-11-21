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
