const spain = 'https://www.jw.org/en/news/region/spain/The-Good-News-According-to-Matthew-and-Acts-of-Apostles-Released-in-Three-Languages-in-Spain/';
window.atlas = [
 {id:'ESP', name:'Spain', at:[470,100], label:[11,36], region:'Europe', languages:[
  {name:'Basque', note:'Matthew and Acts were released in Basque in Spain and made available online.', source:spain, sourceLabel:'Release announcement', year:'2023'},
  {name:'Galician', note:'Matthew and Acts were released in Galician in Spain and made available online.', source:spain, sourceLabel:'Release announcement', year:'2023'},
  {name:'Valencian', note:'Matthew and Acts were released in Valencian in Spain and made available online.', source:spain, sourceLabel:'Release announcement', year:'2023'}]},
 {id:'IRL', name:'Ireland', at:[463,67], label:[-23,-18], region:'Europe', languages:[
  {name:'Irish', note:'JW documents Irish-language publishing in Ireland and an Irish edition of the website.', source:'https://www.jw.org/en/jehovahs-witnesses/activities/publishing/scottish-gaelic-irish-welsh-translation/', sourceLabel:'Publishing overview'},
  {name:'Irish Sign Language', note:'JW offers an Irish Sign Language edition. Irish law separately documents its link to Ireland.', source:'https://www.jw.org/isg/', sourceLabel:'Language edition', local:'https://www.irishstatutebook.ie/eli/2017/act/40/section/3/enacted/en/html'}]},
 {id:'MOZ', name:'Mozambique', at:[565,255], label:[13,25], region:'Africa', languages:[
  {name:'Changana (Mozambique)', note:'A complete Changana Bible was released in Maputo and made available online.', source:'https://www.jw.org/en/news/region/mozambique/Complete-New-World-Translation-Released-in-Changana-Mozambique/', sourceLabel:'Release announcement', year:'2023'},
  {name:'Mozambican Sign Language', note:'Matthew was released in Mozambican Sign Language in Maputo and made available online.', source:'https://www.jw.org/en/news/region/mozambique/Book-of-Matthew-Released-in-Mozambican-Sign-Language/', sourceLabel:'Release announcement', year:'2023'}]}
];

