// Orelqumi Technologies — static site interactions.
const menu=document.querySelector('.menu-btn'),nav=document.querySelector('.nav-links');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}))}
// Enquiries are stored in Cloudflare D1 and reviewed in the private Owner Dashboard.
// GitHub Pages uses the Cloudflare API; Cloudflare-hosted pages use a same-origin endpoint.
const ORELQUMI_ENQUIRY_ENDPOINT = location.hostname==='orelqumi.github.io'
 ? 'https://orelqum.pages.dev/api/public-enquiry' : '/api/public-enquiry';
document.querySelectorAll('form[data-enquiry]').forEach(form=>{
  const kind=form.dataset.enquiry;
  // Invisible honeypot to catch basic automated form submissions.
  const trap=document.createElement('input');trap.name='website_url';trap.type='text';trap.tabIndex=-1;trap.autocomplete='off';
  trap.setAttribute('aria-hidden','true');trap.style.cssText='position:absolute;left:-10000px;width:1px;height:1px;opacity:0';form.append(trap);
  const started=Date.now();
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(!form.reportValidity())return;
    const data=new FormData(form),msg=form.querySelector('[data-form-status]'),button=form.querySelector('button[type=submit]');
    const plain=(key)=>String(data.get(key)||'').trim();
    const type=kind==='quote'?(plain('package')||'Website quotation'):
      kind==='enrol'?'Academy training enquiry':(plain('topic')||'General contact');
    const lines=[...data.entries()].filter(([key,value])=>!['website_url','privacy_consent'].includes(key)&&String(value).trim())
      .map(([key,value])=>`${key.replace(/_/g,' ').replace(/\b\w/g,c=>c.toUpperCase())}: ${value}`);
    const payload={kind,full_name:plain('full_name'),email:plain('email'),phone:plain('phone'),website_type:type,
      privacy_consent:data.has('privacy_consent'),form_started_at:started,website_url:plain('website_url'),
      page_count:plain('page_count'),budget_range:plain('budget_range')||plain('budget'),delivery_timeline:plain('delivery_timeline')||plain('timeline'),
      launch_date:plain('launch_date'),preferred_contact:plain('preferred_contact_channel')||plain('preferred_contact'),contact_time:plain('contact_time')||plain('preferred_time')||plain('meeting_time'),
      website_category:plain('website_category')||plain('package'),country:plain('country'),organisation:plain('organisation'),project_features:plain('project_features'),
      notes:lines.join('\n').slice(0,1500)};
    if(msg){msg.hidden=false;msg.textContent='Sending your enquiry securely…';}
    button.disabled=true;
    try{
      const res=await fetch(ORELQUMI_ENQUIRY_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),mode:'cors',credentials:'omit'});
      const result=await res.json().catch(()=>({}));
      if(!res.ok||!result.ok)throw Error(result.error||'Could not submit your enquiry.');
      if(msg)msg.textContent='Thank you! Your enquiry has been received. Orelqumi will contact you using the details provided.';
      form.reset();
    }catch(err){if(msg)msg.textContent=err.message||'Your enquiry was not sent. Please check your connection and try again.';}
    finally{button.disabled=false;}
  });
});

// Animated navigation state: highlights the current page and closes the menu on escape.
const pageName=window.location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a').forEach(a=>{if(a.getAttribute('href')===pageName)a.setAttribute('aria-current','page');});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');menu?.focus();}});

// Scroll reveals — only enabled with IntersectionObserver, and disabled for reduced motion.
const reduceMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion&&'IntersectionObserver' in window){
  const revealTargets=document.querySelectorAll('.section .heading,.section .tile,.section .image-card,.section .split-photo,.section .split>div,.section .video-layout,.section .meeting-card,.section .form-card,.section .callout,.page-hero .wrap');
  if(revealTargets.length){
    const io=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target);}})},{threshold:0.07,rootMargin:'0px 0px -25px 0px'});
    revealTargets.forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%3)*0.06+'s';io.observe(el)});
    document.documentElement.classList.add('motion-ready');
  }
}

