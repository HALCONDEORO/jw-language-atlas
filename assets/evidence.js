'use strict';
const sourceSign = 'https://github.com/HALCONDEORO/jw-sign-language-map/blob/1bcee93fa399573e7712fec27f461c4572dd9d1e/evidence.json';
const locatorIreland = 'https://hub.jw.org/meetings/en?q=%7B%22meetingType%22:%22meetings%22,%22location%22:%22Ireland%22%7D';
const catalanRelease = 'https://www.jw.org/en/news/region/spain/New-World-Translation-of-the-Holy-Scriptures-Released-in-Catalan/';
const spanishSLRelease = 'https://www.jw.org/es/noticias/region/internacionales/Julio-de-2026-Se-publican-libros-de-la-Biblia-en-cinco-idiomas/';
const mozSLRelease = 'https://www.jw.org/en/news/region/mozambique/Book-of-Matthew-Released-in-Mozambican-Sign-Language/';
const changanaRelease = 'https://www.jw.org/en/news/region/mozambique/Complete-New-World-Translation-Released-in-Changana-Mozambique/';
const turkishRelease = 'https://www.jw.org/en/news/region/global/Bible-Books-Released-in-13-Languages-During-August-2025/';
const mapudungunRelease = 'https://www.jw.org/en/news/region/chile/New-World-Translation-of-the-Christian-Greek-Scriptures-Released-in-Mapudungun/';
const spainList = 'https://events.jw.org/en/daa77976-236c-4967-9a20-61dbff538d63/kingdom-work';
const chileList = 'https://events.jw.org/en/4fe6597f-3366-469b-a1e3-07d695e9e746/kingdom-work';
const spanishRelease = 'https://www.jw.org/en/news/region/spain/A-Historic-Event-Jehovahs-Witnesses-Release-Revised-New-World-Translation-in-Spanish/';
const july2025 = 'https://www.jw.org/en/news/region/global/Bible-Books-Released-in-14-Languages-During-July-2025/';
const aymaraRelease = 'https://www.jw.org/en/news/region/bolivia/New-World-Translation-Released-in-Aymara/';
const officialList = (country,source) => (name,family,publication) => ({name,family,note:`JW lists ${name} under “Languages of Congregations and Groups” on its Kingdom Work page for ${country}.`,source,sourceLabel:'Official JW list observed',method:'dated-report',sourceDate:'2026-12-24',...(publication?{publication}:{})});
const es = officialList('Spain',spainList), cl = officialList('Chile',chileList);
const report = (name,family,note,source,sourceDate,publication) => ({name,family,note,source,sourceLabel:'Official JW report',method:'dated-report',sourceDate,...(publication?{publication}:{})});
const recorded = (name,family,note,publication) => ({name,family,note,source:sourceSign,sourceLabel:'Archived JW locator evidence',method:'locator-archive',sourceDate:'2026-11-22',...(publication?{publication}:{})});
const pub = (title,date,url) => ({title,date,url});
window.families = {
  'indo-european': {name:'Indo-European', color:'#196965'},
  'sino-tibetan': {name:'Sino-Tibetan',color:'#7654a0'},
  'uralic': {name:'Uralic',color:'#6c6418'},
  'austronesian': {name:'Austronesian',color:'#96372e'},
  'aymaran': {name:'Aymaran',color:'#386a29'},
  'kartvelian': {name:'Kartvelian',color:'#296d87'},
  'koreanic': {name:'Koreanic',color:'#865619'},
  'niger-congo': {name:'Niger-Congo', color:'#824815'},
  'turkic': {name:'Turkic', color:'#4f5ab0'},
  'araucanian': {name:'Araucanian', color:'#73513f'},
  'basque': {name:'Basque (isolate)', color:'#8a376a'},
  'unclassified': {name:'Family not verified', color:'#666c71'},
};
window.atlas = [
  {id:'ESP', name:'Spain', aliases:['España'], at:[470,100], label:[11,36], region:'Europe', coverage:'All 24 labels on the official JW Kingdom Work list for Spain. The list does not claim that no other languages are used.', languages:[
    es('Armenian','indo-european'),
    es('Basque','basque',pub('New World Translation of the Christian Greek Scriptures','2025-07-25',july2025)),
    es('Catalan','indo-european',pub('New World Translation of the Holy Scriptures','2022-04-02',catalanRelease)),
    es('Chinese (Mandarin)','sino-tibetan'),
    es('Dutch','indo-european'), es('English','indo-european'), es('Finnish','uralic'), es('French','indo-european'),
    es('Galician','indo-european',pub('New World Translation of the Christian Greek Scriptures','2025-07-11',july2025)),
    es('Georgian','kartvelian'), es('German','indo-european'), es('Hindi','indo-european'), es('Italian','indo-european'),
    es('Pidgin (West Africa)','unclassified'), es('Polish','indo-european'), es('Portuguese (Portugal)','indo-european'),
    es('Romanian','indo-european'), es('Russian','indo-european'),
    es('Spanish','indo-european',pub('New World Translation of the Holy Scriptures (revised edition)','2019-07-19',spanishRelease)),
    es('Spanish Sign Language','unclassified',pub('New World Translation of the Holy Scriptures','2026-07-17',spanishSLRelease)),
    es('Tagalog','austronesian'), es('Twi','niger-congo'), es('Ukrainian','indo-european'),
    es('Valencian','indo-european',pub('New World Translation of the Christian Greek Scriptures','2025-07-04',july2025)),
  ]},
  {id:'IRL', name:'Ireland', aliases:['Irlanda','Republic of Ireland'], at:[463,67], label:[-23,-18], region:'Europe', coverage:'Republic of Ireland only. An observed result does not make a complete country list.', languages:[
    {name:'English',family:'indo-european',note:'JW Hub returned English weekly congregation meetings in the Republic of Ireland. The country search can include nearby territories; those results do not count.',source:locatorIreland,sourceLabel:'JW Hub weekly meetings',method:'locator',sourceDate:'2026-12-24'},
    recorded('Irish Sign Language','unclassified','The archived JW meeting locator sample documents an Irish Sign Language congregation in the Republic of Ireland.'),
  ]},
  {id:'TUR', name:'Türkiye', aliases:['Turkey','Turquía'], at:[561,103], label:[13,-12], region:'Europe and Asia', coverage:'This evidence is a positive observation, not the full list of meeting languages.', languages:[
    report('Turkish','turkic','JW documents Turkish-language congregations in Türkiye.',turkishRelease,'2025-09-09',pub('New World Translation of the Holy Scriptures (revised edition)','2025-08-22',turkishRelease)),
    recorded('Turkish Sign Language','unclassified','The archived JW meeting locator sample documents Turkish Sign Language groups in Türkiye.'),
  ]},
  {id:'MOZ', name:'Mozambique', at:[565,255], label:[13,25], region:'Africa', languages:[
    report('Changana (Mozambique)','niger-congo','JW reports Changana-language congregations in Mozambique.',changanaRelease,'2023-06-22',pub('New World Translation of the Holy Scriptures','2023-06-18',changanaRelease)),
    report('Mozambican Sign Language','unclassified','JW reports Mozambican Sign Language congregations and groups in Mozambique.',mozSLRelease,'2023-07-13',pub('Book of Matthew','2023-07-09',mozSLRelease)),
  ]},
  {id:'CHL', name:'Chile', at:[312,291], label:[-14,17], region:'South America', coverage:'All 13 labels on the official JW Kingdom Work list for Chile. The list does not claim that no other languages are used.', languages:[
    cl('Aymara','aymaran',pub('New World Translation of the Holy Scriptures','2021-06-27',aymaraRelease)),
    cl('Chedungun (Coast)','araucanian'), cl('Chilean Sign Language','unclassified'), cl('Chinese (Mandarin)','sino-tibetan'),
    cl('English','indo-european'), cl('Haitian Creole','unclassified'), cl('Korean','koreanic'),
    cl('Mapudungun','araucanian',pub('New World Translation of the Christian Greek Scriptures','2022-06-05',mapudungunRelease)),
    cl('Pehuenche','araucanian'), cl('Rapa Nui','austronesian'), cl('Romany (Chile)','indo-european'), cl('Russian','indo-european'),
    cl('Spanish','indo-european',pub('New World Translation of the Holy Scriptures (revised edition)','2019-07-19',spanishRelease)),
  ]},
];
window.atlasUpdates = [
  {date:'2026-12-24', label:'Spain and Chile official lists added', note:'Added all 24 Spain and 13 Chile labels listed by JW for congregations and groups. Replaced the generic Chedungun label with Chedungun (Coast) and kept Pehuenche as a separate source label.'},
  {date:'2026-12-24', label:'Meeting evidence required', note:'Replaced the publication-only draft with documented weekly meetings, congregations or groups. Added the initial Chile records, family filters and dated publication examples where verified.'},
];
