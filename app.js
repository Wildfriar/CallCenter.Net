(function(){
const D=window.CC,$=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const slug=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const img=n=>'/img/'+n+'.jpg';
const bg=n=>`<div class="bgimg" style="background-image:url('${img(n)}')"></div>`;

/* ---------- clean URL <-> internal hash mapping ---------- */
function hashToPath(h){
 h=String(h||'').replace(/^#/,'');
 if(!h||h==='home')return'/';
 const p=h.split('/');
 const map={service:'services',industry:'industries','house-brands':'house-brands',xovra:'xovra-ai','blog-cat':'blog/category',blog:'blog',services:'services',industries:'industries','how-it-works':'how-it-works','why-callconnect':'why-callconnect',costs:'costs',faqs:'faqs',about:'about',expertise:'expertise','get-matched':'get-matched',partners:'partners',careers:'careers',contact:'contact',privacy:'privacy',terms:'terms',cookies:'cookies',search:'search'};
 const base=map[p[0]];if(!base)return'/';
 return'/'+base+(p.length>1?'/'+p.slice(1).join('/'):'');
}
function pathToHash(pn){
 pn=String(pn||'/').replace(/\/+$/,'')||'/';
 if(pn==='/')return'home';
 const s=pn.replace(/^\//,'').split('/');
 if(s[0]==='services'&&s[1])return'service/'+s.slice(1).join('/');
 if(s[0]==='industries'&&s[1])return'industry/'+s.slice(1).join('/');
 if(s[0]==='xovra-ai')return'xovra';
 if(s[0]==='blog'&&s[1]==='category'&&s[2])return'blog-cat/'+s.slice(2).join('/');
 return s.join('/');
}

/* ---------- brand marks ---------- */
const LOGO=`<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1A5FD0"/><stop offset="1" stop-color="#0FA36B"/></linearGradient></defs><rect width="40" height="40" rx="11" fill="url(#lg)"/><path d="M11 22.5c0-5 4-9 9-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M29 17.5c0 5-4 9-9 9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="11" cy="25.5" r="3" fill="#fff"/><circle cx="29" cy="14.5" r="3" fill="#fff"/></svg>`;
$('#logoSlot').innerHTML=LOGO+'<span>CallConnect<b>.Net</b></span>';
let sealN=0;
function seal(){const id='sp'+(sealN++);return `<svg class="seal" viewBox="0 0 240 240" role="img" aria-label="Official Call Partner of Xovra.ai seal">
<defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1B8"/><stop offset=".28" stop-color="#F2C94C"/><stop offset=".55" stop-color="#D4A017"/><stop offset=".8" stop-color="#F6D365"/><stop offset="1" stop-color="#B8860B"/></linearGradient>
<radialGradient id="${id}c" cx=".38" cy=".32" r=".85"><stop offset="0" stop-color="#FFF6CC"/><stop offset=".45" stop-color="#F1C84B"/><stop offset="1" stop-color="#B98A12"/></radialGradient>
<path id="${id}t" d="M120,120 m-86,0 a86,86 0 1,1 172,0"/><path id="${id}b" d="M120,120 m-95,0 a95,95 0 0,0 190,0"/></defs>
<circle cx="120" cy="120" r="115" fill="url(#${id}g)" stroke="#9C7410" stroke-width="1.2"/>
<circle cx="120" cy="120" r="106" fill="none" stroke="#8A6508" stroke-width="1.6"/><circle cx="120" cy="120" r="102" fill="none" stroke="#FFF1B8" stroke-opacity=".8" stroke-width="1"/>
<circle cx="120" cy="120" r="72" fill="none" stroke="#FFF1B8" stroke-opacity=".8" stroke-width="1"/><circle cx="120" cy="120" r="69" fill="url(#${id}c)" stroke="#8A6508" stroke-width="1.6"/>
<text font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="800" font-size="16.5" letter-spacing="3" fill="#4A3300"><textPath href="#${id}t" startOffset="50%" text-anchor="middle">OFFICIAL CALL PARTNER</textPath></text>
<text font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="800" font-size="15" letter-spacing="4" fill="#4A3300"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">★ XOVRA.AI ★</textPath></text>
<path d="M108 82l8 7 16-15" fill="none" stroke="#4A3300" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="120" y="128" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="800" font-size="31" fill="#3D2A00" letter-spacing="1">XOVRA</text>
<text x="120" y="151" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="800" font-size="14" fill="#4A3300" letter-spacing="3">.AI</text>
<path d="M60 96a66 66 0 0 1 40-38" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/></svg>`}

/* ---------- icons ---------- */
const I={
 head:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/><path d="M18 17v1a3 3 0 0 1-3 3h-3"/>',
 out:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/><path d="M15 3h6v6M21 3l-7 7"/>',
 chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
 file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
 star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 trend:'<path d="m23 6-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
 gift:'<path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
 users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
 cpu:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
 scale:'<path d="M21 3 3 21M21 3h-6M21 3v6"/><path d="M3 9V3h6"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>',
 cap:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
 home:'<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
 bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
 heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/><path d="M3.5 12h4l2-3 3 6 2-3h6"/>',
 book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5V22h16v-5"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 magnet:'<path d="M6 15V7a6 6 0 0 1 12 0v8"/><path d="M6 15a6 6 0 0 0 12 0M2 11h4M18 11h4"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;
const chev='<svg viewBox="0 0 12 12"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

/* ---------- lookups ---------- */
const SVC=[],LOC=[],IND=[];
D.services.forEach(g=>g.items.forEach(([n,d])=>SVC.push({n,d,g:g.g,s:slug(n)})));

D.industries.forEach(g=>g.items.forEach(([n,d,b])=>IND.push({n,d,g:g.g,b,s:slug(n)})));

const BR=Object.fromEntries(D.brands.map(b=>[b.id,b]));
const by=(a,s)=>a.find(x=>x.s===s);
const the=n=>(['Philippines','United States','United Kingdom','Dominican Republic'].includes(n)?'the ':'')+n;

/* ---------- nav ---------- */
function megaCols(groups,key,base,all,allHref,max){return groups.map(g=>`<div><h5>${esc(g[key])}</h5>${g.items.slice(0,max||99).map(i=>`<a href="#${base}/${slug(i[0])}">${esc(i[0])}</a>`).join('')}</div>`).join('')+''}
const NAV=[
 ['Services',`<div class="mega" style="grid-template-columns:repeat(5,auto)">${megaCols(D.services,'g','service')}<div style="grid-column:1/-1;border-top:1px solid #E2E8F0;padding-top:14px"><a class="all" href="#services">Explore all services →</a></div></div>`],
 ['Industries',`<div class="mega" style="grid-template-columns:repeat(5,auto)">${megaCols(D.industries,'g','industry')}<div style="grid-column:1/-1;border-top:1px solid #E2E8F0;padding-top:14px"><a class="all" href="#industries">Explore all industries →</a></div></div>`],
 ['House Brands',`<div class="mega" style="grid-template-columns:1fr;min-width:300px">${D.brands.map(b=>`<a href="#house-brands/${b.id}"><b style="color:#0A2342">${b.n}</b><br><span style="color:#516173;font-size:13px">${esc(b.tag)}</span></a>`).join('')}<a class="all" href="#house-brands">All house brands →</a></div>`],
 ['Blog',`<div class="mega" style="grid-template-columns:1fr;min-width:340px">${D.posts.slice(0,5).map(p=>`<a href="#blog/${p.s}">${esc(p.t)}</a>`).join('')}<a class="all" href="#blog">View the CallConnect blog →</a></div>`],
 ['Resources',`<div class="mega" style="grid-template-columns:auto auto"><div><h5>Get started</h5><a href="#how-it-works">How It Works</a><a href="#why-callconnect">Why CallConnect.Net</a><a href="#costs">Call Center Costs</a><a href="#faqs">FAQs</a></div><div><h5>Company</h5><a href="#about">About Us</a><a href="#expertise">Our Team &amp; Expertise</a><a href="#xovra">Xovra.ai Partnership</a><a href="#partners">New Partner Enquiry</a><a href="#careers">Careers & Job Info</a><a href="#contact">Contact</a></div></div>`]];
$('#nav').innerHTML=NAV.map(([t,m])=>`<div class="mi"><button type="button" aria-expanded="false" aria-haspopup="true">${t}${chev}</button>${m}</div>`).join('');
/* Mega-menu: click-toggle for keyboard + touch; hover still works via CSS. */
$('#nav').querySelectorAll('.mi > button').forEach(btn=>{
 btn.addEventListener('click',e=>{
  e.stopPropagation();
  const mi=btn.parentElement;const open=mi.classList.toggle('open');
  btn.setAttribute('aria-expanded',open?'true':'false');
  $('#nav').querySelectorAll('.mi').forEach(x=>{if(x!==mi){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')}});
 });
 btn.addEventListener('keydown',e=>{if(e.key==='Escape'){btn.parentElement.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus()}});
});
document.addEventListener('click',e=>{if(!e.target.closest('#nav'))$('#nav').querySelectorAll('.mi.open').forEach(mi=>{mi.classList.remove('open');mi.querySelector('button').setAttribute('aria-expanded','false')})});
$('#mnav').innerHTML=[
 ['Services',D.services.flatMap(g=>g.items.map(i=>[i[0],'#service/'+slug(i[0])])),'#services'],
 ['Industries',IND.map(l=>[l.n,'#industry/'+l.s]),'#industries'],
 ['House Brands',D.brands.map(b=>[b.n,'#house-brands/'+b.id]),'#house-brands'],
 ['Resources',[['Our Team & Expertise','#expertise'],['How It Works','#how-it-works'],['Why CallConnect.Net','#why-callconnect'],['Call Center Costs','#costs'],['FAQs','#faqs'],['Blog','#blog'],['About Us','#about'],['Xovra.ai Partnership','#xovra'],['New Partner Enquiry','#partners'],['Careers','#careers'],['Contact','#contact']],null]
].map(([t,a,all])=>`<details><summary>${t}</summary>${all?`<a href="${all}"><b>All ${t.toLowerCase()}</b></a>`:''}${a.map(([n,h])=>`<a href="${h}">${esc(n)}</a>`).join('')}</details>`).join('')+'<a class="btn btn-p" href="#get-matched">Get a Free Quote</a>';
$('#burger').onclick=()=>$('#mnav').classList.add('on');$('#mclose').onclick=()=>$('#mnav').classList.remove('on');
$('#sOpen').onclick=()=>{$('#sov').classList.add('on');setTimeout(()=>$('#sq').focus(),50)};
$('#sov').onclick=e=>{if(e.target.id==='sov')$('#sov').classList.remove('on')};
$('#sform').onsubmit=e=>{e.preventDefault();$('#sov').classList.remove('on');location.hash='search/'+encodeURIComponent($('#sq').value.trim())};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#sov').classList.remove('on');$('#mnav').classList.remove('on')}});

/* ---------- shared blocks ---------- */
const crumbs=a=>`<div class="crumbs"><a href="#home">Home</a>${a.map(([t,h])=>` / ${h?`<a href="${h}">${esc(t)}</a>`:esc(t)}`).join('')}</div>`;
const pageHead=(t,p,im,cr)=>`<section class="ph">${bg(im||'office')}<div class="wrap">${crumbs(cr||[[t]])}<h1>${t}</h1>${p?`<p>${p}</p>`:''}</div></section>`;
const aside=(title,txt)=>`<aside class="aside"><h3>${title||'Get a free consultation and quote'}</h3><p style="color:#516173;font-size:15px">${txt||'Tell us what you need and we’ll design your program and send a clear quote. Free, with no obligation.'}</p><a class="btn btn-p" href="#get-matched">Get a Free Quote</a><a class="btn btn-o" href="#how-it-works">How it works</a><div class="mini">${seal()}<span><b style="color:#0A2342">Official Call Partner of Xovra.ai</b><br>AI speed and human judgment on one program.</span></div></aside>`;
const ctaBand=(h,p)=>`<section class="sec tight"><div class="wrap"><div class="band"><div><h2>${h||'Ready to launch your program?'}</h2><p>${p||'Free advice and a custom quote for your program. No cost, no obligation.'}</p></div><div class="bb"><a class="btn btn-w" href="#get-matched">Get a Free Quote</a><a class="btn btn-ow" href="#how-it-works">How it works</a></div></div></div></section>`;
const blogCard=p=>`<a class="blogc" href="#blog/${p.s}"><img loading="lazy" src="${img(p.img)}" alt=""><div class="bc"><span class="cat">${esc(p.c)}</span><h3>${esc(p.t)}</h3><p>${esc(p.x)}</p><span class="more">Read article →</span></div></a>`;
const brandLogo=(b,h)=>b.logo?`<img class="blg" src="/img/logos/${b.logo}.svg" alt="${esc(b.n)}" style="height:${h||32}px;width:auto;display:block">`:esc(b.n);
const brandCard=b=>`<a class="brand" href="#house-brands/${b.id}"><div class="bi"><img loading="lazy" src="${img(b.img)}" alt=""><span class="bl" style="padding:10px 14px">${brandLogo(b,28)}</span></div><div class="bc"><span class="eyebrow" style="margin-bottom:6px">${esc(b.d)}</span><h3>${esc(b.tag)}</h3><p>${esc(b.desc)}</p><div class="pills">${b.verts.slice(0,4).map((v,i)=>`<span class="pill ${i%2?'g':''}">${esc(v)}</span>`).join('')}</div><span class="more">Explore ${b.n} →</span></div></a>`;
const steps=()=>`<div class="steps"><div class="step"><h3>Tell us what you need</h3><p>Share your goals, channels, volumes, languages and budget with a short online form.</p></div><div class="step"><h3>Talk with an advisor</h3><p>We review your needs, answer questions and recommend the right mix of agents, AI and hours.</p></div><div class="step"><h3>Get your custom proposal</h3><p>A clear, all-in quote with staffing, service targets and a launch plan.</p></div><div class="step"><h3>Launch and grow</h3><p>Your trained team goes live, with regular reporting and room to scale. No long sales cycle.</p></div></div>`;
const SIX=[['Experience','clock','A team that knows how great contact center programs are staffed, trained and managed.'],['Every Channel','chat','Phone, chat, text, email and social, handled by one coordinated team.'],['Trained Agents','shield','Agents trained on your products, scripts, tone and quality standards.'],['Minimize Risk','check','Clear service targets, quality monitoring and reporting from day one.'],['Maximize Return','trend','Pay for the coverage you need and scale up or down with demand.'],['Free Consultation','gift','Get expert advice and a custom quote at no cost and with no obligation.']];

/* ---------- expertise ---------- */
const VERTS=[['Business &amp; consumer financing','cash','small-business-lending'],['Student loans','cap','student-loans'],['Debt consolidation','layers','debt-consolidation'],['Loan &amp; mortgage modifications','home','loan-and-mortgage-modifications'],['Energy','bolt','energy-and-utilities'],['Healthcare','heart','healthcare'],['Education','book','education']];
function expertise(full){return `<section class="sec xp"><div class="wrap">
 <div class="xpg"><div><span class="eyebrow">Our team &amp; expertise</span><h2>Seasoned call center professionals. <span class="gt">Proven results.</span></h2>
  <p class="lead">Our team of seasoned call center professionals brings years of proven industry expertise across a diverse portfolio of verticals.</p>
  ${full?'':'<a class="btn btn-o" href="#expertise">Meet our expertise →</a>'}</div>
  <div class="vgrid">${VERTS.map(([n,i,h],k)=>`<a class="vt ${k%2?'g':''}" href="#industry/${h}"><span class="vi">${ic(i)}</span><b>${n}</b></a>`).join('')}</div></div>
 <div class="xpb"><p>Leveraging our extensive industry knowledge and strategic sales expertise, we specialize in delivering high-quality <b>lead generation</b>, <b>customer acquisition</b> and <b>conversion-focused solutions</b> designed to maximize revenue, accelerate business growth and drive measurable results for our partners.</p>
  <div class="pil">${[['Lead Generation','magnet','High-quality, qualified leads that are ready for a conversation.','lead-generation'],['Customer Acquisition','users','Strategic sales outreach that turns prospects into customers.','outbound-call-center'],['Conversion-Focused Solutions','target','Scripts, follow-up and AI that turn more conversations into revenue.','appointment-setting']].map(([t,i,d,h])=>`<a class="pl" href="#service/${h}"><span class="vi">${ic(i)}</span><h3>${t}</h3><p>${d}</p></a>`).join('')}</div>
  <div class="out">${[['trend','Maximize revenue'],['bolt','Accelerate growth'],['check','Measurable results']].map(([i,t])=>`<span>${ic(i)}${t}</span>`).join('')}</div></div>
</div></section>`}
function expertisePage(){return pageHead('Our team &amp; expertise','Seasoned call center professionals with proven expertise in financing, lending, energy, healthcare and education.','team',[['Resources'],['Our Team &amp; Expertise']])+expertise(1)+ctaBand('Put our expertise to work','Tell us about your goals and we’ll design a program to hit them.')}

/* ---------- pages ---------- */
function home(){return `
<section class="hero">${bg('hero')}<div class="wrap"><div>
 <span class="eyebrow" style="color:#2BD9A0">Contact center outsourcing</span>
 <h1>Your call center, done right. <em>Better CX, lower costs.</em></h1>
 <ul class="hq"><li>Need more agents, fast, without hiring in-house?</li><li>Want 24/7 coverage across phone, chat, text and email?</li><li>Ready to replace a call center that isn’t delivering?</li></ul>
 <p class="rp">You’re in the right place.</p>
 <div class="ctas"><a class="btn btn-p" href="#get-matched">Get a Free Quote</a><a class="btn btn-ow" href="#how-it-works">How it works</a></div>
 <p class="fine">Free consultation · No cost or obligation</p></div>
 <div class="hcard">${seal()}<p><b>Official Call Partner of Xovra.ai</b><br>Add autonomous AI agents to any program: AI speed and human judgment, together.</p></div></div></section>

<section class="sec"><div class="wrap g2"><div><span class="eyebrow">Why CallConnect.Net</span><h2>Why work with CallConnect.Net?</h2>
 <ul class="checks"><li><span><b>Trained, managed agents</b> who represent your brand the way you would.</span></li><li><span><b>A program built around you:</b> your services, hours, languages and budget.</span></li><li><span><b>AI and human agents together</b> through our Xovra.ai partnership.</span></li><li><span><b>Inbound, outbound, chat and back office</b> under one roof.</span></li><li><span><b>Clear, all-in pricing</b> with service targets in writing.</span></li><li><span><b>Free consultation and quote.</b> No cost, no obligation.</span></li></ul>
 <a class="btn btn-b" href="#get-matched">Get a Free Quote</a></div>
 <div class="photo"><img src="${img('floor')}" alt="Contact center floor with agents at their desks"><span class="tag"><i>${ic('check').replace('<svg','<svg width="18" height="18"')}</i>Free consultation · No obligation</span></div></div></section>

${expertise()}

<section class="sec bg"><div class="wrap g2"><div class="photo"><img loading="lazy" src="${img('strategy')}" alt="Team planning a call center program"></div><div><span class="eyebrow">Simple from start to finish</span><h2>Outsourcing your calls doesn’t have to be complicated</h2><p class="lead">Building a contact center in-house means recruiting, training, software and managers before a single call is answered. We take that off your plate. We learn how your business works, design the right program and put a trained team on your calls, with clear reporting so you always know how it’s going.</p><a class="btn btn-o" href="#why-callconnect">Why businesses use us →</a></div></div></section>

<section class="sec"><div class="wrap center"><span class="eyebrow">How it works</span><h2>Four steps to a better customer experience</h2><p class="lead">From first form to live program, we keep it simple.</p>${steps()}<div style="margin-top:36px"><a class="btn btn-p" href="#get-matched">Start step one →</a></div></div></section>

${ctaBand()}

<section class="imgband sec">${bg('agent2')}<div class="wrap"><span class="eyebrow" style="color:#2BD9A0">What we handle</span><h2>Every kind of customer conversation, handled</h2><p>From the first call to the last follow-up, on the channels and at the hours your customers expect.</p>
 <div class="svc4"><a href="#service/inbound-call-center">${ic('head')}<b>Inbound</b><span>Support, orders, help desks</span></a><a href="#service/outbound-call-center">${ic('out')}<b>Outbound</b><span>Sales, appointments, leads</span></a><a href="#service/ai-customer-support">${ic('chat')}<b>Live Chat &amp; AI</b><span>Chat, text and AI agents</span></a><a href="#service/back-office-processing">${ic('file')}<b>Back Office</b><span>Data, documents, processing</span></a></div>
 <a class="btn btn-p" href="#get-matched">Speak with an advisor</a></div></section>

<section class="sec adv"><div class="wrap"><div class="center"><span class="eyebrow">The CallConnect advantage</span><h2>Six reasons to work with us</h2></div><div class="g3" style="margin-top:40px">${SIX.map(([t,i,d],n)=>`<a class="card ${n%2?'gr':''}" href="#get-matched"><div class="ic">${ic(i)}</div><h3>${t}</h3><p>${d}</p></a>`).join('')}</div></div></section>

<section class="sec tight"><div class="wrap"><div class="xv">${seal()}<div><span class="eyebrow" style="color:#2BD9A0">Official Call Partner of Xovra.ai</span><h2>The best of both worlds: AI agents and live agents</h2><p>Xovra.ai builds fully autonomous AI agents that answer and make calls, qualify leads in moments, book appointments, follow up without fail and even take payment to close the sale. As Xovra’s Official Call Partner, we can add them to your program, working side by side with our live agents.</p><ul class="checks"><li><span><b>AI speed:</b> instant speed to lead, 24/7 coverage and scale in minutes.</span></li><li><span><b>Human judgment:</b> live agents for complex sales, complaints and sensitive calls.</span></li><li><span><b>One program:</b> designed, priced and reported together, with smooth hand-offs.</span></li><li><span><b>Your choice:</b> an optional add-on to any program.</span></li></ul><div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-p" href="#xovra">See what Xovra.ai can do</a><a class="btn btn-ow" href="#get-matched">Add it to my quote</a></div></div></div></div></section>

<section class="sec bg"><div class="wrap"><div class="center"><span class="eyebrow">Our house brands</span><h2>Built-in demand in three growing verticals</h2><p class="lead">CallConnect.Net operates consumer and business brands that generate inquiries every day, handled by trained CallConnect.Net agents.</p></div><div class="g3" style="margin-top:40px">${D.brands.map(brandCard).join('')}</div></div></section>

<section class="sec"><div class="wrap g2"><div><span class="eyebrow">Why outsource</span><h2>The power of contact center outsourcing</h2><p>Customers expect fast, helpful answers on the channel they choose, at any hour. Building that in-house means recruiting, training, technology, workspace and management, before a single call is answered.</p><p>A good outsourcing partner already has all of it. You get trained agents, round-the-clock coverage, multilingual support and room to scale up or down with demand, often at a lower total cost than doing it yourself.</p><a class="btn btn-o" href="#costs">See how call centers price their work →</a></div><div class="photo"><img loading="lazy" src="${img('team')}" alt="Team celebrating a win"></div></div></section>

<section class="sec bgsky"><div class="wrap"><div class="center"><span class="eyebrow">Where we can help</span><h2>Built to fit your business</h2></div><div class="g4" style="margin-top:40px">${[['Free consultation','gift','Expert advice and a custom quote at no cost.','#how-it-works'],['Every channel','chat','Phone, chat, text, email and social in one program.','#services'],['Scalable solutions','users','From a few agents to large programs, scaling with demand.','#services'],['Advanced technology','cpu','AI agents, omnichannel platforms and analytics.','#xovra']].map(([t,i,d,h],n)=>`<a class="card ${n%2?'gr':''}" href="${h}"><div class="ic">${ic(i)}</div><h3>${t}</h3><p>${d}</p><span class="more">Learn more →</span></a>`).join('')}</div></div></section>

<section class="sec"><div class="wrap g2"><div class="photo"><img loading="lazy" src="${img('handshake')}" alt="Handshake after agreeing a partnership"></div><div><span class="eyebrow">The bottom line</span><h2>Outsource with confidence</h2><p class="lead">Your call center is the voice of your brand. We make outsourcing it simple and low-risk, and the consultation is free.</p><div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-p" href="#get-matched">Get a Free Quote</a><a class="btn btn-o" href="#contact">Send us a message</a></div><p class="note">No cost. No obligation.</p></div></div></section>

<section class="sec bg"><div class="wrap"><div style="display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:34px"><div><span class="eyebrow">Latest news &amp; articles</span><h2 style="margin:0">From the CallConnect blog</h2></div><a class="btn btn-o" href="#blog">View all articles</a></div><div class="g3">${D.posts.slice(0,3).map(blogCard).join('')}</div></div></section>

<section class="sec promise"><div class="wrap"><div class="center"><span class="eyebrow">Our promise</span><h2>What every business gets</h2></div><div class="g3" style="margin-top:40px">${[['Honest advice','shield','We tell you what will work for your customers, and what won’t.'],['A clear proposal','scale','One plain-English proposal with pricing, targets and a launch plan.'],['Your decision','check','Take your time. There’s never an obligation to sign.']].map(([t,i,d],n)=>`<div class="card ${n%2?'gr':''}"><div class="ic">${ic(i)}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>

<section class="globe">${bg('floor')}<div class="wrap"><span class="eyebrow" style="color:#2BD9A0">Services</span><h2>See everything we can handle for you</h2><p>Customer support, sales, appointment setting, AI agents, back office and more.</p><a class="btn btn-p" href="#services">Explore our services</a></div></section>`}

function services(){return pageHead('Call center &amp; contact center services','From inbound support to outbound sales, AI agents and back office work, handled by trained agents and built around your business.','laptops',[['Services']])+`<section class="sec"><div class="wrap">${D.services.map(g=>`<div class="grp"><h2>${g.g}</h2><div class="tiles">${g.items.map(([n,d])=>`<a class="tile" href="#service/${slug(n)}"><b>${esc(n)}</b><span>${esc(d)}</span></a>`).join('')}</div></div>`).join('')}</div></section>`+ctaBand()}
const GROUPTXT={
 'Customer Experience':['Trained agents who represent your brand','Phone, chat, email, text and social coverage','Quality monitoring and customer satisfaction tracking','Knowledge base and escalation paths built with you','Optional AI agents for instant first responses'],
 'Inbound':['Coverage for business hours, extended hours or 24/7','Scalable staffing for seasonal peaks and campaigns','Call recording, reporting and real-time dashboards','Integration with your CRM, order or ticket system','Multilingual agents where you need them'],
 'Sales & Growth':['Scripts and offers tested and refined over time','Compliance with calling rules and consent requirements','Lead scoring, CRM updates and clear hand-offs','Pay-per-hour or pay-for-results pricing options','AI agents from Xovra.ai for first touch and follow-up'],
 'Research & Advisory':['Survey and research design support','Trained interviewers and clean data collection','Clear reports with practical recommendations','Independent advice on pricing and vendor selection','Benchmarks against similar programs'],
 'Business Operations':['Documented processes with accuracy checks','Secure handling of sensitive documents and data','Turnaround-time targets you can track','Flexible capacity for backlogs and peaks','Human review combined with automation where it helps']};
function service(s){const v=by(SVC,s);if(!v)return notFound();const rel=SVC.filter(x=>x.g===v.g&&x.s!==s);
 return pageHead(esc(v.n)+' Services',esc(v.d)+' Built around your business and run by trained agents.','floor',[['Services','#services'],[v.n]])+`<section class="sec"><div class="wrap side"><div class="prose">
 <h2>Outsourced ${esc(v.n.toLowerCase())}, done right</h2><p>${esc(v.n)} is one of our most requested services. You get skilled people, proven processes and the technology to measure results, without the cost and time of building a team in-house.</p>
 <h3>What you get</h3><ul class="checks">${GROUPTXT[v.g].map(t=>`<li><span>${t}</span></li>`).join('')}</ul>
 <div class="xadd">${seal()}<div><b>Add Xovra.ai to your ${esc(v.n.toLowerCase())} program</b><p>Optional AI agents from Xovra.ai can ${v.g==='Sales & Growth'?'call new leads instantly, qualify them, book appointments and follow up until there’s an answer':v.g==='Business Operations'?'handle confirmations, reminders and status updates while your team focuses on the work':'answer routine questions instantly and cover nights and weekends'}, handing off to live agents when a person is needed. <a href="#xovra">See how it works →</a></p></div></div>
 <h3>How we build your program</h3><p>Tell us your volumes, hours, channels, languages and budget. We design the staffing, training, scripts and reporting for your ${esc(v.n.toLowerCase())} program, then send you a clear proposal with pricing and service targets.</p>
 <h3>Related services</h3><div class="tiles">${rel.map(r=>`<a class="tile" href="#service/${r.s}"><b>${esc(r.n)}</b><span>${esc(r.d)}</span></a>`).join('')}</div></div>${aside()}</div></section>`+ctaBand()}
function industries(){return pageHead('Industries we serve','Agents trained for your industry, its rules and its customers.','meeting',[['Industries']])+`<section class="sec"><div class="wrap">${D.industries.map(g=>`<div class="grp"><h2>${g.g}</h2><div class="tiles">${g.items.map(([n,d,b])=>`<a class="tile" href="#industry/${slug(n)}"><b>${esc(n)}</b><span>${esc(d)}</span>${b?`<span class="pill g" style="display:inline-block;margin-top:8px">House brand: ${BR[b].n}</span>`:''}</a>`).join('')}</div></div>`).join('')}</div></section>`+ctaBand()}
function industry(s){const v=by(IND,s);if(!v)return notFound();const b=v.b&&BR[v.b];const rel=IND.filter(x=>x.g===v.g&&x.s!==s);
 return pageHead(esc(v.n)+' call centers',esc(v.d),'office2',[['Industries','#industries'],[v.n]])+`<section class="sec"><div class="wrap side"><div class="prose">
 <h2>Contact center support for ${esc(v.n.toLowerCase())}</h2><p>${esc(v.n)} programs need agents who understand the products, the vocabulary and the rules. We build industry knowledge into training from day one, so quality starts higher and ramp-up is faster.</p>
 <h3>Typical programs</h3><ul class="checks"><li><span>${esc(v.d)}</span></li><li><span>Inbound customer service across phone, chat and email</span></li><li><span>Outbound follow-up, renewals and appointment setting</span></li><li><span>Back office processing and data handling</span></li></ul>
 <h3>How we set it up</h3><p>Industry-specific training, quality scorecards, data security and any licensing or compliance your program requires are built into your proposal and your launch plan.</p>
 ${b?`<div class="card" style="margin-top:28px;border-color:#b9e6d2;background:#f4fbf7"><div style="margin-bottom:10px">${brandLogo(b,36)}</div><span class="eyebrow">Related house brand</span><h3 style="margin-top:4px">${esc(b.d)}</h3><p>${esc(b.desc)}</p><a class="more" href="#house-brands/${b.id}">Learn about ${b.n} →</a></div>`:''}
 <h3>Related industries</h3><div class="tiles">${rel.map(r=>`<a class="tile" href="#industry/${r.s}"><b>${esc(r.n)}</b><span>${esc(r.d)}</span></a>`).join('')}</div></div>${aside()}</div></section>`+ctaBand()}
function brands(){return pageHead('Our house brands','CallConnect.Net operates brands that generate healthcare, education and small business funding inquiries every day.','team',[['House Brands']])+`<section class="sec"><div class="wrap"><div class="g3">${D.brands.map(brandCard).join('')}</div>
 <div class="g2" style="margin-top:72px"><div><span class="eyebrow">For call centers</span><h2>Calls handled by people who know the vertical</h2><p class="lead">Inbound calls, live transfers and leads from our house brands are handled by agents trained for each vertical.</p><ul class="checks"><li><span>Healthcare and health-related inquiries from <b>Healthnet360</b></span></li><li><span>Student financing and education inquiries from <b>StudentCarta</b></span></li><li><span>Small business funding inquiries from <b>911BusinessLoans</b></span></li></ul><a class="btn btn-p" href="#get-matched">Talk to us about a program</a></div><div class="photo"><img loading="lazy" src="${img('agent')}" alt="Call center agent"></div></div></div></section>`+ctaBand('Need help with a program like these?','We can match you with call centers experienced in healthcare, education and financial services.')}
function brand(id){const b=BR[id];if(!b)return notFound();const others=D.brands.filter(x=>x.id!==id);
 return pageHead(b.n,esc(b.tag)+' · '+esc(b.d),b.img,[['House Brands','#house-brands'],[b.n]])+`<section class="sec"><div class="wrap"><div style="background:#fff;border:1px solid var(--line);border-radius:18px;padding:20px 24px;display:inline-flex;align-items:center;gap:14px;box-shadow:0 10px 30px rgba(10,35,66,.06);margin-top:-48px;position:relative;z-index:2">${brandLogo(b,44)}<span style="font:800 14px var(--hd);color:${b.c};letter-spacing:.06em;text-transform:uppercase">${esc(b.d)}</span></div></div></section><section class="sec" style="padding-top:28px"><div class="wrap side"><div class="prose"><h2>About ${b.n}</h2><p>${esc(b.desc)}</p><h3>Inquiry types</h3><div class="pills" style="display:flex;flex-wrap:wrap;gap:8px">${b.verts.map((v,i)=>`<span class="pill ${i%2?'g':''}" style="font-size:14px;padding:8px 14px">${esc(v)}</span>`).join('')}</div>
 <h3>How ${b.n} inquiries are handled</h3><ul class="checks"><li><span><b>Inbound calls</b> answered by trained agents during set hours.</span></li><li><span><b>Live transfers</b> of pre-qualified consumers or business owners.</span></li><li><span><b>Leads</b> delivered for timely, compliant follow-up.</span></li><li><span><b>AI first touch</b> from Xovra.ai, with live agents for the conversations that need a person.</span></li></ul>
 <h3>Built for the vertical</h3><p>Agents are trained in ${b.id==='hn360'?'healthcare, health insurance and patient support':b.id==='sc'?'education, enrollment and student financial services':'business lending, financial services and small business sales'}, with the compliance practices those conversations require.</p>
 <h3>Our other house brands</h3><div class="tiles">${others.map(o=>`<a class="tile" href="#house-brands/${o.id}"><div style="margin-bottom:8px">${brandLogo(o,28)}</div><span>${esc(o.tag)}</span></a>`).join('')}</div></div>${aside('Need a program like this?','We run '+b.n+'-style programs for businesses too. Tell us what you need.')}</div></section>`}
const XCAP=[['Autonomous voice agents','head','Natural, human-sounding AI that handles inbound and outbound calls on its own, day or night.'],['Instant speed to lead','bolt','Calls new leads within moments of a form fill, while interest is highest.'],['Appointment setting','clock','Qualifies prospects and books appointments straight into your calendar.'],['Closes the sale','cash','Can take payment during the call through integrated merchant processing.'],['Relentless follow-up','trend','Follows up on every lead, no-show and open quote until there’s an answer.'],['AI lead generation','magnet','An optional add-on that builds fresh lead lists for your outreach.'],['Mass announcements','chat','Reaches whole communities fast: closures, emergencies, reminders and updates.'],['Proprietary voice technology','cpu','Xovra runs its own speech and AI models on its own infrastructure, which keeps costs low at scale.']];
const XMODES=[['AI first, live escalation','Xovra answers or dials first, handles the routine and hands warm, qualified conversations to a live CallConnect.Net agent.'],['Live first, AI overflow','Your live team handles the main hours. Xovra picks up overflow, after-hours and weekend calls so no one waits.'],['Live calls, AI follow-up','Live agents have the conversation. Xovra handles reminders, confirmations, payment follow-ups and re-engagement.'],['Split by task','Xovra takes the repeatable work at scale. People take complex sales, complaints and sensitive calls.']];
const XEX=[['Debt consolidation','layers','Xovra calls every new lead within moments, qualifies it and books a consultation. A live specialist runs the consultation and enrolls the client.'],['Healthcare','heart','Xovra handles appointment reminders, confirmations and rescheduling around the clock. Live agents answer insurance, billing and care questions.'],['Education','book','Xovra sends announcements and deadline reminders to students and parents. Live advisors walk families through enrollment and financing.'],['Business financing','cash','Xovra pre-qualifies business owners and gathers the basics. Live loan specialists review options and close the funding.']];
const XCMP=[['Available 24/7/365',1,0,1],['Calls new leads instantly',1,0,1],['Scales up in minutes',1,0,1],['Empathy and judgment on complex calls',0,1,1],['Handles complaints and sensitive topics',0,1,1],['Lower cost per conversation',1,0,1],['Consistent, on-script every time',1,0,1],['Builds lasting customer relationships',0,1,1]];
const mk=v=>v?'<span class="y">✓</span>':'<span class="n">—</span>';
function xovraBlock(){return `<section class="sec"><div class="wrap"><div class="center"><span class="eyebrow">What Xovra.ai can do</span><h2>Fully autonomous AI sales and service agents</h2><p class="lead">Xovra.ai isn’t a chatbot or a tool that helps a person type faster. Its agents run conversations end to end: they answer, call, qualify, book, follow up and even close.</p></div><div class="g4 xcap" style="margin-top:40px">${XCAP.map(([t,i,d],n)=>`<div class="card ${n%2?'gr':''}"><div class="ic">${ic(i)}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>`}
function xovra(){return pageHead('Official Call Partner of Xovra.ai','Autonomous AI agents and live call center agents on one program: the best of both worlds.','tech',[['Xovra.ai Partnership']])+`<section class="sec"><div class="wrap g2"><div style="display:grid;place-items:center">${seal().replace('class="seal"','class="seal" style="width:min(340px,80vw);height:auto;filter:drop-shadow(0 18px 30px rgba(140,100,10,.35))"')}</div><div><span class="eyebrow">The partnership</span><h2>Why we partnered with Xovra.ai</h2><p class="lead">Xovra.ai builds fully autonomous AI agents that set appointments, follow up with leads and close deals. As Xovra’s Official Call Partner, CallConnect.Net can add those agents to any client program, working alongside our live agents.</p><p>It’s optional. If you choose it, Xovra becomes part of your program from day one, designed, priced and reported together with your live team.</p><a class="btn btn-p" href="#get-matched">Plan an AI + human program</a></div></div></section>
 ${xovraBlock()}
 <section class="sec bg"><div class="wrap"><div class="center"><span class="eyebrow">The best of both worlds</span><h2>AI speed. Human judgment. One program.</h2><p class="lead">AI alone can miss the moments that need a person. People alone can’t be everywhere at once. Together, they cover everything.</p></div>
  <div class="xcmp"><div class="xh"><span></span><b>AI only</b><b>Live agents only</b><b class="hy">CallConnect.Net + Xovra.ai</b></div>${XCMP.map(([t,a,h,b])=>`<div class="xr"><span>${t}</span>${mk(a)}${mk(h)}<span class="hy">${mk(b)}</span></div>`).join('')}</div></div></section>
 <section class="sec"><div class="wrap"><div class="center"><span class="eyebrow">How it fits your program</span><h2>Choose the mix that fits your customers</h2><p class="lead">When you request a quote, just tell us you’re interested in Xovra.ai. We’ll recommend one of these models, or a blend.</p></div><div class="g4" style="margin-top:40px">${XMODES.map(([t,d],n)=>`<div class="card xm"><span class="xn">${n+1}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
 <section class="sec bgsky"><div class="wrap"><div class="center"><span class="eyebrow">In practice</span><h2>What it looks like in your vertical</h2></div><div class="g2 xex" style="margin-top:40px;align-items:stretch">${XEX.map(([t,i,d])=>`<div class="card"><div style="display:flex;gap:14px;align-items:center;margin-bottom:12px"><span class="vi">${ic(i)}</span><h3 style="margin:0">${t}</h3></div><p>${d}</p></div>`).join('')}</div></div></section>
 <section class="sec"><div class="wrap" style="max-width:860px"><div class="center"><span class="eyebrow">Xovra.ai FAQs</span><h2>Adding Xovra.ai to your program</h2></div><div class="faq" style="margin-top:32px">${[['Do I have to use Xovra.ai?','No. It’s an optional add-on. Many programs start with live agents and add Xovra later.'],['Will customers know they’re talking to AI?','Xovra’s agents sound natural, and we’ll set disclosure and consent rules with you to meet the requirements for your industry.'],['What happens when a conversation needs a person?','Xovra hands it to a live CallConnect.Net agent with the full history, so the customer never has to repeat themselves.'],['How is it priced?','Xovra is quoted as part of your program, so you see one all-in price for AI and live agents together.'],['Can Xovra take payments?','Yes. Xovra can close sales and take payment through integrated merchant processing where your program allows it.']].map(([q,a],i)=>`<details ${i===0?'open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`+ctaBand('Get the best of both worlds','Tell us about your program and we’ll design the right mix of AI and live agents.')}
function how(){return pageHead('How it works','A simple, free process to find and hire the right call center.','meeting',[['How It Works']])+`<section class="sec"><div class="wrap center"><h2>From first form to signed partner</h2>${steps()}</div></section><section class="sec bg"><div class="wrap g2"><div><h2>What you get with a free consultation</h2><ul class="checks"><li><span>A clear written brief of your requirements</span></li><li><span>A custom proposal with pricing and service targets</span></li><li><span>A launch plan and onboarding timeline</span></li><li><span>Guidance on contracts, pricing models and launch plans</span></li><li><span>Options to add AI agents through Xovra.ai</span></li></ul><a class="btn btn-p" href="#get-matched">Get started</a></div><div class="photo"><img loading="lazy" src="${img('laptops')}" alt=""></div></div></section>`+faqBlock(4)}
function why(){return pageHead('Why CallConnect.Net?','A dedicated team built around your program, with clear pricing and results you can see.','handshake',[['Why CallConnect.Net']])+`<section class="sec"><div class="wrap"><div class="g3">${SIX.map(([t,i,d],n)=>`<div class="card ${n%2?'gr':''}"><div class="ic">${ic(i)}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section><section class="sec bg"><div class="wrap g2"><div class="photo"><img loading="lazy" src="${img('woman')}" alt=""></div><div><h2>Results you can see</h2><p class="lead">Every program comes with agreed service targets, quality monitoring and regular reporting, so you always know how your customers are being treated and what you’re getting for your budget.</p><a class="btn btn-p" href="#get-matched">Get a Free Quote</a></div></div></section>`+ctaBand()}
function costs(){return pageHead('Call center costs &amp; pricing models','How call centers price their work, what drives the cost, and what to look for in a quote.','analytics',[['Resources'],['Call Center Costs']])+`<section class="sec"><div class="wrap side"><div class="prose"><h2>What drives call center pricing</h2><ul class="checks"><li><span><b>Complexity:</b> technical, regulated or sales work needs more skilled agents.</span></li><li><span><b>Languages:</b> rare languages and bilingual agents cost more.</span></li><li><span><b>Hours:</b> 24/7, weekends and holidays add cost.</span></li><li><span><b>Dedicated vs. shared agents:</b> dedicated teams cost more but know your business deeply.</span></li><li><span><b>Technology:</b> platforms, AI agents, integrations and reporting.</span></li></ul>
 <h2>Common pricing models</h2><h3>Per agent hour</h3><p>The most common model for dedicated teams. Predictable and simple.</p><h3>Per minute</h3><p>Pay only for talk time. Suits variable or low volume, usually on shared teams.</p><h3>Per call or contact</h3><p>A fixed price per handled interaction. Easy to budget; make sure quality targets are in the contract.</p><h3>Per result</h3><p>Pay per sale, lead or appointment. Strong alignment for outbound programs.</p>
 <h2>Compare the total cost</h2><p>Ask every provider about setup fees, training time, technology fees and minimum commitments. Then look at cost per result, not just the headline rate. Our quotes are all-in and written in plain English.</p><p><a href="#blog/call-center-pricing-models">Read: Call center pricing models explained →</a></p></div>${aside('Get a clear quote','Tell us about your program and we’ll send an all-in quote with service targets.')}</div></section>`}
function faqBlock(n){return `<section class="sec"><div class="wrap" style="max-width:860px"><div class="center"><span class="eyebrow">FAQs</span><h2>Frequently asked questions</h2></div><div class="faq" style="margin-top:32px">${D.faqs.slice(0,n||99).map(([q,a],i)=>`<details ${i===0?'open':''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>${n?`<p class="center"><a href="#faqs"><b>See all FAQs →</b></a></p>`:''}</div></section>`}
function faqs(){return pageHead('Frequently asked questions','Everything you need to know about finding a call center through CallConnect.Net.','office',[['FAQs']])+faqBlock()+ctaBand()}
function blog(cat){const P=cat?D.posts.filter(p=>slug(p.c)===cat):D.posts;const cats=[...new Set(D.posts.map(p=>p.c))];
 return pageHead('The CallConnect blog','Practical advice on outsourcing, AI, customer experience and pricing.','meeting',[['Blog']])+`<section class="sec"><div class="wrap"><div class="chips" style="margin-bottom:32px"><a class="chip ${!cat?'on':''}" href="#blog" style="text-decoration:none">All</a>${cats.map(c=>`<a class="chip ${cat===slug(c)?'on':''}" href="#blog-cat/${slug(c)}" style="text-decoration:none">${esc(c)}</a>`).join('')}</div><div class="g3">${P.map(blogCard).join('')}</div></div></section>`}
function post(s){const p=D.posts.find(x=>x.s===s);if(!p)return notFound();
 const body=p.b.map(t=>t.startsWith('## ')?`<h2>${esc(t.slice(3))}</h2>`:`<p>${esc(t)}</p>`).join('');
 return pageHead(esc(p.t),esc(p.x),p.img,[['Blog','#blog'],[p.c,'#blog-cat/'+slug(p.c)]])+`<section class="sec"><div class="wrap side"><article class="prose"><img src="${img(p.img)}" alt="" style="border-radius:20px;margin-bottom:28px;aspect-ratio:16/9;object-fit:cover;width:100%">${body}<div class="ctaside"><h2>Want help putting this into practice?</h2><p>Get free advice and quotes from call centers that fit your needs.</p><a class="btn btn-w" href="#get-matched">Get a Free Quote</a></div><h3 style="margin-top:48px">More articles</h3><div class="g3" style="grid-template-columns:1fr 1fr">${D.posts.filter(x=>x.s!==s).slice(0,2).map(blogCard).join('')}</div></article>${aside()}</div></section>`}
function about(){return pageHead('About CallConnect.Net','Call center, AI and back office services that make every customer conversation count.','team',[['About Us']])+`<section class="sec"><div class="wrap g2"><div><span class="eyebrow">Our mission</span><h2>Make outsourcing your customer conversations simple and safe</h2><p class="lead">Your call center is the voice of your brand. We built CallConnect.Net to give growing businesses trained agents, modern technology and honest reporting, without the cost and hassle of building it themselves.</p><p>We also operate three house brands, Healthnet360, StudentCarta and 911BusinessLoans, and we are the Official Call Partner of Xovra.ai.</p><div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-p" href="#get-matched">Get a Free Quote</a><a class="btn btn-o" href="#house-brands">Our house brands</a></div></div><div class="photo"><img loading="lazy" src="${img('office2')}" alt=""></div></div></section>`+expertise(1)+ctaBand()}
function search(q){q=decodeURIComponent(q||'').trim();const L=q.toLowerCase();const hits=[];
 const add=(t,c,h,d)=>{if((t+' '+(d||'')+' '+c).toLowerCase().includes(L))hits.push({t,c,h,d})};
 if(L){SVC.forEach(x=>add(x.n,'Service','#service/'+x.s,x.d));IND.forEach(x=>add(x.n,'Industry','#industry/'+x.s,x.d));D.brands.forEach(b=>add(b.n,'House brand','#house-brands/'+b.id,b.tag+' '+b.desc));D.posts.forEach(p=>add(p.t,'Article','#blog/'+p.s,p.x+' '+p.b.join(' ')));D.faqs.forEach(([a,b])=>add(a,'FAQ','#faqs',b));[['Our team & expertise','Resource','#expertise','financing student loans debt consolidation mortgage modifications energy healthcare education lead generation customer acquisition conversion'],['Call center costs','Resource','#costs','pricing price cost rates'],['How it works','Resource','#how-it-works','process steps'],['Xovra.ai partnership','Partner','#xovra','ai agents xovra']].forEach(a=>add(...a))}
 return pageHead('Search'+(q?': “'+esc(q)+'”':''),hits.length+' result'+(hits.length===1?'':'s'),'office',[['Search']])+`<section class="sec"><div class="wrap" style="max-width:860px"><form class="form" style="padding:18px;display:flex;gap:10px;margin-bottom:28px" onsubmit="event.preventDefault();location.hash='search/'+encodeURIComponent(this.q.value)"><input name="q" value="${esc(q)}" style="flex:1" placeholder="Search…"><button class="btn btn-b">Search</button></form><div class="sres">${hits.length?hits.slice(0,40).map(h=>`<a href="${h.h}"><small>${h.c}</small><b>${esc(h.t)}</b><br><span>${esc((h.d||'').slice(0,160))}</span></a>`).join(''):`<p>No results. Try a service or an industry, or <a href="#get-matched">tell us what you need</a>.</p>`}</div></div></section>`}
function notFound(){return pageHead('Page not found','That page doesn’t exist. Try the menu or search.','office',[['Not found']])+ctaBand()}

/* ---------- forms ---------- */
function okMsg(h,p){return `<div class="ok"><div class="tick">✓</div><h3>${h}</h3><p style="color:#516173">${p}</p></div>`}
function failMsg(){return `<div class="ok"><div class="tick" style="background:#FFEAE4;color:#C0392B">!</div><h3>Something went wrong.</h3><p style="color:#516173">We couldn’t send your request from the browser. Please email us directly at <a href="mailto:info@CallCenter.net">info@CallCenter.net</a> and we’ll pick it up from there.</p></div>`}
async function submitForm(type,data){
 try{const r=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({formType:type,...data})});return r.ok}catch(e){return false}
}
function serialize(form){const d={};form.querySelectorAll('input,select,textarea').forEach(el=>{if(!el.name&&!el.id)return;const k=el.name||el.id;if(el.type==='checkbox')d[k]=el.checked;else d[k]=el.value});form.querySelectorAll('[data-chips]').forEach(box=>{d[box.dataset.chips]=Array.from(box.querySelectorAll('.chip.on')).map(c=>c.dataset.v)});return d}
const chipSet=(name,arr)=>`<div class="chips" data-chips="${name}">${arr.map(a=>`<button type="button" class="chip" data-v="${esc(a)}">${esc(a)}</button>`).join('')}</div>`;
function getMatched(){const groups=D.services.map(g=>g.g);
 return pageHead('Get a free consultation and quote','Tell us what you need. We’ll design your program and send a clear, all-in quote. Free, with no obligation.','hero',[['Free Quote']])+`<section class="sec"><div class="wrap side"><form class="form" id="gm" novalidate><div class="prog"><i class="on"></i><i></i><i></i></div>
 <div class="fstep on" data-step="1"><h3>1. What do you need help with?</h3><p style="color:#516173;font-size:15px">Choose all that apply.</p>${chipSet('services',['Inbound customer service','Outbound sales','Appointment setting','Lead generation','Technical support','Live chat & text','AI agents (Xovra.ai)','Back office','Collections','Market research','Not sure yet'])}
  <div class="fg" style="margin-top:22px"><label>Industry<select name="industry"><option value="">Choose…</option>${IND.map(i=>`<option>${esc(i.n)}</option>`).join('')}<option>Other</option></select></label><label>Channels<select name="channels"><option value="">Choose…</option><option>Phone only</option><option>Phone + chat/email</option><option>Omnichannel</option><option>Digital only</option></select></label></div></div>
 <div class="fstep" data-step="2"><h3>2. Tell us about the program</h3><div class="fg"><label>Estimated agents needed<select name="agents"><option value="">Choose…</option><option>1–5</option><option>6–15</option><option>16–50</option><option>51–150</option><option>150+</option><option>Not sure</option></select></label><label>Hours of coverage<select name="hours"><option value="">Choose…</option><option>Business hours</option><option>Extended hours</option><option>24/7</option></select></label><label>Languages<input name="lang" placeholder="e.g. English, Spanish"></label><label>Add Xovra.ai AI agents?<select name="xovra"><option value="">Choose…</option><option>Yes, include them in my quote</option><option>Maybe, show me both options</option><option>No, live agents only</option></select></label><label>When do you want to start?<select name="start"><option value="">Choose…</option><option>As soon as possible</option><option>1–3 months</option><option>3–6 months</option><option>Just researching</option></select></label><label class="full">Current setup<select name="current"><option value="">Choose…</option><option>In-house team</option><option>Already outsourced, looking to switch</option><option>Brand new program</option></select></label></div></div>
 <div class="fstep" data-step="3"><h3>3. How can we reach you?</h3><div class="fg"><label>First name<input name="fn" required autocomplete="given-name"></label><label>Last name<input name="ln" required autocomplete="family-name"></label><label>Work email<input name="em" type="email" required autocomplete="email"></label><label>Phone<input name="ph" type="tel" autocomplete="tel"></label><label>Company<input name="co" required autocomplete="organization"></label><label>Website<input name="web" placeholder="https://"></label><label class="full">Anything else we should know?<textarea name="msg"></textarea></label><label class="full cbx"><input type="checkbox" required> I agree to be contacted about my request and accept the Privacy Policy.</label></div></div>
 <div class="ferr" id="gmerr"></div><div class="fnav"><button type="button" class="btn btn-o" id="gmBack" style="visibility:hidden">← Back</button><button type="button" class="btn btn-p" id="gmNext">Continue →</button></div></form>${aside('What happens next','An advisor reviews your request and follows up by email, usually within one business day, then sends your custom proposal.').replace(/<a class="btn btn-p" href="#get-matched">Get a Free Quote<\/a><a class="btn btn-o" href="#how-it-works">How it works<\/a>/,'<a class="btn btn-o" href="#how-it-works">How it works</a>')}</div></section>`}
function partners(){return pageHead('New partner enquiry','Run a call center or contact center? Tell us about your center and the programs you run best.','floor',[['Resources'],['New Partner Enquiry']])+`<section class="sec"><div class="wrap side"><form class="form" id="pf" novalidate><h3>About your center</h3><div class="fg"><label>Company name<input required autocomplete="organization"></label><label>Website<input required placeholder="https://"></label><label>Headquarters country<input required></label><label>Delivery locations<input placeholder="e.g. Manila, Bogotá"></label><label>Number of seats<select required><option value="">Choose…</option><option>Under 50</option><option>50–250</option><option>250–1,000</option><option>1,000+</option></select></label><label>Languages supported<input placeholder="e.g. English, Spanish"></label><label class="full">Services you offer</label></div>${chipSet('svc',['Inbound','Outbound','Appointment setting','Lead generation','Technical support','Chat & text','AI agents','Back office','Collections','Research'])}
 <label style="margin-top:18px">House brand programs you’re interested in</label>${chipSet('brands',D.brands.map(b=>b.n+' ('+b.tag.split(' ')[0].toLowerCase()+')'))}
 <h3 style="margin-top:28px">Your contact details</h3><div class="fg"><label>Full name<input required autocomplete="name"></label><label>Title<input></label><label>Email<input type="email" required autocomplete="email"></label><label>Phone<input type="tel" autocomplete="tel"></label><label class="full">Tell us about your best programs<textarea></textarea></label><label class="full cbx"><input type="checkbox" required> I confirm the information is accurate and accept the Partner Terms and Privacy Policy.</label></div><div class="ferr"></div><button class="btn btn-p" style="margin-top:18px">Submit application</button></form>
 <aside class="aside"><h3>Why partner with us</h3><ul class="checks" style="font-size:15px"><li><span>Programs from businesses ready to outsource</span></li><li><span>Access to house brand programs in healthcare, education and business lending</span></li><li><span>AI + human programs with Xovra.ai</span></li><li><span>No cost to apply</span></li></ul><div class="mini">${seal()}<span><b style="color:#0A2342">Official Call Partner of Xovra.ai</b></span></div></aside></div></section>`}
function careers(){return pageHead('Careers &amp; job information','Interested in working on customer support, sales or AI programs? Tell us about yourself.','agent',[['Resources'],['Careers']])+`<section class="sec"><div class="wrap side"><form class="form" id="jf" novalidate><h3>Job inquiry</h3><div class="fg"><label>Full name<input required autocomplete="name"></label><label>Email<input type="email" required autocomplete="email"></label><label>Country<input required></label><label>Role you’re interested in<select required><option value="">Choose…</option><option>Customer service agent</option><option>Sales agent</option><option>Technical support</option><option>Team leader / supervisor</option><option>Other</option></select></label><label>Languages<input></label><label>Remote or on-site<select><option>Either</option><option>Remote</option><option>On-site</option></select></label><label class="full">About your experience<textarea></textarea></label><label class="full cbx"><input type="checkbox" required> I accept the Privacy Policy.</label></div><div class="ferr"></div><button class="btn btn-p" style="margin-top:18px">Send inquiry</button></form>${aside('Run a call center?','Tell us about your center and the programs you run best.').replace('href="#get-matched">Get a Free Quote','href="#partners">Become a Partner')}</div></section>`}
function contact(){return pageHead('Contact us','Questions about finding a call center, our house brands or partnering with us? Send us a message.','phone',[['Contact']])+`<section class="sec"><div class="wrap side"><form class="form" id="cf" novalidate><div class="fg"><label>Full name<input required autocomplete="name"></label><label>Email<input type="email" required autocomplete="email"></label><label>Company<input autocomplete="organization"></label><label>Topic<select required><option value="">Choose…</option><option>Finding a call center</option><option>House brands</option><option>Becoming a partner</option><option>Xovra.ai partnership</option><option>Media</option><option>Other</option></select></label><label class="full">Message<textarea required></textarea></label><label class="full cbx"><input type="checkbox" required> I accept the Privacy Policy.</label></div><div class="ferr"></div><button class="btn btn-p" style="margin-top:18px">Send message</button></form><aside class="aside"><h3>Other ways to reach us</h3><p style="font-size:15px;color:#516173">Email <a href="mailto:info@CallCenter.net">info@CallCenter.net</a></p><p style="font-size:15px;color:#516173">Call centers: use the <a href="#partners">New Partner form</a>.</p><a class="btn btn-p" href="#get-matched">Get a Free Quote</a><div class="mini">${seal()}<span><b style="color:#0A2342">Official Call Partner of Xovra.ai</b></span></div></aside></div></section>`}
const LEGAL={
 privacy:{t:'Privacy Policy',sub:'How CallConnect.Net collects, uses and protects your information.',body:`
  <p><em>Last updated December 11, 2026.</em> We review this policy regularly and will post material changes here.</p>
  <h2>Who we are</h2><p>CallConnect.Net ("we", "us") operates this website and provides outsourced contact center, AI and back-office services to businesses. If you have questions about this policy, email <a href="mailto:info@CallCenter.net">info@CallCenter.net</a>.</p>
  <h2>What we collect</h2>
  <ul>
   <li><b>Information you give us</b> through the Get a Free Quote, New Partner, Careers and Contact forms: your name, work email, phone number, company, website and the details you share about your program or application.</li>
   <li><b>Automatically collected information</b> when you browse the site: IP address, approximate location (city or region), browser and device type, pages viewed and referrers. We use this to keep the site secure and to measure how well it works.</li>
   <li><b>Cookies and similar technologies.</b> See our <a href="/cookies">Cookie Policy</a>.</li>
  </ul>
  <h2>How we use your information</h2>
  <ul>
   <li>To respond to your enquiry, prepare proposals, and run the services you ask us about.</li>
   <li>To operate, secure and improve the website.</li>
   <li>To send occasional, relevant updates about our services, if you ask us to. You can opt out at any time.</li>
   <li>To meet legal, tax and contractual obligations.</li>
  </ul>
  <h2>Who we share it with</h2><p>We share personal information only with trusted service providers who help us run the business — for example, email, analytics, customer-relationship, cloud hosting and payment providers. They act under written agreements and only for the purposes we authorise. We do not sell personal information.</p>
  <h2>Where it lives</h2><p>Our systems and providers are based primarily in the United States. If you contact us from another country, your information is transferred to and processed in the United States under appropriate safeguards.</p>
  <h2>How long we keep it</h2><p>We keep enquiry and contact information for as long as the relationship is active, and for a reasonable period afterwards to meet legal and operational needs. Candidate information is kept only as long as needed for the role and any future openings you consent to.</p>
  <h2>Your rights</h2><p>Depending on where you live, you may have the right to access, correct, delete, restrict, port or object to our use of your personal information, and to withdraw consent. To exercise any of these, email <a href="mailto:info@CallCenter.net">info@CallCenter.net</a>. We will respond within the time our local law requires.</p>
  <p><b>California residents (CCPA/CPRA):</b> we do not sell or share personal information for cross-context behavioural advertising, and we do not use sensitive personal information for inferring characteristics.</p>
  <p><b>EU/UK residents (GDPR/UK GDPR):</b> our lawful bases are legitimate interests, your consent where required, and performance of a contract. You can also complain to your supervisory authority.</p>
  <h2>Security</h2><p>We use administrative, technical and physical safeguards appropriate to the sensitivity of the information. No system is perfectly secure, so we also train our team, limit access on a need-to-know basis and review providers.</p>
  <h2>Children</h2><p>The site is not intended for children under 16 and we do not knowingly collect their information.</p>
  <h2>Changes to this policy</h2><p>When we make material changes we will update the date above and, where appropriate, let affected users know by other means.</p>
  <h2>Contact</h2><p>CallConnect.Net · <a href="mailto:info@CallCenter.net">info@CallCenter.net</a> · <a href="mailto:info@CallCenter.net">info@CallCenter.net</a></p>`},
 terms:{t:'Terms of Use',sub:'The terms that apply when you use this website.',body:`
  <p><em>Last updated December 11, 2026.</em></p>
  <h2>Agreement to these terms</h2><p>By using CallConnect.Net ("the site") you agree to these terms. If you do not agree, please do not use the site.</p>
  <h2>Who we are</h2><p>The site is operated by CallConnect.Net. Separate written agreements govern any contact center, AI or back-office services we provide. Nothing on the site is an offer to enter such a contract.</p>
  <h2>Using the site</h2>
  <ul>
   <li>Use it for lawful, personal or business purposes only.</li>
   <li>Do not attempt to probe, scan, test the vulnerability of or breach the security of the site, or interfere with its operation.</li>
   <li>Do not scrape, mass-download or use automated means to access the site in a way that burdens it.</li>
   <li>Do not submit unlawful, infringing, misleading or harmful content through our forms.</li>
  </ul>
  <h2>Our content</h2><p>The text, graphics, logos, images and software on the site are owned by or licensed to CallConnect.Net and are protected by applicable intellectual-property laws. You may view and share links to the site. Any other use requires our prior written permission.</p>
  <h2>Third-party links and services</h2><p>The site may link to or integrate with third-party websites and services, including our partner Xovra.ai. We are not responsible for their content, policies or practices.</p>
  <h2>Forms and enquiries</h2><p>Information you submit through our forms is handled as described in our <a href="/privacy">Privacy Policy</a>. We aim to respond to enquiries within one business day but do not guarantee it.</p>
  <h2>No warranties</h2><p>The site is provided "as is" and "as available." To the fullest extent permitted by law, CallConnect.Net disclaims all warranties, express or implied, including fitness for a particular purpose, merchantability and non-infringement.</p>
  <h2>Limitation of liability</h2><p>To the fullest extent permitted by law, CallConnect.Net and its officers, employees and contractors are not liable for any indirect, incidental, consequential, special or punitive damages, or any loss of profits or revenues, arising out of or related to your use of the site.</p>
  <h2>Indemnity</h2><p>You agree to indemnify and hold CallConnect.Net harmless from claims arising out of your violation of these terms or your misuse of the site.</p>
  <h2>Governing law</h2><p>These terms are governed by the laws of the State of Delaware, United States, without regard to its conflict-of-laws rules. Any dispute arising under them is subject to the exclusive jurisdiction of the state and federal courts sitting in Delaware.</p>
  <h2>Changes</h2><p>We may update these terms from time to time. The "last updated" date shows when. Continued use of the site after a change means you accept the updated terms.</p>
  <h2>Contact</h2><p>Questions about these terms: <a href="mailto:info@CallCenter.net">info@CallCenter.net</a>.</p>`},
 cookies:{t:'Cookie Policy',sub:'What we store on your device, and how to manage it.',body:`
  <p><em>Last updated December 11, 2026.</em></p>
  <h2>What cookies are</h2><p>Cookies are small text files that a website places on your device. Similar technologies include local storage, pixels and SDKs. We use "cookie" below to cover all of them.</p>
  <h2>Why we use them</h2>
  <ul>
   <li><b>Strictly necessary:</b> to remember your choices (for example, that you accepted or declined non-essential cookies) and to keep the site secure. These are always on.</li>
   <li><b>Analytics:</b> to measure how people use the site and to improve it. We only load analytics after you accept, through the banner at the bottom of the site.</li>
  </ul>
  <h2>Cookies we set</h2>
  <ul>
   <li><code>cc_consent</code> — remembers whether you accepted or declined non-essential cookies. Set in browser local storage. Essential.</li>
   <li><code>_vercel_insights</code> (and related) — anonymous usage measurement through Vercel Web Analytics. Loaded only after you accept.</li>
  </ul>
  <h2>Cookies set by partners</h2><p>We embed fonts from Google Fonts, which may make a request to Google's servers; see <a href="https://policies.google.com/privacy" rel="noopener">Google's Privacy Policy</a>. No advertising cookies are set by this site.</p>
  <h2>How to manage cookies</h2><p>You can accept or decline non-essential cookies using the banner at the bottom of the site. To change your choice later, clear <code>cc_consent</code> from your browser's site data. You can also control cookies through your browser settings.</p>
  <h2>Do Not Track</h2><p>We honour the "Do Not Track" and "Global Privacy Control" signals where offered by your browser by treating them as a decline of non-essential cookies.</p>
  <h2>Contact</h2><p>Questions: <a href="mailto:info@CallCenter.net">info@CallCenter.net</a>.</p>`}};
function legal(kind){const L=LEGAL[kind]||LEGAL.privacy;return pageHead(L.t,L.sub,'office',[[L.t]])+`<section class="sec"><div class="wrap prose">${L.body}</div></section>`}

/* ---------- footer ---------- */
$('#foot').innerHTML=`<div class="wrap"><div class="fgrid"><div><a class="logo" href="#home">${LOGO}<span>CallConnect<b>.Net</b></span></a><p>Call center, AI and back office services for growing businesses.</p><address style="font-style:normal;font-size:14px;color:#b9cde3;margin:14px 0;line-height:1.7"><a href="mailto:info@CallCenter.net" style="display:inline">info@CallCenter.net</a></address><div class="fseal">${seal()}<div><b>Official Call Partner</b>of Xovra.ai</div></div></div>
 <div><h4>Quick links</h4><a href="#services">Services</a><a href="#industries">Industries</a><a href="#faqs">FAQs</a><a href="#blog">Blog</a><a href="#cookies">Cookie Policy</a></div>
 <div><h4>House brands</h4>${D.brands.map(b=>`<a href="#house-brands/${b.id}">${b.n}</a>`).join('')}<a href="#xovra">Xovra.ai partnership</a></div>
 <div><h4>About us</h4><a href="#why-callconnect">Why CallConnect.Net</a><a href="#about">About Us</a><a href="#expertise">Our Team &amp; Expertise</a><a href="#how-it-works">How It Works</a><a href="#costs">Call Center Costs</a><a href="#careers">Job Information</a></div>
 <div><h4>Contact us</h4><a href="#contact">Contact</a><a href="#get-matched">Free Strategy Session</a><a href="#partners">New Partner Enquiry</a><a href="mailto:info@CallCenter.net">info@CallCenter.net</a></div></div>
 <div class="fbot"><span>© ${new Date().getFullYear()} CallConnect.Net. All rights reserved.</span><div><a href="#privacy">Privacy Policy</a><a href="#terms">Terms of Use</a><a href="#cookies">Cookies</a></div></div></div>`;

/* ---------- router ---------- */
function currentHash(){
 if(typeof location==='undefined')return'home';
 if(location.hash&&location.hash!=='#')return decodeURIComponent(location.hash.slice(1));
 return pathToHash(location.pathname);
}
function route(){const h=currentHash();const [a,b]=h.split(/\/(.*)/s);$('#mnav')&&$('#mnav').classList.remove('on');let html;
 switch(a){case'':case'home':html=home();break;case'services':html=services();break;case'service':html=service(b);break;case'industries':html=industries();break;case'industry':html=industry(b);break;case'house-brands':html=b?brand(b):brands();break;case'xovra':html=xovra();break;case'how-it-works':html=how();break;case'why-callconnect':html=why();break;case'costs':html=costs();break;case'faqs':html=faqs();break;case'blog':html=b?post(b):blog();break;case'blog-cat':html=blog(b);break;case'about':html=about();break;case'expertise':html=expertisePage();break;case'get-matched':html=getMatched();break;case'partners':html=partners();break;case'careers':html=careers();break;case'contact':html=contact();break;case'privacy':case'terms':case'cookies':html=legal(a);break;case'search':html=search(b);break;default:html=notFound()}
 app.innerHTML=html;document.title=(a&&a!=='home'?(($('#app h1')||{}).textContent||'')+' | ':'')+'CallConnect.Net';try{scrollTo(0,0)}catch(e){}if(a==='get-matched')gmInit()}
/* Intercept same-origin link clicks: convert hash hrefs to clean pathnames via pushState. */
document.addEventListener('click',function(e){
 const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
 if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
 if(a.target&&a.target!=='_self')return;
 const href=a.getAttribute('href');if(!href)return;
 if(href.startsWith('mailto:')||href.startsWith('tel:')||href.startsWith('http://')||href.startsWith('https://')||href.startsWith('//'))return;
 if(!href.startsWith('#')&&!href.startsWith('/'))return;
 e.preventDefault();
 const nextPath=href.startsWith('#')?hashToPath(href):href;
 if(location.pathname+location.search!==nextPath){try{history.pushState(null,'',nextPath)}catch(err){}}
 if(location.hash){try{history.replaceState(null,'',location.pathname+location.search)}catch(err){}}
 route();
});
addEventListener('popstate',route);
addEventListener('hashchange',route);
route();

/* ---------- form behavior ---------- */
document.addEventListener('click',e=>{const c=e.target.closest('.chip[data-v]');if(c)c.classList.toggle('on')});
function check(scope){let bad=0;scope.querySelectorAll('[required]').forEach(i=>{const no=i.type==='checkbox'?!i.checked:!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value));i.classList.toggle('bad',no);if(no)bad++});return !bad}
var GS=1;function gmInit(){GS=1;const f=$('#gm');if(!f)return;const show=()=>{f.querySelectorAll('.fstep').forEach(s=>s.classList.toggle('on',+s.dataset.step===GS));f.querySelectorAll('.prog i').forEach((p,i)=>p.classList.toggle('on',i<GS));$('#gmBack').style.visibility=GS>1?'visible':'hidden';$('#gmNext').textContent=GS<3?'Continue →':'Get my free quote';$('#gmerr').textContent=''};
 $('#gmBack').onclick=()=>{GS--;show();f.scrollIntoView({behavior:'smooth'})};
 $('#gmNext').onclick=async()=>{if(GS===1&&!f.querySelector('[data-chips="services"] .on')){$('#gmerr').textContent='Pick at least one service (or “Not sure yet”).';return}
  if(GS<3){GS++;show();f.scrollIntoView({behavior:'smooth'});return}
  if(!check(f.querySelector('[data-step="3"]'))){$('#gmerr').textContent='Please fill in the highlighted fields.';return}
  const fn=f.fn.value.trim();$('#gmNext').disabled=true;$('#gmNext').textContent='Sending…';
  const ok=await submitForm('quote',serialize(f));
  if(ok)f.innerHTML=okMsg('Thanks, '+esc(fn)+'. Your request is in.','An advisor will review your needs and email you within one business day with next steps.');
  else f.innerHTML=failMsg()};show()}
document.addEventListener('submit',async e=>{const f=e.target;if(!['pf','jf','cf'].includes(f.id))return;e.preventDefault();if(!check(f)){f.querySelector('.ferr').textContent='Please fill in the highlighted fields.';return}
 const btn=f.querySelector('button[type="submit"],button.btn-p');if(btn){btn.disabled=true;btn.textContent='Sending…'}
 const ok=await submitForm(f.id==='pf'?'partner':f.id==='jf'?'career':'contact',serialize(f));
 if(ok)f.innerHTML=okMsg(f.id==='pf'?'Application received':f.id==='jf'?'Inquiry received':'Message sent',f.id==='pf'?'We review every partner application and will follow up by email.':'Thanks for reaching out. We’ll reply by email.');
 else f.innerHTML=failMsg()});

/* ---------- cookie consent + analytics gate ---------- */
function ccClearBars(){document.querySelectorAll('#ccBar').forEach(n=>n.remove())}
(function(){
 if(typeof localStorage==='undefined')return;
 ccClearBars();
 if(localStorage.getItem('cc_consent')==='yes'){loadAnalytics();return}
 if(localStorage.getItem('cc_consent')==='no')return;
 const bar=document.createElement('div');bar.id='ccBar';bar.setAttribute('role','region');bar.setAttribute('aria-label','Cookie consent');
 bar.innerHTML='<div><b>We use a few cookies.</b> Essential ones to run the site, plus optional analytics so we can improve it. <a href="/cookies">Learn more</a>.</div><div class="ccBtns"><button type="button" class="btn btn-o" id="ccNo">Decline</button><button type="button" class="btn btn-p" id="ccYes">Accept</button></div>';
 document.body.appendChild(bar);
 bar.querySelector('#ccYes').onclick=()=>{localStorage.setItem('cc_consent','yes');ccClearBars();loadAnalytics()};
 bar.querySelector('#ccNo').onclick=()=>{localStorage.setItem('cc_consent','no');ccClearBars()};
})();
function loadAnalytics(){
 if(window.__ccAnalyticsLoaded)return;window.__ccAnalyticsLoaded=true;
 const s=document.createElement('script');s.defer=true;s.src='/_vercel/insights/script.js';s.setAttribute('data-domain','callcenternet.vercel.app');
 document.head.appendChild(s);
}
})();