// Interactive media tabs with accessible keyboard navigation.
const mediaTabs=[...document.querySelectorAll('[data-media-tab]')];
function activateMediaTab(tab){
  mediaTabs.forEach(button=>{let active=button===tab;button.classList.toggle('is-active',active);button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;});
  document.querySelectorAll('[data-media-panel]').forEach(panel=>{let active=panel.dataset.mediaPanel===tab.dataset.mediaTab;panel.hidden=!active;panel.classList.toggle('is-active',active);});
}
mediaTabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activateMediaTab(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%mediaTabs.length;else if(e.key==='ArrowLeft')next=(i+mediaTabs.length-1)%mediaTabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=mediaTabs.length-1;else return;e.preventDefault();activateMediaTab(mediaTabs[next]);mediaTabs[next].focus();});});

// Local-only video preview. This does not upload or store files.
const videoInput=document.getElementById('local-video-file'),videoPlayer=document.getElementById('local-video-player');
if(videoInput&&videoPlayer){let previousURL=null;videoInput.addEventListener('change',()=>{const file=videoInput.files?.[0];const status=document.getElementById('local-video-status');const empty=document.getElementById('video-empty-state');if(previousURL){URL.revokeObjectURL(previousURL);previousURL=null;}if(!file){videoPlayer.hidden=true;empty.hidden=false;status.textContent='No video selected.';return;}if(!['video/mp4','video/webm','video/ogg'].includes(file.type)){status.textContent='Choose an MP4, WebM or Ogg video.';videoInput.value='';return;}previousURL=URL.createObjectURL(file);videoPlayer.src=previousURL;videoPlayer.hidden=false;empty.hidden=true;status.textContent=`Previewing ${file.name} locally. Nothing has been uploaded.`;videoPlayer.play().catch(()=>{});});window.addEventListener('pagehide',()=>{if(previousURL)URL.revokeObjectURL(previousURL);});}

// Independent word-by-word hero headline animation. Accessible label retains complete text.
if (!reduceMotion) {
  document.querySelectorAll('.hero h1').forEach(heading => {
    // Only wrap plain-text headings, so authored nested markup remains untouched.
    if (heading.children.length) return;
    const source = heading.textContent.trim();
    if (!source) return;
    heading.setAttribute('aria-label', source);
    heading.classList.add('word-motion');
    heading.textContent = '';
    const words = source.split(/\s+/);
    words.forEach((word, i) => {
      const span = document.createElement('span');
      span.className = 'anim-word';
      span.setAttribute('aria-hidden', 'true');
      span.style.setProperty('--word-index', i);
      span.textContent = word + (i < words.length - 1 ? '\u00a0' : '');
      heading.append(span);
    });
  });
}


// Prefill the quotation form when a visitor chooses a school package.
const selectedPackage = new URLSearchParams(window.location.search).get('package');
const packageSelect = document.getElementById('package-select');
if (packageSelect && selectedPackage) {
  // Keep existing links from School Pricing and all other service pages working.
  const fromOldSchoolLinks = {
    'Starter School': 'School / Education Website',
    'Standard School': 'School / Education Website',
    'Premium School': 'School / Education Website',
    'School Website': 'School / Education Website',
    'Basic Care Maintenance': 'Website Maintenance / Support',
    'School Plus Maintenance': 'Website Maintenance / Support',
    'School Plus Care': 'Website Maintenance / Support',
    'Other website project': 'Other / Not Sure Yet'
  };
  const target = fromOldSchoolLinks[selectedPackage] || selectedPackage;
  const option = [...packageSelect.options].find(o => o.value === target);
  if (option) packageSelect.value = target;
  const projectService = document.getElementById('website-type-select');
  if (projectService && (selectedPackage.includes('Maintenance') || selectedPackage.includes('Care'))) {
    projectService.value = 'Maintain or update my website';
  }
  if (selectedPackage && selectedPackage !== target) {
    const projectDescription = document.querySelector('textarea[name="project_details"]');
    if (projectDescription && !projectDescription.value) projectDescription.placeholder = `Interested in: ${selectedPackage}. Tell us more about your project and requirements.`;
  }
}

// VIP upgrade reveals for richer homepage and service blocks.
if(!reduceMotion&&'IntersectionObserver' in window){
  const extraRevealTargets=document.querySelectorAll('.counter-card,.service-spotlight-card,.path-card,.promise-card,.vip-mini-card,.vip-metric-card,.school-price-card');
  if(extraRevealTargets.length){
    const extraIO=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');extraIO.unobserve(entry.target);}})},{threshold:0.1,rootMargin:'0px 0px -20px 0px'});
    extraRevealTargets.forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%4)*0.05+'s';extraIO.observe(el);});
  }
}

