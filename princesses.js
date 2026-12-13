globalThis.PRINCESSES = [
 ['snow-white','백설공주','백설공주와 일곱 난쟁이','🍎'],
 ['cinderella','신데렐라','신데렐라','👠'],
 ['aurora','오로라','잠자는 숲속의 공주','🌹'],
 ['ariel','에리얼','인어공주','🐚'],
 ['belle','벨','미녀와 야수','📚'],
 ['jasmine','자스민','알라딘','🪔'],
 ['pocahontas','포카혼타스','포카혼타스','🍃'],
 ['mulan','뮬란','뮬란','⚔️'],
 ['tiana','티아나','공주와 개구리','🐸'],
 ['rapunzel','라푼젤','라푼젤','🏮'],
 ['merida','메리다','메리다와 마법의 숲','🏹'],
 ['moana','모아나','모아나','🌊'],
 ['raya','라야','라야와 마지막 드래곤','🐉'],
 ['elsa','엘사','겨울왕국','❄️'],
 ['anna','안나','겨울왕국','☃️']
].map(([slug,name,type,mark])=>({id:'disney-'+slug,name,type,mark}));

// Expanded cards.
PRINCESSES.push(...[{"id": "disney-kristoff", "name": "크리스토프", "type": "겨울왕국", "mark": "❄️"}, {"id": "disney-olaf", "name": "올라프", "type": "겨울왕국", "mark": "❄️"}, {"id": "disney-sven", "name": "스벤", "type": "겨울왕국", "mark": "❄️"}]);