// Country links supported by the named public sources, not by meeting locator results.
const cso = 'https://data.gov.ie/dataset/f5029-ident-and-present-in-the-state-who-spoke-a-language-other-than-irish-or-english-at-home-9896';
const wol = 'https://wol.jw.org/en/wol/li/r1/lp-e';
const cldr = 'https://www.unicode.org/cldr/charts/50/supplemental/territory_language_information.html';
const jw = path => `https://www.jw.org/${path}/`;
const evidence = (name,note,source,sourceLabel,local,localLabel) => ({name,note,source,sourceLabel,local,localLabel});
const english = evidence('English','English is an official language of Ireland. JW publishes an English-language edition.',jw('en'),'English edition','https://www.irishstatutebook.ie/eli/cons/en/','Constitution of Ireland');
const exactLibraryNames = [
 'Afrikaans','Albanian','Arabic','Bengali','Bosnian','Bulgarian','Croatian','Czech','Danish','Dutch','Edo','Estonian','Finnish','French','Georgian','German','Greek','Hebrew','Hindi','Hungarian','Igbo','Italian','Japanese','Korean','Latvian','Lingala','Lithuanian','Malay','Malayalam','Nepali','Pashto','Persian','Polish'
];
const irelandEditions = [
 ['Romanian',jw('ro')],['Russian',jw('ru')],['Serbian',jw('sr-latn')],['Shona',jw('sn')],['Slovak',jw('sk')],['Somali','https://wol.jw.org/so/wol/h/r182/lp-so'],['Spanish',jw('es')],['Swahili',jw('sw')],['Swedish',jw('sv')],['Tagalog',jw('tl')],['Tamil',jw('ta')],['Telugu',jw('te')],['Thai',jw('th')],['Turkish',jw('tr')],['Ukrainian',jw('uk')],['Urdu',jw('ur')],['Vietnamese',jw('vi')],['Yoruba',jw('yo')]
];
function censusRow(name,source=wol,sourceLabel='JW library catalogue') {
 return evidence(name,'Recorded as a home language in the 2022 Irish census. JW publishes content in this language.',source,sourceLabel,cso,'Irish census · 2022');
}
const irl = window.atlas.find(country=>country.id==='IRL');
irl.aliases = ['Irlanda', 'Republic of Ireland'];
irl.coverage = 'National census and publication sources. The census groups some languages and does not identify every variety.';
irl.languages[1].localLabel = 'Irish legislation';
irl.languages.push(english,
 ...exactLibraryNames.map(name=>censusRow(name)),
 ...irelandEditions.map(([name,source])=>censusRow(name,source,source.includes('wol.jw.org')?'JW online library':'JW language edition')),
 evidence('Chichewa','Recorded as Nyanja (Chichewa) in Ireland’s 2022 census and Chichewa in the JW library.',wol,'JW library catalogue',cso,'Irish census · 2022'),
 evidence('Portuguese','The Irish census reports Portuguese without a country variant. JW offers Brazilian and European Portuguese editions.',jw('pt'),'Brazilian Portuguese',cso,'Irish census · 2022'),
 evidence('Punjabi','The Irish census reports Punjabi without identifying a script. JW offers Gurmukhi and Shahmukhi editions.',jw('pa'),'Gurmukhi edition',cso,'Irish census · 2022')
);
irl.languages.find(l=>l.name==='Portuguese').extra = {url:jw('pt-pt'),label:'European Portuguese'};
irl.languages.find(l=>l.name==='Punjabi').extra = {url:jw('pnb'),label:'Shahmukhi edition'};
const interpreting = 'https://journals.uni-lj.si/stridon/article/download/23781/19965/93262';
const minorities = 'https://minorityrights.org/country/turkey/';
const studies = [
 ['French',jw('fr')],['Macedonian',jw('mk')],['Pashto',jw('ps')],['Persian',jw('fa')],['Russian',jw('ru')],['Ukrainian',jw('uk')]
];
const cldrTurkey = [
 ['Abkhaz','https://wol.jw.org/ab/wol/h/r358/lp-abk','Known as Abkhazian in the territory-language reference.'],
 ['Adyghe',wol,''], ['Albanian',jw('sq'),''], ['Arabic',jw('ar'),'The country reference distinguishes Arabic from Levantine Arabic; no dialect assignment is made here.'],
 ['Azerbaijani',jw('az'),'Listed as Azeri in the territory-language reference. No script distribution is inferred.'], ['Bulgarian',jw('bg'),''], ['English',jw('en'),''],
 ['Georgian',jw('ka'),''], ['Greek',jw('el'),'This does not assign separately listed Pontic to the same edition.'], ['Kabardian','https://wol.jw.org/kbd/wol/h/r825/lp-kbr',''],
 ['Kazakh',jw('kk'),''], ['Serbian (Latin)',jw('sr-latn'),''], ['Uzbek',jw('uz-latn'),'The territory table does not give a local script breakdown.']
];
window.atlas.push({id:'TUR',name:'Türkiye',aliases:['Turkey','Turquía'],at:[561,103],label:[13,-12],region:'Europe and Asia',coverage:'National and regional sources. A complete country list is not verified.',languages:[
 evidence('Turkish','The Constitution names Turkish as the language of the State. JW publishes a Turkish-language edition.',jw('tr'),'Turkish edition','https://www.anayasa.gov.tr/media/7258/anayasa_eng.pdf','Constitution of Türkiye'),
 evidence('Turkish Sign Language','A national dictionary draws on Turkish Sign Language from 26 provinces. JW publishes a Turkish Sign Language edition.',jw('tsm'),'Language edition','https://tidsozluk.aile.gov.tr/en/proje_hakkinda.html','Turkish Sign Language Dictionary'),
 evidence('Kurdish Kurmanji','A country profile documents Kurmanji in Türkiye. JW’s Kurmanji edition is separate from its Caucasus edition.', 'https://www.jw.org/en/news/region/global/The-Book-of-Matthew-Released-in-Kurdish-Kurmanji-and-Kurdish-Kurmanji-Caucasus/','Publication announcement',minorities,'Country language profile'),
 evidence('German','Türkiye’s Ministry of Health lists German for its international health interpreting service. JW publishes a German edition. This does not measure resident speakers.',jw('de'),'German edition','https://yunusemredh.saglik.gov.tr/TR-1280444/tercumanlik-hizmetleri.html','Ministry of Health interpreting service'),
 evidence('Western Armenian','Western Armenian is documented in Türkiye. JW has a Western Armenian edition; this does not establish a local Eastern Armenian edition.',jw('hyw'),'Western Armenian edition','https://www.ethnologue.com/language/hyw/','Western Armenian profile'),
 ...cldrTurkey.map(([name,source,qualifier])=>evidence(name,`Listed for Türkiye in the CLDR territory-language estimates and available in the JW publication library.${qualifier?' '+qualifier:''}`,source,source===wol?'JW library catalogue':'JW publication edition',cldr,'CLDR territory data')),
 ...studies.map(([name,source])=>evidence(name,'Documented in a study of interpreting services in Türkiye and available on jw.org. This does not measure resident speakers.',source,'JW language edition',interpreting,'Interpreting study'))
]});
for(const country of window.atlas)country.languages.sort((a,b)=>a.name.localeCompare(b.name,'en'));