// Count-up animation for safe site metrics and package counts.
const counters=document.querySelectorAll('[data-count]');
if(counters.length&&'IntersectionObserver' in window){
  const animateCounter=(el)=>{
    if(el.dataset.done==='true') return;
    const target=Number(el.dataset.count||0);
    const duration=reduceMotion?0:900;
    const start=performance.now();
    const step=(now)=>{
      const progress=duration?Math.min((now-start)/duration,1):1;
      const eased=1-Math.pow(1-progress,3);
      el.textContent=String(Math.round(target*eased));
      if(progress<1) requestAnimationFrame(step); else {el.textContent=String(target); el.dataset.done='true';}
    };
    requestAnimationFrame(step);
  };
  const counterIO=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){animateCounter(entry.target);counterIO.unobserve(entry.target);}})},{threshold:0.35});
  counters.forEach(counter=>counterIO.observe(counter));
}

// Live indicative pricing on the project quotation form. Display only; no payment collection.
const ORELQUMI_STARTING_PRICES = {
  'Landing Page / Promotional Website': 'KSh 6,500',
  'Personal Portfolio Website': 'KSh 8,000',
  'Blog / Magazine / News Website': 'KSh 12,000',
  'Business / Company Website': 'KSh 13,000',
  'Construction / Home Services Website': 'KSh 13,000',
  'School / Education Website': 'KSh 13,000',
  'Church / Religious Organisation Website': 'KSh 13,000',
  'Professional Services Website': 'KSh 15,000',
  'Restaurant / Food Business Website': 'KSh 15,000',
  'NGO / Charity / Organisation Website': 'KSh 16,000',
  'Healthcare / Clinic Website': 'KSh 18,000',
  'Hotel / Tourism / Travel Website': 'KSh 22,000',
  'Real Estate / Property Website': 'KSh 22,000',
  'Events / Booking Website': 'KSh 25,000',
  'Online Store / E-commerce Website': 'KSh 30,000',
  'Custom Web App / Online Platform': 'KSh 50,000+',
  'Website Maintenance / Support': 'KSh 1,500/mo',
  'Other / Not Sure Yet': 'Custom quote'
};
const quoteCategory = document.getElementById('package-select');
const estimateBox = document.getElementById('price-estimate');
function updateQuoteEstimate(){
  if(!quoteCategory||!estimateBox)return;
  const selected=quoteCategory.value;
  const number=ORELQUMI_STARTING_PRICES[selected];
  estimateBox.querySelector('strong').textContent=number||'Select a website type';
  estimateBox.querySelector('small').textContent=selected==='Website Maintenance / Support'?'Monthly support is optional and starts after agreement.':selected?'Indicative starting price only. Your final quotation depends on features and scope.':'Final pricing depends on your requirements.';
}
if(quoteCategory&&estimateBox){quoteCategory.addEventListener('change',updateQuoteEstimate);updateQuoteEstimate();}

// Compact navigation dropdowns. Works with keyboard, touch and mouse.
const navGroups=[...document.querySelectorAll('.nav-dropdown')];
function closeNavGroups(except=null){navGroups.forEach(group=>{if(group===except)return;group.classList.remove('open');group.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded','false')})}
navGroups.forEach(group=>{
 const toggle=group.querySelector('.nav-dropdown-toggle');
 toggle?.addEventListener('click',()=>{const open=!group.classList.contains('open');closeNavGroups(group);group.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open))});
 group.querySelectorAll('.nav-dropdown-menu a').forEach(link=>link.addEventListener('click',()=>closeNavGroups()));
});
document.addEventListener('click',event=>{if(!event.target.closest('.nav-dropdown'))closeNavGroups()});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeNavGroups()});
// Highlight parent dropdown of a currently active submenu link.
navGroups.forEach(group=>{if(group.querySelector('.nav-dropdown-menu a[aria-current="page"]'))group.querySelector('.nav-dropdown-toggle')?.classList.add('has-active-page')});
