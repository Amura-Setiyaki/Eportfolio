'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const shapes = {
  pin:'<path d="M20 10c0 5.2-8 12-8 12s-8-6.8-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3.5 6 8.5 6.5L20.5 6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
  layers:'<path d="m12 2 10 5.2L12 12 2 7.2Z M2 12l10 5 10-5 M2 17l10 5 10-5"/>',
  file:'<path d="M13.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5Z M13 2v7h7 M8 13h8m-8 4h6"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',
  close:'<path d="m5 5 14 14m0-14L5 19"/>',
  zoom:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5M7 10.5h7m-3.5-3.5v7"/>'
};
const icon = label => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[label]+'</svg>';
$$('[data-icon]').forEach(x=> x.innerHTML=icon(x.dataset.icon));
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fullName = 'Setiyaki Aruma Nandi';
const menu = $('#menu'), nav = $('#nav'), picker = $('#view-label');
function toggleMenu(show) {
  if(show===($('#header').classList.contains('open')))return;
  $('#header').classList.toggle('open',show);
  menu.setAttribute('aria-expanded',show);
  menu.setAttribute('aria-label',show?'Close navigation':'Open navigation');
  menu.innerHTML=icon(show?'close':'menu');
}
function toggleStyles(show) {
  $('#styles').hidden=!show;
  picker.setAttribute('aria-expanded',show);
}
menu.onclick=event=>{
  const opening=menu.getAttribute('aria-expanded')!=='true';
  toggleMenu(opening);
  if(opening && event.detail===0) nav.querySelector('a').focus();
};
picker.onclick=()=>toggleStyles($('#styles').hidden);
document.addEventListener('click',e=>{
  if(!e.composedPath().includes(menu)) toggleMenu(false);
  if(!e.target.closest('.layer-picker')) toggleStyles(false);
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape') return;
  if(!$('#styles').hidden){toggleStyles(false);picker.focus();}
  if($('#header').classList.contains('open')){toggleMenu(false);menu.focus();}
});
document.addEventListener('focusin', e=>{
  if(!e.target.closest('#header')) toggleMenu(false);
  if(!e.target.closest('.layer-picker')) toggleStyles(false);
});
$$('[data-tone]').forEach(b=>b.onclick=()=>{
  $('.landscape').dataset.style=b.dataset.tone;
  $('#current').textContent=b.textContent;
  $$('[data-tone]').forEach(t=>t.setAttribute('aria-pressed',t===b));
  toggleStyles(false);
  picker.focus();
});
function onScroll(){
  $('#header').classList.toggle('filled',scrollY>35);
  const section=$$('main>section').filter(s=>s.getBoundingClientRect().top<=Math.min(190,innerHeight/3)).pop();
  const id= innerHeight+scrollY>=document.documentElement.scrollHeight-4?'contact':(section?.id||'home');
  $$('#nav a, .contact-link').forEach(a=>{
    if(a.hash==='#'+id) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',onScroll);
onScroll();

const more=$('#more');
const initialCount=6;
let expanded=false;
function renderCards(filter='All'){
  const group=projects.filter(p=>filter==='All'||p.category===filter);
  const expandable=filter==='All'&&group.length>initialCount;
  const visible=expandable&&!expanded?group.slice(0,initialCount):group;
  more.hidden=!expandable;
  more.setAttribute('aria-expanded',expanded);
  more.textContent=expanded?'Show fewer projects':'Show all '+group.length+' projects';
  $('#work').innerHTML=visible.map((p,i)=>`
    <article class="card">
      <a href="#project/${p.id}" aria-labelledby="title-${p.id}">
        <div class="cover ${p.id}"><img src="assets/${esc(p.cover)}" alt="${esc(p.alt)}" loading="${i>2?'lazy':'eager'}">
          ${p.secondCover?`<img class="second-cover" src="assets/${esc(p.secondCover)}" alt="${esc(p.secondAlt)}" loading="${i>2?'lazy':'eager'}">`:''}
          ${p.id==='java'?'<div class="scale-labels" aria-hidden="true"><span>5 km</span><span>1 km</span></div>':''}
          <div class="kind">${p.category==='Internships'?'Internship':esc(p.category)}</div>
        </div>
        <h3 id="title-${p.id}">${esc(p.title)}</h3>
      </a>
      <p>${esc(p.summary)}</p>
      <ul class="tags">${p.tags.map(t=>'<li>'+esc(t)+'</li>').join('')}</ul>
    </article>`).join('');
  $('#count').textContent=visible.length+' of '+group.length+(group.length===1?' project shown':' projects shown');
}
more.onclick=()=>{
  expanded=!expanded;
  renderCards();
  if (expanded) {
    const firstNew=$$('.card')[initialCount];
    firstNew.querySelector('a').focus({preventScroll:true});
    firstNew.scrollIntoView({block:'start'});
  } else {
    $('#projects').scrollIntoView();
    $('[data-filter="All"]').focus({preventScroll:true});
  }
};
$$('[data-filter]').forEach(b=>b.onclick=()=>{
  $$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  expanded=false;
  renderCards(b.dataset.filter);
});
renderCards();

const dialog=$('#detail'), content=$('#content');
let returnTo='', opener=null, normalTitle=document.title;
const projectById=id=>projects.find(p=>p.id===id);
const credits=`
  <h2 id="detail-title">Sources &amp; credits</h2>
  <h3>Satellite imagery and coursework</h3>
  <p>The homepage shows a Sentinel-2 Level-2A true-colour image from 22 October 2026. Credit to the European Union. The image contains modified Copernicus Sentinel data (2026) processed with <a href="https://browser.dataspace.copernicus.eu/">Copernicus Browser</a>. The colour filters affect only the appearance of the background.</p>
  <p>The Aceh and Indramayu projects contain modified Copernicus Sentinel data (2025 and 2024) accessed through the <a href="https://dataspace.copernicus.eu/">Copernicus Data Space Ecosystem</a>. I used <a href="https://www.chc.ucsb.edu/data/chirps">CHIRPS precipitation</a> in the Indramayu study. The flood mapping workflow draws on Z. Dabiri’s Advanced Remote Sensing course at the University of Salzburg.</p>
  <p>The image segmentation, London and Salzburg projects use course datasets. The Salzburg thumbnail uses a dark colour treatment. The gallery shows the original map colours.</p>
  <h3>Research and artwork</h3>
  <p>The East Java maps and time series come from our unpublished drought study. The tomato graphical abstract comes from <a href="https://doi.org/10.1016/j.saa.2025.126739">Pamungkas et al.</a> I plotted the comparison charts from the two studies’ results tables. The SpectraGrow logo, app screens and model results belong to our PKM-KC team. The egg detection photos come from our BE1 team report.</p>
  <p>The homepage uses my Gemini-generated portrait. My About me photo comes from my CV. I used ChatGPT to help build the website, translate Indonesian material and draft project descriptions from my reports.</p>
  <h3>Programme and institutions</h3>
  <p>The <a href="https://master-cde.eu/">Copernicus Master in Digital Earth</a> is an Erasmus Mundus Joint Master co-funded by the European Union. Its <a href="https://master-cde.eu/consortium/">partner universities</a> are Paris Lodron University of Salzburg, Université Bretagne Sud and Palacký University Olomouc. My study route takes me to Salzburg and Vannes.</p>
  <p>Institutional logos belong to their respective organisations. The CDE guidelines and my University of Brawijaya report provided the programme and university marks. Other logo sources include <a href="https://newsletter.upm.edu.my/">Universiti Putra Malaysia</a>, <a href="https://sigma.mtsn1kotamalang.sch.id/">MTsN 1 Kota Malang</a>, <a href="https://ippin.org/wp-content/uploads/2025/09/BRIN-logo.jpg">BRIN via IPPIN</a> and <a href="https://www.neliti.com/seameo-biotrop">SEAMEO BIOTROP via Neliti</a>.</p>
  <h3>Typefaces</h3>
  <p>DM Sans and DM Mono are distributed under the SIL Open Font License. <a href="assets/fonts/dm-sans-OFL.txt">DM Sans licence</a> · <a href="assets/fonts/dm-mono-OFL.txt">DM Mono licence</a></p>`;
function showImage(p,n){
  const item=p.images[n];
  const view=(file,alt,title='')=>`<a class="enlarge" href="assets/${esc(file)}" target="_blank" rel="noopener" aria-label="Open full-size ${esc(title||item.label)} in a new tab">${title?`<strong>${esc(title)}</strong>`:''}<img src="assets/${esc(file)}" alt="${esc(alt)}"><span>${icon('zoom')}</span></a>`;
  const pictures=item.pair?`<div class="map-comparison">${view(item.file,item.alt,'Before · 5 km')}${view(item.pair,item.pairAlt,'After · 1 km')}</div>`:view(item.file,item.alt);
  $('#figure').innerHTML=`${pictures}
  <figcaption>${esc(item.caption)} <span>${esc(p.credit||fullName)} · ${esc(p.date)}</span></figcaption>`;
  $$('[data-image]').forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
}
function resultTable(result,heading='Soil and land model performance'){
  return `<figure class="model-table"><table>
    <caption>${esc(heading)}</caption>
    <thead><tr>${result.columns.map(label=>`<th scope="col">${esc(label)}</th>`).join('')}</tr></thead>
    <tbody>${result.rows.map(([label,score,cv])=>`<tr><th scope="row">${esc(label)}</th><td>${esc(score)}</td><td>${esc(cv)}</td></tr>`).join('')}</tbody>
  </table><figcaption>${esc(result.note)}</figcaption></figure>`;
}
function modelChart(chart){
  const isPercent=chart.unit==='Accuracy';
  const display=x=>isPercent?x+'%':Number(x).toFixed(3);
  const series=(value,name)=>`
    <div class="series">
      <span class="sr">${name} </span>
      <span class="track" aria-hidden="true"><i style="width:${value*(isPercent?1:100)}%"></i></span>
      <span>${display(value)}</span>
    </div>`;
  return `<figure class="comparison">
    <div class="plot">
      <div class="plot-title">${esc(chart.title)}</div>
      <div class="plot-key"><span>Training</span><span>Test</span><b>${esc(chart.unit)}</b></div>
      ${chart.rows.map(([model,train,test])=>`
      <div class="pair">
        <b>${esc(model)}</b>
        <div>${series(train,'Training')}${series(test,'Test')}</div>
      </div>`).join('')}
    </div><figcaption>${esc(chart.note)}</figcaption></figure>`;
}

function projectDetail(p){
  const other=projectById(p.related);
  return `<h2 id="detail-title">${esc(p.title)}</h2>
    <div class="byline">${fullName} · ${esc(p.date)}<br>${esc(p.context)}</div>
    <p class="lead">${esc(p.summary)}</p>
    ${p.images?.length?`<div class="gallery gallery-${p.id}">
       <div ${p.images.length===1?"hidden":""} class="choices" role="group" aria-label="Select a figure">${p.images.map((item,n)=>`<button data-image="${n}">${esc(item.label)}</button>`).join('')}</div>
       <figure id="figure" aria-live="polite"></figure>
    </div>`:''}
    ${p.chart?modelChart(p.chart):''}
    <h3>Approach</h3><p>${esc(p.method)}</p>
    <h3>Findings</h3><p>${esc(p.outcome)}</p>
    ${p.results?resultTable(p.results):''}
    ${p.crops?`<details class="crop-details"><summary>Results for all 11 crops <span>${icon('plus')}</span></summary>${resultTable(p.crops,'Crop recommendations')}</details>`:''}
    ${p.stats?`<figure><div class="stats">${p.stats.map(([value,key])=>`<div><strong>${esc(value)}</strong><span>${esc(key)}</span></div>`).join('')}</div><figcaption>${esc(p.caption)} <span>${esc(p.credit||fullName)} · ${esc(p.date)}</span></figcaption></figure>`:''}
    <div class="reflection"><h3>What I learned</h3><p>${esc(p.reflection)}</p>
    <h3>Next step</h3><p>${esc(p.next)}</p></div>
    <h3>Sources</h3><ul class="sources">${p.sources.map(([label,url])=>`<li>${url?`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`:esc(label)}</li>`).join('')}</ul>
    ${other?`<div class="related">Related project <a href="#project/${other.id}">${esc(other.title)}</a></div>`:''}`;
}
function route(previous){
  const id=location.hash.slice(1);
  const p=id.startsWith('project/')?projectById(id.slice(8)):null;
  if(!p && id!=='credits'){
    if(dialog.open) dialog.close();
    document.title=normalTitle;
    return;
  }
  if(!dialog.open) {
    returnTo=previous ?? (p?'#projects':'#home');
    opener=document.activeElement;
  }
  $('#detail-label').textContent=p?(p.category==='Internships'?'Internship':p.category):'ePortfolio';
  content.innerHTML=p?projectDetail(p):credits;
  if(p?.images?.length) {
    showImage(p,0);
    $$('[data-image]').forEach(b=>b.onclick=()=>showImage(p,Number(b.dataset.image)));
  }
  document.title=(p?p.title:'Sources & credits')+' | '+fullName;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('#close').focus({preventScroll:true});
}
function closeDetail(){
  dialog.close();
  history.replaceState(null,'',location.href.split('#')[0]+returnTo);
  document.title=normalTitle;
  if(opener && opener!==document.body)opener.focus({preventScroll:true});
  else if(returnTo)document.getElementById(returnTo.slice(1))?.scrollIntoView();
}
$('#close').onclick=closeDetail;
dialog.addEventListener('cancel',e=>{e.preventDefault();closeDetail();});
dialog.addEventListener('click',e=>{
  const r=dialog.getBoundingClientRect();
  if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closeDetail();
});
dialog.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#project/"]');
  if(!a)return;
  e.preventDefault();
  history.replaceState(null,'',a.hash);
  route();
});
addEventListener('hashchange',e=>route(new URL(e.oldURL).hash));
route();
$('#copy').onclick=async()=>{
  const address=$('.contact-options>a').textContent;
  try {
    await navigator.clipboard.writeText(address);
    $('#copied').textContent='Email address copied';
  }catch{
    const r=document.createRange();
    r.selectNodeContents($('.contact-options>a'));
    const selection=window.getSelection();
    selection.removeAllRanges();selection.addRange(r);
    $('#copied').textContent='Email selected. Use your device’s copy command.';
  }
  setTimeout(()=>$('#copied').textContent='',4500);
};
