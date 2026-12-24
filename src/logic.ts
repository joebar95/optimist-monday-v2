export const MEMBERS=['Olivier','Fahri','Christopher','Tony','Laura','Estelle','Eléonore','Jade','Niron'];
export const ROLES=['Scribe','Pousse-décision','Timekeeper','Coach'];
export const STEPS=['Mood Meter','Citation d’ouverture','Icebreaker','Rôles','Question surprise','Débriefing COPIL MT DI','Débriefing OptiMIST','Tour de table'];
export const POLES=['Expert Business','Pôle Data','Pôle Change Management'];
export const QUOTES=[
'L’erreur est une information, pas une faute.','Le progrès commence lorsqu’on questionne nos habitudes.','Une bonne donnée éclaire une décision, elle ne la remplace pas.','Changer ensemble est plus durable que changer seul.','Un petit test vaut parfois mieux qu’un grand débat.','La curiosité est un moteur de transformation.','Ce que nous simplifions aujourd’hui libère du temps demain.','La collaboration transforme les idées en réalisations.','La meilleure amélioration est celle que l’on peut maintenir.','L’innovation commence par une question simple : pourquoi pas ?','Une équipe apprend plus vite lorsqu’elle partage ses découvertes.','Écouter avant de décider améliore la qualité du choix.'];
export const ICE=[
['La une du journal','Créativité',8,'Imaginez le titre de presse qui parlerait de notre équipe dans un an.'],
['Une chose à simplifier','Lean',10,'Chacun propose une complexité à éliminer cette semaine.'],
['Notre super-pouvoir collectif','Cohésion',8,'Quel talent de l’équipe devrait-on davantage utiliser ?'],
['L’IA en 10 minutes','Digital & Data',10,'Quelle tâche répétitive gagnerait à être assistée par l’IA ?'],
['Le futur en une phrase','Innovation',8,'Décrivez notre métier dans cinq ans en une phrase.'],
['Stop / Start / Continue','Change Management',10,'Choisissez une habitude à arrêter, démarrer et conserver.'],
['La donnée manquante','Data',8,'Quelle donnée faciliterait une décision récurrente ?'],
['Une victoire discrète','Cohésion',8,'Partagez une amélioration récente, même modeste.']
] as const;
export const QUESTIONS=['Quelle tâche aimerais-tu automatiser définitivement ?','Quelle innovation pourrait transformer notre métier ?','Quelle habitude professionnelle réinventerais-tu ?','Quelle compétence aimerais-tu apprendre d’un collègue ?','Quel processus supprimerais-tu avec une baguette magique ?','Quelle donnée manque à nos décisions ?','Quelle réussite récente mérite d’être célébrée ?','Quel petit risque vaut la peine d’être testé ?'];
export function nextMonday(now:Date){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate(),9,30);d.setDate(d.getDate()+(1-d.getDay()+7)%7);if(d.getTime()+3600000<now.getTime())d.setDate(d.getDate()+7);return d;}
export function dateKey(d:Date){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
export function choose(len:number,used:number[]){const pool=Array.from({length:len},(_,i)=>i).filter(i=>!used.includes(i));return (pool.length?pool:Array.from({length:len},(_,i)=>i))[Math.floor(Math.random()*(pool.length||len))];}
export function allocate(present:string[],history:Record<string,string>[],roles:string[]=ROLES){if(present.length<roles.length)return null;const selected=new Set<string>(),result:Record<string,string>={};for(const role of roles){const sorted=present.filter(n=>!selected.has(n)).map(n=>({n,score:history.filter(h=>h[role]===n).length*10+history.filter(h=>Object.values(h).includes(n)).length+Math.random()*.2})).sort((a,b)=>a.score-b.score);result[role]=sorted[0].n;selected.add(sorted[0].n);}return result;}
