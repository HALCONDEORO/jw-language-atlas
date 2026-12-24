'use strict';
const svgNS='http://www.w3.org/2000/svg';
const get=id=>document.getElementById(id);
const create=(tag,cls,text)=>{const e=document.createElement(tag); if(cls)e.className=cls;if(text)e.textContent=text;return e;};
const svg=(name,attributes)=>{const e=document.createElementNS(svgNS,name);for(const [k,v] of Object.entries(attributes))e.setAttribute(k,v);return e;};
const normalize=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
const map=get('map'), byID=new Map(), markers=new Map();
const whole=[0,-20,960,393], focused=[229,23,500,297], close=[353,32,255,270]; let zoom=0, mode='map', selected='ESP', shown=[];
const countryNames=new Map(window.atlas.map(c=>[c.id,c]));
const families=window.families;
for(const [id,family] of Object.entries(families)){
 const option=create('option',null,family.name);option.value=id;get('family').append(option);
}
for(const item of window.atlasUpdates){
 const li=create('li'), time=create('time',null,item.date);time.dateTime=item.date;
 li.append(time,create('strong',null,item.label),create('p',null,item.note));get('update-items').append(li);
}
for(let x=75;x<=900;x+=90)get('graticule').append(svg('path',{d:`M${x},8V373`,class:'gridline'}));
for(let y=45;y<=365;y+=53)get('graticule').append(svg('path',{d:`M0,${y}H960`,class:'gridline'}));
for(const [id,name,d] of window.world){
  const feature=svg('path',{d,class:'country'}); const t=svg('title',{}); t.textContent=name; feature.append(t);
  if(countryNames.has(id))feature.addEventListener('click',()=>shown.some(c=>c.id===id)&&select(id));
  get('land').append(feature);byID.set(id,feature);
}
for(const c of window.atlas){
 const g=svg('g',{class:'marker',transform:`translate(${c.at.join(' ')})`,role:'button',tabindex:'0','aria-label':c.name,'aria-pressed':'false'});
 g.append(svg('circle',{r:'8'}));const label=svg('text',{x:c.label[0],y:c.label[1],'text-anchor':c.label[0]<0?'end':'start','aria-hidden':'true'});label.textContent=c.name;
 g.append(label);g.addEventListener('click',()=>select(c.id));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(c.id);}});get('markers').append(g);markers.set(c.id,g);
}
const countryButtons=new Map();
for(const c of window.atlas){const b=create('button',null,c.name);b.type='button';b.addEventListener('click',()=>select(c.id));get('countries').append(b);countryButtons.set(c.id,b);}
function link(url,text){const a=create('a',null,text);a.href=url;return a;}
function sourceLinks(l){
 const p=create('div','sources');p.append(link(l.source,l.sourceLabel+' · '+l.sourceDate));
 const item=l.publication;
 if(item){const q=create('p','publication');q.append(create('strong',null,'Publication: '),link(item.url,item.title),create('span',null,' · '+item.date));p.append(q);}
 else p.append(create('p','publication','Dated publication not yet verified'));
 const sample=l.meetingSample;
 if(sample!==undefined){
   const info=create('div','publication');
   info.append(create('p',null,'Observed in the meeting locator, not a national total · 2026-12-24'));
   if(sample){
     const groupText=sample.groups ? `${sample.groups} explicitly labeled ${sample.groups===1?'group':'groups'}.` : 'No observed card carried a group label.';
     info.append(create('p',null,`${sample.cards} distinct cards linked to Spain in the sampled views. ${groupText} ${sample.untyped} without an explicit type. No observed card carried a congregation label.`));
     const detail=create('details',null), items=create('ul');
     detail.append(create('summary',null,'Sampled views and counting method'));
     detail.append(create('p',null,'The view may change. Links identify search criteria, not saved snapshots. A search location does not define the country or region of every card. Only cards with a verified Spanish address were counted; matching cards across these views were counted once.'));
     for(const view of sample.views){const li=create('li');li.append(link(view.url,view.location),create('span',null,` · ${view.observedCards} Spanish cards observed · ${view.observedAt.replace('T',' ').replace('Z',' UTC')}`));items.append(li);}
     detail.append(items,link('https://hub.jw.org/meetings/en/help','How the locator works'));info.append(detail);
   }else info.append(create('p',null,'This exact language filter was not found. The locator offers “Portuguese,” but its match to “Portuguese (Portugal)” was not verified.'));
   p.append(info);
 }
 const official=l.officialFigure;
 if(official){
   const o=create('p','publication');
   o.append(create('strong',null,'Separate official JW report: '),create('span',null,`${official.congregations} congregations; ${official.groups===null?'number of groups not reported':official.groups+' groups'}. `),link(official.url,`Published ${official.date}`),create('span',null,'. These dated figures are not added to the locator sample.'));
   p.append(o);
 }
 return p;
}
function familyChip(l){const f=families[l.family], chip=create('span','family-chip',f.name);chip.style.setProperty('--family',f.color);return chip;}
function select(id){if(id==='CHL'||selected==='CHL'){zoom=0;}selected=id;render();drawZoom();}
function filters(){
  const q=normalize(get('search').value), family=get('family').value;
  return window.atlas.map(c=>({...c,languages:c.languages.filter(l=>(!family||l.family===family)&&(!q||[c.name,...(c.aliases||[])].some(name=>normalize(name).includes(q))||normalize(l.name).includes(q)))})).filter(c=>c.languages.length);
}
function render(){
 shown=filters(); get('map-key-gap').textContent=(get('family').value||get('search').value.trim())?'No match or no verified data':'No verified data'; if(!shown.some(c=>c.id===selected))selected=shown[0]?.id||null;
 for(const c of window.atlas){
   const current=shown.find(s=>s.id===c.id), visible=!!current, active=c.id===selected;
   const f=new Set(current?.languages.map(l=>l.family));
   const color=f.size===1?families[[...f][0]].color:null;
   byID.get(c.id)?.classList.toggle('featured',visible);byID.get(c.id)?.classList.toggle('active',active);
   const g=markers.get(c.id);g.toggleAttribute('hidden',!visible);g.classList.toggle('active',active);g.setAttribute('aria-pressed',String(active));
   const circle=g.querySelector('circle');circle.style.fill=color||'';
   const mapFeature=byID.get(c.id);if(mapFeature)mapFeature.style.setProperty('--country-family',color||'');
   const b=countryButtons.get(c.id);b.hidden=!visible;b.setAttribute('aria-pressed',String(active));
 }
 get('countries').hidden=!shown.length;
 const country=shown.find(c=>c.id===selected), detail=get('detail');detail.replaceChildren();
 if(country){
  detail.append(create('div','eyekicker',country.region.toUpperCase()),create('h2',null,country.name),create('p','count',`${country.languages.length} documented meeting ${country.languages.length===1?'language':'languages'} in this view`));
  if(country.coverage)detail.append(create('p','count coverage',country.coverage));
  for(const l of country.languages){
   const compact=country.languages.length>8;
   const row=create(compact?'details':'div','entry');
   const title=create(compact?'summary':'h3',null,l.name);
   row.append(title,familyChip(l),create('p',null,l.note),sourceLinks(l));detail.append(row);
  }
 }else detail.append(create('div','eyekicker','SEARCH'),create('h2',null,'No matches'),create('p','count','No documented entries match this search. Try another country or language, or clear the filter.'));
 const rows=get('rows');rows.replaceChildren();const count=shown.reduce((sum,c)=>sum+c.languages.length,0);get('caption').textContent=count?`${count} documented ${count===1?'entry':'entries'} across ${shown.length} ${shown.length===1?'country':'countries'}`:'No matches. Try another search or clear the filter.';
 for(const c of [...shown].sort((a,b)=>a.name.localeCompare(b.name))){for(const l of c.languages){const row=create('tr'), cell=create('td');cell.append(sourceLinks(l));const lang=create('td',null,l.name);lang.append(familyChip(l));row.append(create('td',null,c.name),lang,cell);rows.append(row);}}
}
function drawZoom(){
 map.setAttribute('viewBox',(selected==='CHL'&&zoom>0?(zoom===2?[193,190,258,190]:[105,145,465,245]):zoom===2?close:zoom===1?focused:whole).join(' '));
 const mozLabel=markers.get('MOZ')?.querySelector('text');if(mozLabel){mozLabel.setAttribute('x',zoom===2?'-13':'13');mozLabel.setAttribute('text-anchor',zoom===2?'end':'start');}
 get('minus').disabled=zoom===0;get('plus').disabled=zoom===2;
}
get('plus').addEventListener('click',()=>{if(zoom<2)zoom = window.matchMedia('(max-width:760px)').matches?2:zoom+1;drawZoom();});
get('minus').addEventListener('click',()=>{if(zoom>0)zoom = window.matchMedia('(max-width:760px)').matches?0:zoom-1;drawZoom();});
get('reset').addEventListener('click',()=>{zoom=0;drawZoom();});window.addEventListener('resize',drawZoom);
for(const e of document.querySelectorAll('[data-mode]'))e.addEventListener('click',()=>{
 mode=e.dataset.mode; for(const item of document.querySelectorAll('[data-mode]'))item.setAttribute('aria-pressed',String(item===e));
 get('mapview').hidden=mode!=='map';get('tableview').hidden=mode!=='table';
});
get('search').addEventListener('input',()=>{render();drawZoom();});get('family').addEventListener('change',()=>{render();drawZoom();});drawZoom();render();
