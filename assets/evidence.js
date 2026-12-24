'use strict';
const sourceSign = 'https://github.com/HALCONDEORO/jw-sign-language-map/blob/1bcee93fa399573e7712fec27f461c4572dd9d1e/evidence.json';
const locatorIreland = 'https://hub.jw.org/meetings/en?q=%7B%22meetingType%22:%22meetings%22,%22location%22:%22Ireland%22%7D';
const spainRelease = 'https://www.jw.org/en/news/region/spain/The-Good-News-According-to-Matthew-and-Acts-of-Apostles-Released-in-Three-Languages-in-Spain/';
const catalanRelease = 'https://www.jw.org/en/news/region/spain/New-World-Translation-of-the-Holy-Scriptures-Released-in-Catalan/';
const spanishSLRelease = 'https://www.jw.org/es/noticias/region/internacionales/Julio-de-2026-Se-publican-libros-de-la-Biblia-en-cinco-idiomas/';
const mozSLRelease = 'https://www.jw.org/en/news/region/mozambique/Book-of-Matthew-Released-in-Mozambican-Sign-Language/';
const changanaRelease = 'https://www.jw.org/en/news/region/mozambique/Complete-New-World-Translation-Released-in-Changana-Mozambique/';
const turkishRelease = 'https://www.jw.org/en/news/region/global/Bible-Books-Released-in-13-Languages-During-August-2025/';
const chedungunReport = 'https://www.jw.org/es/noticias/region/chile/Se-presenta-la-Traducci%C3%B3n-del-Nuevo-Mundo-de-las-Escrituras-Griegas-Cristianas-en-mapudung%C3%BAn/';
const mapudungunRelease = 'https://www.jw.org/en/news/region/chile/New-World-Translation-of-the-Christian-Greek-Scriptures-Released-in-Mapudungun/';
const report = (name,family,note,source,sourceDate,publication) => ({name,family,note,source,sourceLabel:'Official JW report',method:'dated-report',sourceDate,...(publication?{publication}:{})});
const recorded = (name,family,note,publication) => ({name,family,note,source:sourceSign,sourceLabel:'Archived JW locator evidence',method:'locator-archive',sourceDate:'2026-11-22',...(publication?{publication}:{})});
const pub = (title,date,url) => ({title,date,url});
window.families = {
  'indo-european': {name:'Indo-European', color:'#196965'},
  'niger-congo': {name:'Niger-Congo', color:'#824815'},
  'turkic': {name:'Turkic', color:'#4f5ab0'},
  'araucanian': {name:'Araucanian', color:'#73513f'},
  'basque': {name:'Basque (isolate)', color:'#8a376a'},
  'unclassified': {name:'Family not verified', color:'#666c71'},
};
window.atlas = [
  {id:'ESP', name:'Spain', aliases:['España'], at:[470,100], label:[11,36], region:'Europe', coverage:'Positive records from official reporting. Wider country verification continues.', languages:[
    report('Basque','basque','JW reports Basque-language congregations and groups in Spain.',spainRelease,'2023-09-13',pub('Matthew and Acts','2023-09-02',spainRelease)),
    report('Catalan','indo-european','JW reports Catalan-language congregations across Spain and Andorra and identifies activity in several regions of Spain. No combined count is used here.',catalanRelease,'2022-04-14',pub('New World Translation of the Holy Scriptures','2022-04-02',catalanRelease)),
    report('Galician','indo-european','JW reports Galician-language congregations in Spain.',spainRelease,'2023-09-13',pub('Matthew and Acts','2023-09-02',spainRelease)),
    report('Spanish Sign Language','unclassified','JW reports Spanish Sign Language congregations and groups in Spain.',spanishSLRelease,'2026-07-31',pub('New World Translation of the Holy Scriptures','2026-07-17',spanishSLRelease)),
    report('Valencian','indo-european','JW reports Valencian-language congregations in Spain. Valencian is kept as the organisation’s meeting-language label.',spainRelease,'2023-09-13',pub('Matthew and Acts','2023-09-02',spainRelease)),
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
  {id:'CHL', name:'Chile', at:[312,291], label:[-14,17], region:'South America', coverage:'First positive records. Wider country verification continues.', languages:[
    report('Chedungun','araucanian','The JW report on Chile’s Mapudungun field identifies Chedungun-language congregations separately. The release it reports is in Mapudungun, not Chedungun.',chedungunReport,'2022-06-13'),
    recorded('Chilean Sign Language','unclassified','The archived JW meeting locator sample documents Chilean Sign Language congregations and groups in Chile.'),
    report('Mapudungun','araucanian','JW documents Mapudungun-language congregations in Chile, including the formation of the first one there in 2010.',mapudungunRelease,'2022-06-13',pub('New World Translation of the Christian Greek Scriptures','2022-06-05',mapudungunRelease)),
  ]},
];
window.atlasUpdates = [
  {date:'2026-12-24', label:'Meeting evidence required', note:'Replaced the publication-only draft with documented weekly meetings, congregations or groups. Added the initial Chile records, family filters and dated publication examples where verified.'},
];
