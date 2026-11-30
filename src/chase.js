export const QUIZ_MS=20000, FREE_CHASE_MS=7000, FREE_RUN_TARGET=10;
export function chaseProgress(now,deadline,duration){return Math.max(0,Math.min(1,1-(deadline-now)/Math.max(1,duration)));}
export function dialogueStage(p){return p>=.90?2:p>=.50?1:0;}
const waiting=['Ang tagal mo naman, parang reply niya!','May oras ka pa, pero may feelings ka pa ba?','Hindi kita iiwan... pati sa quiz!','Sagutin mo na, hindi ito mixed signals!','Kahit seen lang, basta may sagot!','Bilis, baka ma-fall ako sa iyo!'];
const caught=['Nahabol din kita, hindi tulad ng pangarap ko!','Andito na ako! Huwag mo akong i-ghost!','Ako pa rin ang humahabol, grabe!','Wala nang atrasan, sagot na!','Huli ka! Sana all hinahabol!','Lapit na! Hindi na tayo long distance!'];
const free=['Takbo pa! Hindi kita susukuan!','Walang quiz, pero may habulan!','Akala mo naka-move on ka na?'];
export function hugotLine(stage,index,freeRun=false){const list=freeRun?free:stage===2?caught:waiting;return list[((index%list.length)+list.length)%list.length];}
