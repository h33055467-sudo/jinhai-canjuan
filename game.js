const reduceInkMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
function inkLayer(className,x,y){
 const el=document.createElement('div');
 el.className=className;
 if(x!=null){el.style.left=x+'px';el.style.top=y+'px'}
 if('showPopover' in el){
  el.popover='manual';document.body.append(el);el.showPopover();
 }else (document.querySelector('dialog[open]')||document.body).append(el);
 return el;
}
function sparkRays(n){
 return Array.from({length:n},(_,i)=>'<i style="--r:'+Math.round(i*360/n)+'deg;--d:'+(63+(i*37)%58)+'%"></i>').join('');
}
document.addEventListener('click',e=>{
 if(!e.isTrusted||reduceInkMotion.matches)return;
 const trigger=e.target.closest?.('button,a,summary,label,input,select');
 let x=e.clientX,y=e.clientY;
 if(e.detail===0&&trigger){
  const r=trigger.getBoundingClientRect();x=r.x+r.width/2;y=r.y+r.height/2;
 }
 queueMicrotask(()=>{
  const ring=inkLayer('gold-trace',x,y);
  ring.setAttribute('aria-hidden','true');
  ring.innerHTML=sparkRays(10);
  setTimeout(()=>ring.remove(),580);
 });
},true);

const CUES={"enter":["入阵","rpg/drawKnife1"],"page":["翻卷","rpg/bookFlip1"],"hit":["剑击","impact/impactMetal_light_002"],"miss":["错词突进","rpg/footstep05"],"hint":["借灯","rpg/bookOpen"],"combo":["三连诀","rpg/knifeSlice2"],"ward":["立剑阵","impact/impactWood_medium_001"],"slash":["引炎斩","rpg/knifeSlice"],"shield":["结护印","impact/impactPlate_light_000"],"breach":["破阵","impact/impactPlank_medium_002"],"echo":["阵间回想","rpg/bookFlip2"],"memory":["往事浮现","rpg/bookFlip3"],"egg":["拾得遗物","rpg/handleCoins2"],"boss":["镇关领主","impact/impactMetal_heavy_003"],"win":["守阵胜利","impact/impactBell_heavy_001"],"lose":["阵线失守","rpg/doorClose_4"],"finale":["万名归还","rpg/bookClose"],"land0":["炉巷 · 铁砧","impact/impactMining_001"],"land1":["芦湾 · 栈桥脚步","impact/footstep_wood_002"],"land2":["书城 · 卷册落案","rpg/bookPlace1"],"land3":["镜渊 · 玉石轻碰","impact/impactGlass_light_001"],"land4":["雪庭 · 履雪","impact/footstep_snow_001"],"land5":["砂垣 · 行旅脚步","rpg/footstep04"],"land6":["竹洲 · 草间脚步","impact/footstep_grass_002"],"land7":["雷泽 · 重击","impact/impactPunch_heavy_003"],"land8":["机国 · 机括","rpg/metalLatch"],"land9":["海府 · 船板吱呀","rpg/creak2"],"land10":["云阙 · 金磬","impact/impactBell_heavy_004"],"land11":["归炉 · 炉鼎","rpg/metalPot3"]};const SFX={"enter":"assets/audio/bf1e7d9d363ecd692d9a.wav","page":"assets/audio/8e7f2e3de378c25e85c7.wav","hit":"assets/audio/f06d2254f73e87b3b65e.wav","miss":"assets/audio/89b69587c2a649a3f716.wav","hint":"assets/audio/b19b09bb084b2e567a9f.wav","combo":"assets/audio/294ed344f9900d0c41ca.wav","ward":"assets/audio/31acc9154e63fb582065.wav","slash":"assets/audio/ad6ba923547fb9be972e.wav","shield":"assets/audio/fda555bb017dc6820975.wav","breach":"assets/audio/8a13ea29cdb99dbfe098.wav","echo":"assets/audio/0e7f91d13c828aba8d0e.wav","memory":"assets/audio/39fca51e51681d8ba8ae.wav","egg":"assets/audio/653f6225f914068f2062.wav","boss":"assets/audio/387d5fa4993aed3039b8.wav","win":"assets/audio/5bd915bae11a52147d30.wav","lose":"assets/audio/87dc8662c1c01895a9b4.wav","finale":"assets/audio/27710f9d2d8575c90b73.wav","land0":"assets/audio/578e3960bf1680b7fa2f.wav","land1":"assets/audio/edf1058c0668dfbca139.wav","land2":"assets/audio/d620e874f28bdafd6dd5.wav","land3":"assets/audio/b602d227c9dcb38511b4.wav","land4":"assets/audio/240bbcaaf54178f94865.wav","land5":"assets/audio/3d7ab5ca53a7b10e1275.wav","land6":"assets/audio/6768958cc5f7607686b6.wav","land7":"assets/audio/b04d595e8cba1a6a2bd4.wav","land8":"assets/audio/4a23f27f25f8943fc5b3.wav","land9":"assets/audio/2b882820329d51462aef.wav","land10":"assets/audio/4a0c634906d60aa29c89.wav","land11":"assets/audio/97b4ba0bc41ed699c3b6.wav"};
const LAND_AUDIO=Array.from({length:12},(_,i)=>CUES['land'+i]);
const cueVoices=new Set();
function playCue(id){
 const src=SFX[id];if(!src)return;
 if(cueVoices.size>=5){const oldest=cueVoices.values().next().value;oldest.pause();cueVoices.delete(oldest)}
 const voice=new Audio(src);
 voice.volume=id.startsWith('land')?.24:.32;
 cueVoices.add(voice);
 const release=()=>cueVoices.delete(voice);
 voice.addEventListener('ended',release,{once:true});
 voice.addEventListener('error',release,{once:true});
 const started=voice.play();
 started.catch(release);
 return started;
}
function attachScoreSources(player,key,embedded){
 for(const url of [embedded]){
  const source=document.createElement('source');source.src=url;source.type='audio/mpeg';player.append(source);
 }
}

window.addEventListener("hashchange",()=>location.reload());
if(location.hash==="#prologue"){
 delete document.body.dataset.view;
 document.getElementById("savetext").remove();
 document.getElementById("main").insertAdjacentHTML("beforebegin","<header><div class=\"headin\"><button class=\"brand\" data-act=\"home\" aria-label=\"回到主卷\"><i>烬</i><strong>烬海残卷</strong><span>WORD<span class=\"accent\">FRONT</span></span></button><button class=\"menu-toggle\" data-act=\"menu\" aria-expanded=\"false\" aria-controls=\"game-nav\">行囊 ☰</button><nav id=\"game-nav\"><button data-act=\"home\">主卷</button><button data-act=\"journal\">行卷录</button><button data-act=\"book\">词谱</button><button data-act=\"settings\" aria-label=\"设置与玩法\">⚙</button><button id=\"achToggle\" data-act=\"achievements\">成就</button><button id=\"musicToggle\" data-act=\"music\">配乐</button><button id=\"soundToggle\" data-act=\"soundtoggle\">音效</button><a class=\"adminlink\" href=\"游戏内容后台.html\">内容后台</a></nav></div></header>");
 document.getElementById("main").insertAdjacentHTML("afterend","<footer><span>WORD FRONT　／　烬海残卷</span><span id=\"savetext\">本机存档</span></footer>");

const LEX = [
 ['ember','余烬'],['oath','誓言'],['forge','锻造'],['guard','守卫'],['spark','火花'],['blade','刀刃'],['shelter','庇护所'],['signal','信号'],
 ['ferry','渡船'],['rescue','营救'],['current','水流'],['anchor','锚'],['cross','横越'],['bridge','桥梁'],['lantern','灯笼'],['trust','信任'],
 ['archive','档案馆'],['record','记录'],['erase','抹去'],['trace','痕迹'],['witness','证人'],['restore','修复'],['memory','记忆'],['seal','封印'],
 ['mirror','镜子'],['echo','回声'],['reflect','映照'],['shadow','影子'],['reveal','显露'],['promise','承诺'],['choose','选择'],['return','归还'],
 ['sacrifice','牺牲'],['inherit','继承'],['release','释放'],['awaken','唤醒'],['dawn','黎明'],['endure','忍耐'],['soul','灵魂'],['rebuild','重建']
];
const ACTS=[
 {n:'壹',name:'山门借火',area:'烬炉山门',art:0,turns:8,lanes:[2,2,1,2,3,1,2,3],title:'今夜，山门忘了自己的名字。',speaker:'铸剑弟子 · 沈砚',quote:'师父把最后一截火塞进我手里。山下还有七户人家，我不能现在封门。',goal:'守住山门，让七户人家穿过火阵。',mid:'第一户人家跑过石阶。抱着猫的小姑娘回头喊你，喊到一半，她忘了自己的姓。',out:'炉门合拢时，小姑娘在灰上画了一条船。被夺走的名字，都沿烬河漂去了渡口。',reward:['焰纹','炉心'],label:'入门 · 三路开阵'},
 {n:'贰',name:'逆流渡魂',area:'白芦渡口',art:1,turns:9,lanes:[0,3,1,4,2,0,4,1,3],title:'摆渡人收走船钱，却忘了靠岸。',speaker:'摆渡人 · 芦伯',quote:'这盏灯认得水路。丫头，等船过第三座桥，再问我叫什么。',goal:'拖住五路水祟，把渡船送过断桥。',mid:'船底传来敲击。你把灯伏低，看见水里竟是一排抬船的影子，每个影子都缺一张脸。',out:'靠岸时芦伯终于叫出自己的小名。他交给你一张湿透的借据，落款是山上的藏名阁。',reward:['渡印','潮鸣'],label:'渡口 · 五路合围'},
 {n:'叁',name:'残阁问名',area:'藏名阁',art:1,turns:10,lanes:[1,1,3,4,0,2,1,4,0,3],title:'账本上，每一页都是一户人家。',speaker:'沈砚',quote:'这笔字我认得。教我握剑的手，也在这里划掉过名字。',goal:'压住成群的墨祟，取出藏阁底册。',mid:'你翻到卷尾。师父当年用自己的名字抵了第一笔债，后来的人却拿全城人的名字续火。',out:'最后一页没有墨，只有一面铜镜。镜中人拿着你的剑，正要在新账上落笔。',reward:['墨契','护铭'],label:'藏阁 · 双影入阵'},
 {n:'肆',name:'镜渊照骨',area:'无相镜渊',art:2,turns:10,lanes:[4,0,3,1,2,4,1,3,0,2],title:'镜子可以还你一个师父。',speaker:'镜中人',quote:'只要再借一个名字，他就能睁眼。沈砚，你舍得让那炉火冷下来吗？',goal:'从镜像中辨回旧词，护住自己的名字。',mid:'镜中师父把手压在你的剑背上。你记起他生前最后一句话：不要拿别人的灯来照我。',out:'铜镜裂开。你在裂缝里看见真正的债主，一具用千万个名字铸起的青铜面具。',reward:['裂镜','心灯'],label:'镜渊 · 旧词拼写'},
 {n:'伍',name:'万名归炉',area:'归名天炉',art:2,turns:12,lanes:[2,0,4,1,3,2,4,0,1,3,2,2],title:'天炉开口，喊出了全城人的名字。',speaker:'沈砚',quote:'剑是借的，火是借的。名字，我一个一个还。',goal:'守住阵心，并在第十二回合结束前击碎「噬名相」。',mid:'面具碎下一角，里面传出无数陌生人的呼吸。你将剑锋倒转，斩向维系天炉的最后一条锁。',out:'天亮时，七户人家的门牌重新有了字。芦伯在河岸喊出你的名字。这一次，你听见了。',reward:[],label:'天炉 · 首领决战'}
];
const RELICS={
 焰纹:'每次正确剑击额外造成 1 点伤害',炉心:'每场开局多得 3 真气',
 渡印:'每场开局获得 2 层护盾',潮鸣:'炎斩的伤害提高 3 点',
 墨契:'每次答对额外获得 1 真气',护铭:'阵心上限及初始耐久增加 3 点',
 裂镜:'三连诀额外造成 2 点全场伤害',心灯:'每次三连诀恢复 2 点阵心'
};
const SPELLS=[{id:'ward',name:'立剑阵',cost:3,info:'本路每回合造成 2 伤，最多两重。'},{id:'slash',name:'引炎斩',cost:2,info:'对所选一路全体造成 4 伤。'},{id:'shield',name:'结护印',cost:2,info:'获得 2 层护盾，每层抵消 1 点破阵伤害。'}];
const SAVE='wordfront.ember.chronicle.faces.1';
const fresh=()=>({version:1,cleared:0,relics:{},book:{},records:[],run:null,ending:'',muted:true});
let data=fresh(),storageIssue=false;
try{const d=JSON.parse(localStorage.getItem(SAVE));if(d?.version===1&&d.book&&d.relics&&Array.isArray(d.records))data=d}catch{}
const save=()=>{try{localStorage.setItem(SAVE,JSON.stringify(data))}catch{storageIssue=true}};
const has=(r,id)=>r.gear.includes(id);
function shuffled(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function planFor(ch){
 const batch=shuffled(Array.from({length:8},(_,i)=>ch*8+i));
 const old=studyOrder(shuffled(seenIds().filter(i=>i<ch*8))).reverse();
 const plan=[],slots=ch===4?[2,3,7,11]:ch>=2?[3,7]:ch===1?[4]:[];
 for(let i=0;i<ACTS[ch].turns;i++)plan.push(slots.includes(i)?(old.pop()??plan[0]):batch.pop());
 return plan;
}
function summon(r,lane,boss=false){
 let elite=!boss&&r.ch>=1&&(r.turn+1)%4===0,hp=boss?18:elite?7:3+Math.floor(r.ch/2);
 r.foes.push({id:++r.serial,lane,pos:boss?5:r.turn===0?3:5,hp,max:hp,boss,elite,name:boss?'噬名相':elite?'铁面煞':['墨祟','溺影','纸傀','镜魇','余孽'][r.ch]});
}
function prepare(r){
 const w=r.plan[r.turn];r.mode=r.ch>=3&&r.turn%4===3?'spell':r.turn%3===2?'reverse':'read';
 r.options=shuffled([w,...shuffled(LEX.map((_,i)=>i).filter(i=>i!==w)).slice(0,2)]);
 r.phase='ask';r.fired=false;r.fx='';r.result=null;
 const l=ACTS[r.ch].lanes[r.turn];summon(r,l);if(r.ch>=2&&r.turn%4===2)summon(r,(l+2)%5);
 if(r.ch===4&&r.turn===3)summon(r,2,true);
 r.lane=r.foes.slice().sort((a,b)=>a.pos-b.pos||b.boss-a.boss)[0].lane;
}
function begin(ch){if(ch<0||ch>=ACTS.length||ch>data.cleared)return;const gear=Object.entries(data.relics).filter(([k])=>+k<ch).map(([,v])=>v);
 let r={ch,gear,turn:0,plan:planFor(ch),hp:gear.includes('护铭')?11:8,max:gear.includes('护铭')?11:8,qi:gear.includes('炉心')?6:3,shield:gear.includes('渡印')?2:0,streak:0,miss:0,correct:0,hints:0,kills:0,serial:0,wards:Array(5).fill(0),foes:[],log:[],introSeen:false,midSeen:false,endingChoice:'',settled:false};
 data.run=r;prepare(r);save();return r}
function log(r,text){r.log.push({n:r.turn+1,text});if(r.log.length>100)r.log.shift()}
function clearDefeated(r){let dead=r.foes.filter(e=>e.hp<=0);r.kills+=dead.length;r.foes=r.foes.filter(e=>e.hp>0);return dead.length}
function travel(r,step,penalty=false){
 let damage=0;for(let e of r.foes){if(!e.boss||!penalty)e.pos-=e.boss?.36:step;if(e.pos<=0){damage+=e.elite?3:2;e.escaped=true}}
 r.foes=r.foes.filter(e=>!e.escaped);
 let blocked=Math.min(r.shield,damage);r.shield-=blocked;r.hp=Math.max(0,r.hp-damage+blocked);
 return damage?'破阵 '+damage+' 伤'+(blocked?'，护盾抵消 '+blocked:''):'';
}
function answer(r,outcome){
 if(!r||r.echo||r.phase!=='ask')return false;const id=r.plan[r.turn];r.phase='deploy';mark(r,id,outcome);let notes=[],tag='',detail='';
 if(outcome==='hit'){
  r.correct++;r.streak++;r.miss=0;let income=2+Number(has(r,'墨契')),dmg=2+Number(has(r,'焰纹'));r.qi+=income;
  let target=r.foes.filter(e=>e.lane===r.lane).sort((a,b)=>a.pos-b.pos)[0];if(target)target.hp-=dmg;
  tag='破！';detail='真气 +'+income+' · 连击 '+r.streak;notes.push(target?'剑气命中'+target.name+'，造成 '+dmg+' 伤。':'当前路线已清空，剑气落空。');
  if(r.streak%3===0){let burst=2+(has(r,'裂镜')?2:0);r.foes.forEach(e=>e.hp-=burst);tag='三连诀';notes.push('全场追击 '+burst+' 伤。');if(has(r,'心灯'))r.hp=Math.min(r.max,r.hp+2)}
  let k=clearDefeated(r);if(k)notes.push('击散 '+k+' 名敌人。');r.fx='hit';
 }else if(outcome==='miss'){
  r.streak=0;r.miss++;let breach=travel(r,1,true);tag='破绽';detail='连击归零 · 普通敌人突进 1 格';notes.push(breach||'敌影已向阵心逼近。');
  if(r.miss===2&&r.hp>0&&!r.rescued){r.rescued=true;r.miss=0;r.shield+=2;notes.push('余火护体：连续失误，获得 2 层应急护盾。')}r.fx='miss';
 }else{r.streak=0;r.miss=0;r.hints++;tag='借灯';detail='连击归零 · 本题无真气';notes.push('本回合可用已有真气布阵。');r.fx='hint'}
 r.result={tag,detail,notes,outcome};log(r,LEX[id].join(' · ')+'｜'+detail+'。'+notes.join(''));if(!r.hp)finish(r,false);save();return true;
}
function cast(r,skill,lane){
 if(!r||r.phase!=='deploy'||r.fired||!Number.isInteger(lane)||lane<0||lane>4)return false;
 let cost=SPELLS.find(x=>x.id===skill)?.cost;if(cost===undefined||r.qi<cost)return false;
 let msg='';if(skill==='ward'){if(r.wards[lane]>=2)return false;r.wards[lane]++;msg='第 '+(lane+1)+' 路剑阵升至 '+r.wards[lane]+' 重。'}
 if(skill==='slash'){let victims=r.foes.filter(e=>e.lane===lane);if(!victims.length)return false;let dmg=4+(has(r,'潮鸣')?3:0);victims.forEach(e=>e.hp-=dmg);clearDefeated(r);msg='引炎斩命中第 '+(lane+1)+' 路，造成 '+dmg+' 伤。'}
 if(skill==='shield'){r.shield+=2;msg='护盾 +2，可抵消下次破阵的伤害。'}
 r.qi-=cost;r.fired=true;r.result.notes.push(msg);log(r,msg);save();return true;
}
function finish(r,win){if(r.settled)return;r.settled=true;r.win=win;r.phase=win?'reward':'defeat';data.records.push({ch:r.ch,win,correct:r.correct,n:r.turn+1,kills:r.kills,hp:r.hp,at:Date.now()});log(r,win?'阵线守住，本折通关。':'本折失守。');save()}
function advance(r){if(!r||r.phase!=='deploy')return false;let hits=0;
 r.wards.forEach((n,l)=>{let e=r.foes.filter(x=>x.lane===l).sort((a,b)=>a.pos-b.pos)[0];if(n&&e){e.hp-=n*2;hits+=n*2}});clearDefeated(r);
 let breach=travel(r,1);r.lastAction=(hits?'剑阵造成 '+hits+' 伤。':'')+(breach||'敌阵推进。');log(r,r.lastAction);
 if(!r.hp||r.turn===r.plan.length-1)finish(r,r.hp>0&&!r.foes.some(e=>e.boss));else{r.turn++;prepare(r)}save();return true;
}
function takeReward(r,choice){if(!r||r.phase!=='reward')return false;
 if(r.ch<4){if(!ACTS[r.ch].reward.includes(choice))return false;if(!data.relics[r.ch])data.relics[r.ch]=choice}else{if(!['归还万名','守炉传灯'].includes(choice))return false;data.ending=choice}
 data.cleared=Math.max(data.cleared,r.ch+1);r.phase='cleared';r.endingChoice=choice;save();return true}

const DAY = 86400000;
const TEN_MINUTES = 600000;
const RECALL_INTERVALS = [1, 3, 7, 14, 30];
const EXAMPLES = [
 ['One ember still glows in the ash.','灰烬里还有一粒余火在发光。'],
 ['She keeps her oath to the village.','她信守对村子的誓言。'],
 ['We forge a sword before dawn.','我们在黎明前锻造一把剑。'],
 ['Two riders guard the gate.','两名骑手守卫着山门。'],
 ['A spark lands on his sleeve.','一粒火花落在他的衣袖上。'],
 ['The blade reflects the moon.','刀刃映出月亮。'],
 ['The gate offers shelter from the storm.','山门为人们提供了躲避风暴的庇护所。'],
 ['Raise the lamp as a signal.','举起灯作为信号。'],
 ['The ferry leaves at dawn.','渡船在黎明时出发。'],
 ['We rescue a child from the river.','我们从河里救起一个孩子。'],
 ['The current carries the boat away.','水流把船带远了。'],
 ['Drop the anchor beside the pier.','在码头旁抛锚。'],
 ['We cross the river at night.','我们在夜里渡过这条河。'],
 ['The bridge shakes in the wind.','桥在风中摇晃。'],
 ['A lantern hangs above the boat.','一盏灯笼挂在船上方。'],
 ['I trust the old ferryman.','我信任那位老艄公。'],
 ['The archive holds the lost names.','档案馆里保存着那些失落的名字。'],
 ['We record each name in ink.','我们用墨水记下每个名字。'],
 ['Rain can erase the writing.','雨水能抹去那些字迹。'],
 ['A trace of ink remains.','一丝墨迹留了下来。'],
 ['The witness remembers her face.','那位证人记得她的脸。'],
 ['We restore the broken pages.','我们修复那些破损的书页。'],
 ['One memory survives the fire.','一段记忆在大火后留存下来。'],
 ['They seal the gate with wax.','他们用蜡封住了山门。'],
 ['The mirror shows an empty room.','镜子里映出一间空屋。'],
 ['An echo returns from the cave.','洞穴里传来一声回响。'],
 ['Still pools reflect the stars.','平静的水潭映照着星星。'],
 ['Her shadow falls across the stone.','她的影子落在石头上。'],
 ['Cracks reveal a hidden door.','裂缝使一道暗门显露出来。'],
 ['He makes a promise by the river.','他在河边许下承诺。'],
 ['Choose a path through the mist.','在雾中选择一条路。'],
 ['Please return the borrowed lamp.','请归还借来的灯。'],
 ['Saving the town takes sacrifice.','拯救小镇需要付出牺牲。'],
 ['The children inherit the forge.','孩子们继承了锻造坊。'],
 ['Open the gate to release the spirits.','打开山门，释放被困的灵魂。'],
 ['Ring the bell to awaken the guardian.','敲钟唤醒守护者。'],
 ['At dawn the tower glows gold.','黎明时，高塔泛起金光。'],
 ['We endure the cold together.','我们一起忍受寒冷。'],
 ['Each lantern holds a soul.','每盏灯里都住着一个灵魂。'],
 ['Together we rebuild the village.','我们一起重建村子。']
];

function scheduleOf(rec) {
 if (!Number.isFinite(rec.due)) {
  rec.stage = 0;
  rec.due = (rec.last || Date.now()) + (rec.lastOutcome === 'hit' ? DAY : TEN_MINUTES);
 }
 return rec.due;
}

function studyOrder(ids, now = Date.now()) {
 return ids.slice().sort((a,b) => {
  const x=data.book[a], y=data.book[b], dx=scheduleOf(x), dy=scheduleOf(y);
  return Number(dy<=now)-Number(dx<=now) || Number(x.lastOutcome==='hit')-Number(y.lastOutcome==='hit') || dx-dy;
 });
}
function seenIds(){return Object.keys(data.book).map(Number)}
function dueIds(now=Date.now()){return studyOrder(seenIds().filter(i=>scheduleOf(data.book[i])<=now),now)}
function whenDue(due,now=Date.now()){
 const minutes=Math.ceil((due-now)/60000);
 if(minutes<=0)return '现在';
 if(minutes<60)return minutes+' 分钟后';
 if(minutes<=1440)return Math.ceil(minutes/60)+' 小时后';
 return Math.ceil(minutes/1440)+' 天后';
}
function alreadyExposed(rec,now){
 return now-rec.last<6*3600000 || new Date(now).toDateString()===new Date(rec.last).toDateString();
}

// Only a due, unaided, independent spelling recall advances the interval.
function recordRetrieval(id, outcome, now=Date.now(), localRetry=false){
 const rec=data.book[id], due=scheduleOf(rec);
 const independent=!localRetry && !alreadyExposed(rec,now) && outcome!=='hint';
 if(independent){
  rec.recallN=(rec.recallN||0)+1;
  if(outcome==='hit')rec.recallOK=(rec.recallOK||0)+1;
 }
 if(outcome!=='hit'){
  rec.stage=0;rec.due=now+TEN_MINUTES;rec.lapses=(rec.lapses||0)+Number(outcome==='miss');
 }else if(independent&&due<=now){
  rec.stage=Math.min(RECALL_INTERVALS.length-1,(rec.stage||0)+1);
  rec.due=now+DAY*RECALL_INTERVALS[rec.stage];
 }else if(rec.lastOutcome!=='hit'||due<=now){
  rec.due=now+DAY;
 }
 rec.last=now;rec.lastOutcome=outcome;
 return independent;
}

function mark(r,id,outcome){
 const now=Date.now(),rec=data.book[id]??{tries:0,ok:0,err:0,hint:0,last:0,stage:0,due:now+DAY};
 data.book[id]=rec;scheduleOf(rec);
 rec.tries++;if(outcome==='hit')rec.ok++;else if(outcome==='miss')rec.err++;else rec.hint++;
 if(r.mode==='spell'&&rec.last)recordRetrieval(id,outcome,now);
 if(outcome!=='hit'){
  rec.stage=0;rec.due=now+TEN_MINUTES;
  r.missedWords??=[];
  if(!r.missedWords.includes(id))r.missedWords.push(id);
  r.echoQueue??=[];
  if(!r.echoQueue.some(q=>q.id===id))r.echoQueue.push({id,after:r.turn+3});
 }
 rec.last=now;rec.lastOutcome=outcome;
}
function pendingEcho(r){
 if(!r||r.phase!=='ask'||r.echoTurn===r.turn)return null;
 return r.echoQueue?.find(q=>q.after<=r.turn && q.id!==r.plan[r.turn])||null;
}
function startEcho(r){
 const pending=pendingEcho(r);
 if(!pending||r.echo)return;
 r.echo={id:pending.id,result:null};r.echoQueue=r.echoQueue.filter(q=>q!==pending);
 r.echoTurn=r.turn;save();
}
function gradeEcho(r,value){
 if(!r?.echo||r.echo.result)return false;
 const {id}=r.echo,outcome=value===null?'hint':value.trim().toLowerCase()===LEX[id][0]?'hit':'miss';
 recordRetrieval(id,outcome,Date.now(),true);
 r.echo.result=outcome;save();return true;
}


const BEASTS=[
 ['墨祟','墨狼','山门石阶','低伏的墨狼沿阵路扑近。'],
 ['溺影','河灵','白芦渡口','从渡船下浮出的水祟，手中水灯泛着青光。'],
 ['纸傀','纸鹤','藏名阁','废弃的封条折成双翼，在藏阁列阵。'],
 ['镜魇','镜灵','无相镜渊','镜面碎片绕身旋转，紫芒暴露了它的位置。'],
 ['余孽','烬兽','归名天炉','熔炉泄出的余火凝成一头赤鳞火蜥。'],
 ['铁面煞','重甲','第二折起','举盾入阵的重甲妖将。每次破阵造成 3 伤。'],
 ['噬名相','首领','归名天炉','青铜巨相每回合行进 0.36 格，必须在终阵前击碎。']
];
function beastIndex(e,ch){return e.boss?6:e.elite?5:ch}
function figure(index){return '<span aria-hidden="true" class="model model-'+index+'"></span>'}
function routeMap(ch){
 return '<section class="routewrap"><div class="route-scroll"><div class="worldmap"><div class="maplegend">烬河行旅图</div>'+ACTS.map((a,i)=>{
  const state=i<data.cleared?'已通关':i>data.cleared?'未开启':'可挑战',here=i===ch;
  return '<button data-act="chapter" data-ch="'+i+'" class="mapnode '+(here?'here ':'')+(i>data.cleared?'unopened':'')+'" style="--x:'+([10,30,50,70,90][i])+'%;--y:'+([64,74,54,65,43][i])+'%" aria-label="第'+a.n+'折 '+a.name+' '+state+'"><i>'+a.n+'</i><span><b>'+a.area+'</b><small>'+state+'</small></span></button>'
 }).join('')+'</div></div></section>';
}
function laneHtml(r,l){
 const foes=r.foes.filter(e=>e.lane===l).sort((a,b)=>a.pos-b.pos||a.id-b.id);
 const desc=foes.map(e=>e.name+' '+e.hp+' 血，距阵心 '+Math.ceil(e.pos)+' 格').join('；')||'暂无敌人';
 let actors=foes.map((e,i)=>{
  const cluster=foes.filter(o=>Math.abs(o.pos-e.pos)<.57),rank=cluster.indexOf(e);
  const pos=Math.max(6,Math.min(92,e.pos*16.2+3))+(rank-(cluster.length-1)/2)*4;
  return '<span class="enemy '+(e.boss?'boss ':e.elite?'elite ':'')+(e.pos<=1.5?'danger':'')+'" style="left:'+pos+'%;--lift:'+((rank%2)*9)+'px;--hp:'+(100*e.hp/e.max)+'%;z-index:'+(4+i)+'" aria-label="'+e.name+' '+e.hp+' 血">'+figure(beastIndex(e,r.ch))+'<b class="enemyhp">'+e.hp+'</b><i></i></span>'
 }).join('');
 return '<button class="lane '+(l===r.lane?'picked':'')+'" data-act="lane" data-lane="'+l+'" aria-pressed="'+(l===r.lane)+'" aria-label="第'+CN[l]+'路，'+desc+'" title="'+desc+'"><strong>'+CN[l]+'</strong><div class="track">'+(r.wards[l]?'<span class="ward raised">'+figure(7)+'<sup>'+r.wards[l]+'重</sup></span>':'')+actors+'</div></button>';
}
function enemyDetails(r){
 const group=r.foes.filter(e=>e.lane===r.lane).sort((a,b)=>a.pos-b.pos);
 if(!group.length)return '<strong>第'+CN[r.lane]+'路</strong>　当前安全，可提前立阵。';
 const e=group[0];return '<strong>'+e.name+'</strong>　生命 '+e.hp+'/'+e.max+'　·　距阵心 '+Math.ceil(e.pos)+' 格'+(e.pos<=1?'　<span class="warndot">即将破阵</span>':'')+(group.length>1?'　·　本路共 '+group.length+' 敌':'');
}
function bestiary(){
 openDialog('异兽图录','<div class="bestiary">'+BEASTS.map(([name,type,area,bio],i)=>'<article>'+figure(i)+'<div><small>'+area+' · '+type+'</small><h3>'+name+'</h3><p>'+bio+(i<5?' 突破阵心造成 2 伤。':'')+'</p></div></article>').join('')+'</div>');
}


function exampleFor(id){
 const [en,cn]=EXAMPLES[id],word=LEX[id][0];
 const example=en.replace(new RegExp('\\b'+word+'\\b','i'),s=>'<strong>'+s+'</strong>');
 return '<div class="usage"><span>入句</span><div>'+example+'<small>'+cn+'</small></div></div>';
}
function deadlineLabel(rec){return whenDue(scheduleOf(rec))}
function dailySummary(){
 const ids=seenIds(),due=dueIds(),next=ids.length?Math.min(...ids.map(i=>scheduleOf(data.book[i]))):0;
 let text=due.length?'有 '+due.length+' 个词到了复习时间。':ids.length?'下次复习在 '+whenDue(next)+'。':'在阵中遇到第一个词后，词谱会为它安排复习。';
 return '<aside class="daily"><div class="dailyicon">忆</div><div><b>今日温习</b><span>'+text+'</span></div>'+btn(due.length?'duereview':'book',due.length?'复习到期词':'打开词谱','quiet')+'</aside>';
}
function book(){
 const ids=seenIds(),due=dueIds(),next=ids.length?Math.min(...ids.map(i=>scheduleOf(data.book[i]))):0;
 const totals=Object.values(data.book),num=k=>totals.reduce((sum,x)=>sum+(x[k]||0),0);
 openDialog('归名词谱','<div class="studycounts"><div><b>'+due.length+'</b>到期待复习</div><div><b>'+ids.length+'/40</b>已见词</div><div><b>'+num('recallOK')+'/'+num('recallN')+'</b>独立拼写</div></div><p>'+(!ids.length?'每次答题都会把词收入词谱。':due.length?'先拼写已到期的词，每组最多五个。':'本轮到期词已清。下次复习在 '+whenDue(next)+'。')+'</p><div class="studyactions">'+
 (data.study?btn('continuestudy','继续上次未完成的温习','ink'):'')+
 btn('duereview','复习到期词 · '+Math.min(5,due.length),'ink',due.length?'':'disabled')+
 btn('drill','自由练习 · '+Math.min(5,ids.length),'quiet',ids.length?'':'disabled')+'</div><h3>复习间隔</h3><p>新词约 1 天后复习；错词或借灯词约 10 分钟后再来。到期时独立拼对，间隔依次延长到 3、7、14、30 天。跨日且至少 6 小时未看词才计入独立回忆。</p>'+btn('listwords','查看词表与到期时间','quiet',ids.length?'':'disabled'));
}
function drill(source='free',replace=false){
 const r=rNow();
 if(data.study&&!replace){
  if(data.study.source===source){review=data.study;showDrill();return}
  openDialog('有一组温习尚未结束','<p>已核对的结果已记入词谱。</p>'+btn('continuestudy','继续上组','quiet')+btn('newstudy','开始所选温习','ink','data-source="'+source+'"'));return;
 }
 let ids=source==='due'?dueIds():source==='chapter'?studyOrder(r?.missedWords||[]):studyOrder(seenIds());
 if(!ids.length){book();return}
 review={ids:ids.slice(0,5),i:0,ok:0,ind:0,indOK:0,source,result:null};
 data.study=review;save();showDrill();
}
function showDrill(){
 const v=review;if(!v)return;
 if(v.i>=v.ids.length){
  data.study=null;save();const due=dueIds().length;
  openDialog('温习完成','<p>本组答对 <b>'+v.ok+' / '+v.ids.length+'</b>，其中独立回忆 '+v.indOK+' / '+v.ind+'。下次日期已写入词谱。</p>'+(due?btn('duereview','继续到期词 · '+Math.min(5,due),'ink'):'')+btn('book','查看复习安排','quiet'));return;
 }
 let id=v.ids[v.i];
 openDialog(v.source==='due'?'到期温习':v.source==='chapter'?'战后重温':'词谱练习','<div class="memory"><div class="kicker">无选项提取　／　'+(v.i+1)+' OF '+v.ids.length+'</div><h3 class="word">'+LEX[id][1]+'</h3>'+(v.result?
 '<b>'+LEX[id][0]+'</b><p>'+v.result+'</p>'+exampleFor(id)+btn('drillnext',v.i+1===v.ids.length?'查看成绩':'下一词','ink'):
 '<form id="drillForm"><input name="answer" class="spellinput" placeholder="回想英文拼写" aria-label="回忆英文拼写" autocomplete="off" autocapitalize="off" spellcheck="false" required><button class="ink">核对拼写</button></form>'+btn('drillhint','想不起来 · 看词义和例句','linkbtn'))+'</div>');
 if(!v.result)db.querySelector('input')?.focus();
}
function drillAnswer(value){
 if(!review||review.result||review.i>=review.ids.length)return;
 const id=review.ids[review.i],rec=data.book[id],outcome=value===null?'hint':value.trim().toLowerCase()===LEX[id][0]?'hit':'miss';
 const independent=recordRetrieval(id,outcome);
 if(outcome==='hit')review.ok++;
 if(independent){review.ind++;if(outcome==='hit')review.indOK++}
 review.result=(outcome==='hit'?'拼写正确。':outcome==='hint'?'已看释义。':'再读一次这个词。')+(independent?'已记录独立回忆。':'')+'下次复习：'+deadlineLabel(rec)+'。';
 data.study=review;save();showDrill();
}
function echoPanel(r){
 const e=r.echo,id=e.id;
 return '<div class="echohead"><b>阵间回想</b><span>战场暂停</span></div><p class="prompt">刚才遇到过这个词。合上词谱，还能写出来吗？</p><h2 class="word">'+LEX[id][1]+'</h2>'+
 (e.result?'<strong>'+LEX[id][0]+'</strong><p>'+(e.result==='hit'?'想起来了！':'再看一眼它在句中的用法。')+'下次复习：'+deadlineLabel(data.book[id])+'。</p>'+exampleFor(id)+btn('echoend','回到本回合','ink'):
 '<form id="echoForm" class="options"><input name="answer" class="spellinput" placeholder="输入英文拼写" aria-label="阵间回想拼写" autocomplete="off" autocapitalize="off" spellcheck="false" required><button class="ink">核对</button></form>'+btn('echohint','再看一眼','linkbtn'))+'<small class="muted">这次回想只更新词谱，阵心与连击保持当前数值。</small>';
}
function listWords(){
 const ids=studyOrder(seenIds());
 openDialog('词表与复习时间','<p>先回想英文，再点开词条核对拼写和例句。</p><div class="vocablist">'+ids.map(id=>'<details data-vocab="'+id+'"><summary><b>'+LEX[id][1]+'</b><small>'+deadlineLabel(data.book[id])+'复习</small></summary><p>'+LEX[id][0]+'</p>'+exampleFor(id)+'</details>').join('')+'</div>');
 db.querySelectorAll('[data-vocab]').forEach(el=>el.addEventListener('toggle',()=>{if(el.open){data.book[Number(el.dataset.vocab)].last=Date.now();save()}}));
}


const artPrompts=["Use case: illustration-story. Create a portrait-format, full bleed original full-color Chinese fantasy martial cultivation manhua comic page, THREE equal-height panoramic horizontal panels stacked vertically, each wide cinematic 3:1, clean straight horizontal scene cuts with NO gutters. NO lettering, Chinese characters, balloons, typography, UI, numerals, text or watermarks. Professional hand-inked 2D print comic, assertive varying black contours, painterly background detail, dynamic foreshortening, crosshatched shadows, fabulous paper grain, cinematic light. Story: young adult female sword-forger Shen Yan with short dark hair, unmistakable teal scarf, brass hairpin, ivory and dark indigo layered robes, wields a long glowing amber fractured blade. TOP THIRD: establishing action shot, from waist up on the right half of image, fierce face visible, wielding brilliant orange flame sword towards left, blue-black angular mountain temple on distant LEFT with cinder rain and dark negative space for UI, midnight ultramarine vs hot amber. MIDDLE THIRD: reverse angle at mountain suspension bridge among ruins, close expressive silver-haired old ferryman wearing reed hat and torn grey robe on RIGHT presenting a glowing blue lantern to female swordswoman seen in profile, cyan mist, rust and indigo, emotionally charged. BOTTOM THIRD: dramatic final battle, a towering original ancient jade-and-brass mask spirit with empty face and broken glowing characters coalescing like sparks on RIGHT, heroine bracing blade against brilliant sunburst, a dawn breaking over ruined archive towers at LEFT. Ambitious dynamic comic illustration with a different camera angle in each scene, crisp and refined character anatomy. Original costumes, characters and composition.","Use case: illustration-story. One original high-end full-color Chinese cultivation manhua double-page consisting of TWO equal stacked wide panels, square canvas 1:1 so each half is 2:1, no text, no lettering, no speech balloons, no panel gutter. Original heroine is a young adult woman with short disheveled black hair, brass hairpin, teal scarf, ivory and indigo sword-forger robes, slender orange fire-forged blade. Rich, precise black ink, dramatic graphic shadows and luxurious vintage printed pigments, dynamic camera. TOP HALF: three quarter profile heroine seated on RIGHT in a towering decayed archive, opens a glowing ancient punctured ledger, loose ink slips swirl around brass lanterns in smoke, red ink dripping into water as ghostlike faces peer through, a dark atmospheric LEFT side reserved for overlay. BOTTOM HALF: a different frontal confrontation inside a shattered bronze mirror grotto, right-sided larger face of the heroine's double reaching from a mirror with tearful expression, real heroine in foreground on the LEFT with sword raised, opposing warm/cold light, dramatic mirror shards. Keep each scene visually coherent. Full bleed original 2D comic illustration.","Original panoramic ancient Chinese cultivation expedition map artwork. Ultra-wide horizontal 3:1 cinematic bird's eye landscape in intricate Chinese printed manhua linework mixed with mineral-color ink painting on warm parchment. Exactly five visually distinct landmarks arranged from LEFT to RIGHT as an illustrated journey. At x10% a dark green mountain temple with vermilion gate, x30% a cyan river and small ferry landing with a reed boat, x50% ochre multi-story library pavilion surrounded by fallen scrolls, x70% a purple fractured mirror canyon with crystals, x90% golden ancient furnace tower above glowing volcanic caldera. Winding path between regions. Detail across the entire width, ample simple negative area near the bottom for interactive labels added later. Sophisticated parchment cartography, jade greens, vermilion, lapis blue, amber pigments. No text, no calligraphy, no letters, numbers, frames, icons, banners, inset illustrations or overlays. Flat illustrated map, full bleed.","Create ONE original hand-painted 2D Chinese fantasy cultivation tactical battlefield environment atlas for an offline manhua game. A square canvas with EXACTLY two columns and three rows, SIX equal rectangular landscape panels, abutting, no gutters or panel lines. Each panel is a distinct playable environment viewed from a high almost top-down three-quarter angle with a broad open central traversable plane covering 80% of image. The gameplay movement is from RIGHT to LEFT so keep all paths and material seams roughly horizontal and leave space for five lanes to be overlaid later. Finely inked manhua brush outlines, dramatic cel-shaded painting, rich readable mineral colors. Objects framing the EDGES only. TOP LEFT: moss-green mountain gate terrace, warm lantern braziers and pine cliffs, broad pale cracked stone courtyard with engraved circular talisman. TOP RIGHT: turquoise reed ferry, horizontal wooden gangways over jade water with lily pads, rope posts and boats. MIDDLE LEFT: ruined archive of amber wood, fallen shelves and scattered parchment around an open burnt ochre tiled floor. MIDDLE RIGHT: lavender mirrored grotto, amethyst crystals around a luminous slate mirror plain. BOTTOM LEFT: red and bronze celestial furnace foundry, molten amber pools around an obsidian ritual plaza with golden lines. BOTTOM RIGHT: green high mountain training terrace bordered by bamboo. Crisp premium illustrated game environment art. ABSOLUTELY no characters, monsters, lettering, type, grid or numbers.","Original Chinese cultivation manhua game enemy sprite atlas. Landscape 2:1 layout, exactly FOUR evenly spaced columns and TWO rows, 8 different full-body figures, each centered within its own equal square cell with generous transparent margins, character height 80% of cell. Genuine fully transparent background in ALL cells. Nothing connecting figures, no contact shadows, no labels or type. All are chunky strong silhouette, 3/4 view FACING LEFT, combat stance, cel-shaded hand-inked character model with thick dark contours and warm rim light, high contrast silhouettes, readable at 60 pixels, anatomy coherent. Top row left to right: (1) skulking black ink wolf on four paws with a ragged mane and orange eyes; (2) a slender blue aquatic specter with serpentine tail in place of legs, tattered floating white scarf, cyan lantern; (3) an angular ochre origami warrior with broad folded crane wings and vermilion seals; (4) hooded violet mirror demon made of pointed reflective crystal shards. Bottom row left to right: (5) squat orange lava salamander with red hot ember scales; (6) massive rust-red horned armored brute carrying a slab shield, iron mask, heavy silhouette; (7) hovering golden bronze mask deity boss with floating ornate detached armor and long turquoise ribbons, wide and imposing; (8) glowing jade defensive sword totem, three swords floating over an engraved bronze mount. Equal 4x2 cell grid; complete feet and all appendages inside cells."];
const $=id=>document.getElementById(id),main=$('main'),dlg=$('dialog'),db=$('dialogbody');
const CN=['一','二','三','四','五'];
let view='home',review=null,flash='',audioCtx=null;
const rNow=()=>data.run;
function art(ch){return 'style="--art:var(--panel'+ch+')"'}
function btn(action,label,cl='quiet',extra=''){return '<button type="button" data-act="'+action+'" class="'+cl+'" '+extra+'>'+label+'</button>'}
function setView(id,html){view=id;main.innerHTML=html;$('savetext').textContent=storageIssue?'浏览器存储不可用 · 临时游玩':'本机自动存档';}
function say(s){$('live').textContent=s}
function scrollToTop(){window.scrollTo({top:0,behavior:'instant'})}
function openDialog(title,html){db.innerHTML='<div class="kicker">WORD FRONT　／　烬海残卷</div><h2>'+title+'</h2>'+html;if(!dlg.open)dlg.showModal()}
function shut(){if(dlg.open)dlg.close()}
function home(){
 const r=rNow(),active=r&& !['defeat','cleared'].includes(r.phase),ch=active?r.ch:Math.min(data.cleared,4),a=ACTS[ch];
 const text=active?'继续第'+a.n+'折':data.cleared===5?'重访归名天炉':'翻开第'+a.n+'折';
 const desc=data.cleared===5?'天炉的火已熄。行卷录藏着你的结局，词谱里还留着一路找回的名字。':ch===0?'烬炉山门一夜失名。你是铸剑弟子沈砚，持一柄残剑，以词为诀，护送山下七户人家穿过火阵。':a.title+' '+a.goal;
 setView('home','<section class="hero" '+art(ch)+'><div class="herocontent"><div class="kicker">WORD FRONT　／　玄幻词阵战记</div><h1>烬海残卷</h1><p>'+desc+'</p>'+btn(active?'resume':'launch',text,'gold','data-ch="'+ch+'"')+'</div><span class="herometa">第 '+a.n+' 折　／　'+a.area+'</span></section><div class="sectionhead"><h2>江湖行卷</h2><small>通关　'+data.cleared+' / 5</small></div>'+routeMap(ch)+dailySummary());
}
function scene(r,kind){
 const a=ACTS[r.ch],mid=kind==='mid',start=kind==='intro',lost=kind==='defeat',claim=kind==='reward',won=kind==='cleared';
 let title=a.title,txt=a.quote,speaker=a.speaker,info=a.goal,opts='';
 if(start){opts=btn('enter','拔剑入阵','gold')+'<small class="muted">点选一路锁敌，再回答词诀。答后可施放一次术法。</small>'}
 if(mid){title=['石阶上的小姑娘','断桥前的最后一船','被划去的姓名','镜中的旧人','天炉裂开一线'][r.ch];txt=a.mid;speaker='阵中抉择';info='你只有一息时间。此次选择立即生效，并记入本折行卷。';opts=btn('route','分火护人　／　护盾 +3','relic','data-choice="分火护人"')+btn('route','收火炼剑　／　真气 +4','relic','data-choice="收火炼剑"')}
 if(lost){title=r.hp===0?'阵心已碎':'天炉未熄';speaker='本折失守';txt=r.hp===0?'最后一道护印裂开，余火退回你的掌心。':'最后一回合结束时，噬名相仍在天炉前。';info=(r.result?.outcome==='miss'&&r.hp===0?r.result.detail+'。'+r.result.notes.join(''):r.lastAction||r.result?.detail||'')+' 下次可先在敌人聚集的路线上立剑阵。';opts=btn('restart','重整阵线','gold')+btn('book','翻看本局生词')}
 if(claim||won){title=won&&r.ch===4?r.endingChoice:a.name+' · 破关';speaker=won?'已写入行卷':'战后纪事';txt=a.out;
 if(won&&r.ch===4)txt=r.endingChoice==='归还万名'?'你把剑熔成七枚小铃。每扇门响一次，就有一个名字回家。三年后，渡口的孩子仍会唱这支归名曲。':'你留下炉心，把铸剑台改成了夜学。每有一个孩子记住自己的名字，山上就多亮一盏灯。';
 info=(r.route==='分火护人'?'路上受你庇护的人回来替你掌灯。':'沿途收拢的余火在残剑上凝成新纹。');
 if(claim){let existing=data.relics[r.ch];opts='<b class="rewardtitle">'+(r.ch===4?'为这卷故事落款':existing?'重温传承':'选一件传承带入后续章节')+'</b>'+(r.ch===4?['归还万名','守炉传灯'].map((v,i)=>btn('reward',v+'<small>'+['熔剑为铃，把余火送还城中人。','留下炉心，守住山门的夜学。'][i]+'</small>','relic','data-choice="'+v+'"')).join(''):(existing?[existing]:a.reward).map(v=>btn('reward',v+'<small>'+RELICS[v]+'</small>','relic','data-choice="'+v+'"')).join(''))}
 else opts=(r.ch<4?btn('launch','启程 · '+ACTS[r.ch+1].name,'gold','data-ch="'+(r.ch+1)+'"'):btn('book','回到词谱，试试独立回忆','gold'))+btn('home','回主卷')}
 if((lost||claim||won)&&r.missedWords?.length)opts+=btn('chapterdrill','重温本折错词 · '+Math.min(5,r.missedWords.length),'quiet');
 const stat=(lost||claim||won)?'<div class="resultcard">阵心 '+r.hp+'/'+r.max+'　·　答对 '+r.correct+'/'+(r.turn+1)+'　·　击散 '+r.kills+' 名敌影'+(r.endingChoice&&r.ch<4?'<br>获得传承　'+r.endingChoice+' · '+RELICS[r.endingChoice]:'')+'</div>':'';
 setView('scene','<section class="scene" '+art(r.ch)+'><div><span class="kicker">第'+a.n+'折　／　'+a.area+'</span><h1>'+title+'</h1></div></section><section class="narrative"><div><div class="kicker">'+speaker+'</div><blockquote>'+txt+'</blockquote><p>'+info+'</p>'+stat+'</div><div class="options">'+opts+'</div></section>');scrollToTop()
}
function resume(){const r=rNow();if(!r)return home();if(!r.introSeen)return scene(r,'intro');if(['reward','cleared','defeat'].includes(r.phase))return scene(r,r.phase);if(!r.midSeen&&r.turn>=Math.floor(r.plan.length/2))return scene(r,'mid');startEcho(r);fight()}
function fight(motion=false){
 const r=rNow(),a=ACTS[r.ch],ask=r.phase==='ask',w=LEX[r.plan[r.turn]],t=r.result;
 let q=ask?(r.mode==='read'?'选出对应的中文释义':r.mode==='reverse'?'选出对应的英文单词':'凭记忆写出英文单词'):'本回合词诀';
 let choices=r.mode==='spell'?'<form id="spellForm" class="options"><input name="answer" class="spellinput" aria-label="输入英文拼写" placeholder="输入英文拼写" autocomplete="off" autocapitalize="off" spellcheck="false" required><button class="ink">出剑</button></form>':'<div class="choices">'+r.options.map((opt,i)=>btn('answer','<b>0'+(i+1)+'</b> '+LEX[opt][r.mode==='read'?1:0],'choice','data-word="'+opt+'"')).join('')+'</div>';
 const feedback=t?'<div class="feedback '+(t.outcome==='miss'?'bad':'')+'" role="status"><b>'+t.detail+'</b><p>'+t.notes.join(' ')+'</p></div>':'';
 const boardhint=(ask?'锁敌 · 第'+CN[r.lane]+'路。可点其他路线改变剑击目标。':'施术 · 第'+CN[r.lane]+'路。'+(r.fired?'术法已施放，准备推进。':'可切换路线施术，或保留真气。'));
 const p=r.echo?echoPanel(r):ask?'<p class="prompt">'+q+'</p><h2 class="word">'+w[r.mode==='read'?0:1]+'</h2>'+choices+btn('hint','借灯看释义 · 本题无真气','linkbtn')+'<div class="rules"><b>答对</b>　剑击 +'+(2+Number(has(r,'焰纹')))+' 伤，真气 +'+(2+Number(has(r,'墨契')))+'。三连答对追加全场追击。<br><b>答错</b>　连击归零，普通敌人立即突进一格。</div>':'<p class="prompt">'+q+'</p><h2 class="word">'+w[0]+'</h2><b>'+w[1]+'</b>'+feedback+(t.outcome!=='hit'?exampleFor(r.plan[r.turn])+'<small class="muted">已加入回想队列。满两个间隔题后重问，章末可在结算页重温。</small>':'')+btn('advance',r.turn+1===r.plan.length?'迎接终阵':'推进敌阵 · 下一回合','ink')+'<small class="muted">推进时剑阵先攻击，随后敌人前进。</small>';
 let stamp=!ask?'<span class="strip '+(t.outcome==='miss'?'bad':'')+'">'+t.tag+'</span>':'';
 setView('fight','<div class="topline"><div><span class="kicker">第'+a.n+'折　／　'+a.area+'</span><h1>'+a.name+'</h1></div><div class="statset">'+[['阵心',r.hp+'/'+r.max],['真气',r.qi],['护盾',r.shield],['连击',r.streak]].map(([n,v])=>'<div class="stat">'+n+' <em>'+v+'</em></div>').join('')+'</div></div><div class="fightgrid"><section class="front '+(motion?'impact '+r.fx:'')+'"><div class="cut" '+art(r.ch)+'><span class="kicker">本折目标</span><strong>'+a.area+'</strong><small>'+a.goal+'</small>'+stamp+'</div><div class="field" style="--ground:var(--ground'+r.ch+')"><div class="boardhead"><b>阵心　／　五路剑阵</b><button data-act="bestiary">异兽图录</button></div>'+[0,1,2,3,4].map(l=>laneHtml(r,l)).join('')+'</div><div class="foeline">'+enemyDetails(r)+'</div><div class="boardfoot">'+(flash||boardhint)+'<br><span class="muted">'+(r.lastAction?'上一回合　'+r.lastAction:'初始真气可立一重剑阵。敌人突破将造成 2 伤，铁面煞造成 3 伤。')+'</span></div></section><aside class="paper"><div class="kicker">词诀　／　回合 '+String(r.turn+1).padStart(2,'0')+' OF '+r.plan.length+'</div>'+p+'</aside></div><section class="spellbar"><div class="between"><strong>阵前术法</strong><small class="muted">'+(ask?'作答后可施术一次':r.fired?'本回合已施术':'当前施术目标 · 第'+CN[r.lane]+'路')+'</small></div><div class="spells">'+SPELLS.map((x,i)=>{let info=x.id==='slash'&&has(r,'潮鸣')?'对所选一路全体造成 7 伤。':x.info;return btn('cast','<i>'+['阵','斩','印'][i]+'</i><span><b>'+x.name+'</b><small>'+info+'</small></span><em>'+x.cost+' 真气</em>','spell','data-skill="'+x.id+'" '+(ask||r.fired||r.qi<x.cost?'disabled':''))}).join('')+'</div></section>');
}
function journal(){let r=rNow();let relics=Object.values(data.relics);openDialog('行卷录','<h3>传承</h3><p>'+ (relics.length?relics.map(v=>v+' · '+RELICS[v]).join('<br>'):'守住第一折后，可从两件传承中选一件带往下一折。')+'</p><h3>沿途纪事</h3>'+ACTS.slice(0,data.cleared).map(a=>'<div class="entry"><b>'+a.name+'</b>　'+a.out+'</div>').join('')+(data.ending?'<p>终卷落款　'+data.ending+'</p>':'')+(!data.cleared?'<p>山门失名。沈砚已接过炉火。</p>':'')+'<h3>当前战报</h3>'+(r?.log.length?r.log.slice(-12).reverse().map(e=>'<div class="entry">第 '+e.n+' 回合　'+e.text+'</div>').join(''):'<p>第一道词诀结算后，这里会记下伤害、奖惩与施术。</p>'))}
function settings(){openDialog('玩法与设置','<p>选中一路，回答词诀。普通剑击只打该路最前方的一名敌人。答对三题连发全场追击。</p><p>答后可施一次术。剑阵持续到本折结束；炎斩立即命中一路；护印能吸收破阵伤害。敌方左移至阵心即造成伤害。保持阵心至本折结束即可破关，最后一折还需击败噬名相。</p><p>答错会让普通敌人额外前进一步。每折首次连错两次且阵心仍在时，余火会提供 2 层应急护盾。</p><p class="muted">数字 1–3 答题，↑↓ 切换路线。拼写题用回车提交。可随时回主卷续玩。</p>'+btn('audio',data.muted?'音效：关 · 点击开启':'音效：开 · 点击关闭','quiet')+'<details class="credits"><summary>原画制作记录</summary><p>剧情、地图和战场立绘由内置 ImageGen 生成，均随游戏资源一同提供。</p>'+artPrompts.map(p=>'<p>'+p+'</p>').join('')+'</details>')}
function tone(good=true){if(!data.muted)playCue(good?'hit':'miss')}
function launch(ch,confirmed=false){const r=rNow();if(ch>data.cleared){let a=ACTS[ch];openDialog(a.name,'<p>'+a.title+'</p><p>通关前一折「'+ACTS[ch-1].name+'」并领取传承后开启。</p>');return}
 if(r&&!['defeat','cleared'].includes(r.phase)&&!confirmed){if(r.ch===ch){shut();resume();return}openDialog('另起一折？','<p>当前「'+ACTS[r.ch].name+'」的战局会结束。词谱和已领取传承会保留。</p>'+btn('confirmstart','进入'+ACTS[ch].name,'ink','data-ch="'+ch+'"'));return}
 shut();begin(ch);flash='';resume()}
function resolve(outcome){const r=rNow();if(!answer(r,outcome))return;flash='';tone(outcome==='hit');say(r.result.detail);if(r.phase==='deploy')fight(true);else resume()}
function action(b){const act=b.dataset.act,r=rNow(),ch=Number(b.dataset.ch||0);switch(act){
 case 'home':shut();home();scrollToTop();break;
 case 'resume':shut();resume();break;
 case 'bestiary':bestiary();break;case 'journal':journal();break;case 'book':book();break;case 'settings':settings();break;
 case 'audio':data.muted=!data.muted;save();tone();settings();break;
 case 'chapter':case 'launch':launch(ch);break;case 'confirmstart':launch(ch,true);break;
 case 'restart':launch(r.ch,true);break;
 case 'enter':r.introSeen=true;save();fight();scrollToTop();break;
 case 'route':if(!r.midSeen){r.route=b.dataset.choice;r.midSeen=true;let guard=r.route==='分火护人';if(guard)r.shield+=3;else r.qi+=4;log(r,r.route+'，'+(guard?'护盾 +3':'真气 +4'));r.lastAction=r.route+'，'+(guard?'护盾 +3':'真气 +4');save()}resume();break;
 case 'lane':r.lane=Number(b.dataset.lane);flash='';save();fight();break;
 case 'answer':resolve(Number(b.dataset.word)===r.plan[r.turn]?'hit':'miss');break;
 case 'hint':resolve('hint');break;
 case 'advance':if(advance(r)){flash='';resume();if(view==='fight'&&window.innerWidth<680)scrollToTop()}break;
 case 'cast':{const ok=cast(r,b.dataset.skill,r.lane);flash=ok?r.result.notes.at(-1):b.dataset.skill==='ward'?'本路已有两重剑阵，换一路布阵。':'本路没有敌人，请选有敌影的路线。';if(ok)tone();say(flash);fight();break}
 case 'reward':if(takeReward(r,b.dataset.choice)){tone();resume()}break;

 case 'listwords':listWords();break;
 case 'echohint':gradeEcho(r,null);fight();break;
 case 'echoend':if(r.echo?.result){r.echo=null;save();resume()}break;
 case 'continuestudy':review=data.study;showDrill();break;
 case 'newstudy':drill(b.dataset.source,true);break;
 case 'duereview':drill('due');break;
 case 'chapterdrill':drill('chapter');break;
 case 'drillhint':drillAnswer(null);break;
 case 'drill':drill();break;
 case 'drillnext':if(review?.result){review.i++;review.result=null;data.study=review;save();showDrill()}break;
 }}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled)action(b)});
document.addEventListener('submit',e=>{if(!['spellForm','drillForm','echoForm'].includes(e.target.id))return;e.preventDefault();const value=e.target.elements.answer.value.trim().toLowerCase();if(!value)return;if(e.target.id==='echoForm'){gradeEcho(rNow(),value);fight()}else if(e.target.id==='drillForm')drillAnswer(value);else{const r=rNow();resolve(value===LEX[r.plan[r.turn]][0]?'hit':'miss')}});
document.addEventListener('keydown',e=>{if(e.repeat||dlg.open||view!=='fight'||e.target.tagName==='INPUT')return;const r=rNow();if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();r.lane=(r.lane+(e.key==='ArrowUp'?4:1))%5;flash='';save();fight()}else if(!r.echo&&r.phase==='ask'&&r.mode!=='spell'&&['1','2','3'].includes(e.key)){e.preventDefault();resolve(r.options[Number(e.key)-1]===r.plan[r.turn]?'hit':'miss')}});
dlg.addEventListener('close',()=>{if(view==='home')home()});
window.addEventListener('pageshow',()=>{if(view==='home'&&!dlg.open)home()});
home();

document.getElementById("soundToggle").hidden=true;document.getElementById("musicToggle").hidden=true;if(document.getElementById("achToggle"))document.getElementById("achToggle").hidden=true;
const back=document.createElement("a");back.href="#atlas";back.textContent="返回十二界";back.style.color="#f2cb82";document.querySelector("nav").prepend(back);
}else{
const COURT_FILMS={"journal":"assets/video/94d045ec1450324b97e4.webm","book":"assets/video/2faa6509bec414889028.webm","tasks":"assets/video/f96dca0ec415420e1074.webm","achievements":"assets/video/23de8b10604719926e93.webm","atlas":"assets/video/62ee67d482389083e2c4.webm"};
const LOBBY_MOVIE='assets/video/6929ffb8a41f6daeaef8.webm';
const LESSON_ART=["assets/image/86a724d321fcff145fc3.webp","assets/image/6ede634554df8886ef68.webp","assets/image/62c064b163a7100c0192.webp","assets/image/2ec664110356cab0e374.webp"];
const ALL_IDS=WORDS.map((_,i)=>i);const PROLOGUE_WORDS=["ember","oath","forge","guard","spark","blade","shelter","signal","ferry","rescue","current","anchor","cross","bridge","lantern","trust","archive","record","erase","trace","witness","restore","memory","seal","mirror","echo","reflect","shadow","reveal","promise","choose","return","sacrifice","inherit","release","awaken","dawn","endure","soul","rebuild"];const EXAMPLE_BY_WORD={"ember":["One ember still glows in the ash.","灰烬里还有一粒余火在发光。"],"oath":["She keeps her oath to the village.","她信守对村子的誓言。"],"forge":["We forge a sword before dawn.","我们在黎明前锻造一把剑。"],"guard":["Two riders guard the gate.","两名骑手守卫着山门。"],"spark":["A spark lands on his sleeve.","一粒火花落在他的衣袖上。"],"blade":["The blade reflects the moon.","刀刃映出月亮。"],"shelter":["The gate offers shelter from the storm.","山门为人们提供了躲避风暴的庇护所。"],"signal":["Raise the lamp as a signal.","举起灯作为信号。"],"ferry":["The ferry leaves at dawn.","渡船在黎明时出发。"],"rescue":["We rescue a child from the river.","我们从河里救起一个孩子。"],"current":["The current carries the boat away.","水流把船带远了。"],"anchor":["Drop the anchor beside the pier.","在码头旁抛锚。"],"cross":["We cross the river at night.","我们在夜里渡过这条河。"],"bridge":["The bridge shakes in the wind.","桥在风中摇晃。"],"lantern":["A lantern hangs above the boat.","一盏灯笼挂在船上方。"],"trust":["I trust the old ferryman.","我信任那位老艄公。"],"archive":["The archive holds the lost names.","档案馆里保存着那些失落的名字。"],"record":["We record each name in ink.","我们用墨水记下每个名字。"],"erase":["Rain can erase the writing.","雨水能抹去那些字迹。"],"trace":["A trace of ink remains.","一丝墨迹留了下来。"],"witness":["The witness remembers her face.","那位证人记得她的脸。"],"restore":["We restore the broken pages.","我们修复那些破损的书页。"],"memory":["One memory survives the fire.","一段记忆在大火后留存下来。"],"seal":["They seal the gate with wax.","他们用蜡封住了山门。"],"mirror":["The mirror shows an empty room.","镜子里映出一间空屋。"],"echo":["An echo returns from the cave.","洞穴里传来一声回响。"],"reflect":["Still pools reflect the stars.","平静的水潭映照着星星。"],"shadow":["Her shadow falls across the stone.","她的影子落在石头上。"],"reveal":["Cracks reveal a hidden door.","裂缝使一道暗门显露出来。"],"promise":["He makes a promise by the river.","他在河边许下承诺。"],"choose":["Choose a path through the mist.","在雾中选择一条路。"],"return":["Please return the borrowed lamp.","请归还借来的灯。"],"sacrifice":["Saving the town takes sacrifice.","拯救小镇需要付出牺牲。"],"inherit":["The children inherit the forge.","孩子们继承了锻造坊。"],"release":["Open the gate to release the spirits.","打开山门，释放被困的灵魂。"],"awaken":["Ring the bell to awaken the guardian.","敲钟唤醒守护者。"],"dawn":["At dawn the tower glows gold.","黎明时，高塔泛起金光。"],"endure":["We endure the cold together.","我们一起忍受寒冷。"],"soul":["Each lantern holds a soul.","每盏灯里都住着一个灵魂。"],"rebuild":["Together we rebuild the village.","我们一起重建村子。"]};const PROMPTS=["Use case: illustration-story. Create a portrait-format, full bleed original full-color Chinese fantasy martial cultivation manhua comic page, THREE equal-height panoramic horizontal panels stacked vertically, each wide cinematic 3:1, clean straight horizontal scene cuts with NO gutters. NO lettering, Chinese characters, balloons, typography, UI, numerals, text or watermarks. Professional hand-inked 2D print comic, assertive varying black contours, painterly background detail, dynamic foreshortening, crosshatched shadows, fabulous paper grain, cinematic light. Story: young adult female sword-forger Shen Yan with short dark hair, unmistakable teal scarf, brass hairpin, ivory and dark indigo layered robes, wields a long glowing amber fractured blade. TOP THIRD: establishing action shot, from waist up on the right half of image, fierce face visible, wielding brilliant orange flame sword towards left, blue-black angular mountain temple on distant LEFT with cinder rain and dark negative space for UI, midnight ultramarine vs hot amber. MIDDLE THIRD: reverse angle at mountain suspension bridge among ruins, close expressive silver-haired old ferryman wearing reed hat and torn grey robe on RIGHT presenting a glowing blue lantern to female swordswoman seen in profile, cyan mist, rust and indigo, emotionally charged. BOTTOM THIRD: dramatic final battle, a towering original ancient jade-and-brass mask spirit with empty face and broken glowing characters coalescing like sparks on RIGHT, heroine bracing blade against brilliant sunburst, a dawn breaking over ruined archive towers at LEFT. Ambitious dynamic comic illustration with a different camera angle in each scene, crisp and refined character anatomy. Original costumes, characters and composition.","Use case: illustration-story. One original high-end full-color Chinese cultivation manhua double-page consisting of TWO equal stacked wide panels, square canvas 1:1 so each half is 2:1, no text, no lettering, no speech balloons, no panel gutter. Original heroine is a young adult woman with short disheveled black hair, brass hairpin, teal scarf, ivory and indigo sword-forger robes, slender orange fire-forged blade. Rich, precise black ink, dramatic graphic shadows and luxurious vintage printed pigments, dynamic camera. TOP HALF: three quarter profile heroine seated on RIGHT in a towering decayed archive, opens a glowing ancient punctured ledger, loose ink slips swirl around brass lanterns in smoke, red ink dripping into water as ghostlike faces peer through, a dark atmospheric LEFT side reserved for overlay. BOTTOM HALF: a different frontal confrontation inside a shattered bronze mirror grotto, right-sided larger face of the heroine's double reaching from a mirror with tearful expression, real heroine in foreground on the LEFT with sword raised, opposing warm/cold light, dramatic mirror shards. Keep each scene visually coherent. Full bleed original 2D comic illustration.","Original panoramic ancient Chinese cultivation expedition map artwork. Ultra-wide horizontal 3:1 cinematic bird's eye landscape in intricate Chinese printed manhua linework mixed with mineral-color ink painting on warm parchment. Exactly five visually distinct landmarks arranged from LEFT to RIGHT as an illustrated journey. At x10% a dark green mountain temple with vermilion gate, x30% a cyan river and small ferry landing with a reed boat, x50% ochre multi-story library pavilion surrounded by fallen scrolls, x70% a purple fractured mirror canyon with crystals, x90% golden ancient furnace tower above glowing volcanic caldera. Winding path between regions. Detail across the entire width, ample simple negative area near the bottom for interactive labels added later. Sophisticated parchment cartography, jade greens, vermilion, lapis blue, amber pigments. No text, no calligraphy, no letters, numbers, frames, icons, banners, inset illustrations or overlays. Flat illustrated map, full bleed.","Create ONE original hand-painted 2D Chinese fantasy cultivation tactical battlefield environment atlas for an offline manhua game. A square canvas with EXACTLY two columns and three rows, SIX equal rectangular landscape panels, abutting, no gutters or panel lines. Each panel is a distinct playable environment viewed from a high almost top-down three-quarter angle with a broad open central traversable plane covering 80% of image. The gameplay movement is from RIGHT to LEFT so keep all paths and material seams roughly horizontal and leave space for five lanes to be overlaid later. Finely inked manhua brush outlines, dramatic cel-shaded painting, rich readable mineral colors. Objects framing the EDGES only. TOP LEFT: moss-green mountain gate terrace, warm lantern braziers and pine cliffs, broad pale cracked stone courtyard with engraved circular talisman. TOP RIGHT: turquoise reed ferry, horizontal wooden gangways over jade water with lily pads, rope posts and boats. MIDDLE LEFT: ruined archive of amber wood, fallen shelves and scattered parchment around an open burnt ochre tiled floor. MIDDLE RIGHT: lavender mirrored grotto, amethyst crystals around a luminous slate mirror plain. BOTTOM LEFT: red and bronze celestial furnace foundry, molten amber pools around an obsidian ritual plaza with golden lines. BOTTOM RIGHT: green high mountain training terrace bordered by bamboo. Crisp premium illustrated game environment art. ABSOLUTELY no characters, monsters, lettering, type, grid or numbers.","Original Chinese cultivation manhua game enemy sprite atlas. Landscape 2:1 layout, exactly FOUR evenly spaced columns and TWO rows, 8 different full-body figures, each centered within its own equal square cell with generous transparent margins, character height 80% of cell. Genuine fully transparent background in ALL cells. Nothing connecting figures, no contact shadows, no labels or type. All are chunky strong silhouette, 3/4 view FACING LEFT, combat stance, cel-shaded hand-inked character model with thick dark contours and warm rim light, high contrast silhouettes, readable at 60 pixels, anatomy coherent. Top row left to right: (1) skulking black ink wolf on four paws with a ragged mane and orange eyes; (2) a slender blue aquatic specter with serpentine tail in place of legs, tattered floating white scarf, cyan lantern; (3) an angular ochre origami warrior with broad folded crane wings and vermilion seals; (4) hooded violet mirror demon made of pointed reflective crystal shards. Bottom row left to right: (5) squat orange lava salamander with red hot ember scales; (6) massive rust-red horned armored brute carrying a slab shield, iron mask, heavy silhouette; (7) hovering golden bronze mask deity boss with floating ornate detached armor and long turquoise ribbons, wide and imposing; (8) glowing jade defensive sword totem, three swords floating over an engraved bronze mount. Equal 4x2 cell grid; complete feet and all appendages inside cells.","Original Chinese fantasy cultivation hand-inked full color game sprite bestiary, a STRICT 4 columns by 4 rows square atlas 16 distinct creatures. Exactly one full-body monster in each equal square cell, centered with margins, strong distinct silhouettes, combat crouch facing LEFT, outer ink contours, readable cel shading, premium hand-painted Chinese manhua. Pure white uniform background throughout, no shadows, no labels, typography, border or numbers. Row1 left to right: white antlered snow stag, frost blue snow leopard, ice-winged owl, armored mammoth calf. Row2: red horned sand scorpion, ochre pottery guardian, striped desert fox with three tails, sandstone cobra. Row3: jade bamboo mantis, dark moss-backed boar, mushroom-capped forest spirit, turquoise plumed basilisk. Row4: violet thunder raven, brass clockwork tiger, indigo abyssal manta spirit, jade scaled wingless dragon captain. NO human characters. Keep each creature wholly in its square cell. Visually distinct shapes and color.","A square 3 by 3 atlas of NINE different top-down tactical battle environments for an original hand painted full color Chinese manhua fantasy game. Nine abutting equal square panels, sharp straight borders without gutters, good lighting, NO lettering, markers, creatures, humans, roads that block the center, numbers or type. Each shows a traversable clearing occupying 80% of the center with environmental props around edges only. Top row: snowy monastery courtyard with prayer ropes / sunken desert bronze observatory / bamboo forest shrine with glowing jade pool. Middle row: thunder struck violet mountain summit / golden imperial clockwork courtyard and gears / pale coral underwater palace. Bottom row: floating celestial stone causeway over clouds / twilight ghost market of hanging red lanterns / lush moonlit blue flower garden around ancient pale altar. Detailed overhead traversable ground with beautiful rich contrasting illustration, comic linework, rocky textures.","Create a single epic panoramic 3:1 FULL BLEED hand-painted Chinese fantasy atlas, classical mineral pigments on parchment, detailed atmospheric isometric mountains, clouds, branching trade routes, varied miniature realms, no words or lettering or border. Twelve connected regions in roughly a 6-column 2-row arrangement. Top row left to right: snowy temple, desert oasis observatory, jade bamboo island, violet lightning plateau, a brass clockwork capital, coral sea palace. Bottom row left to right: green mountain-forge gate, ferry with reeds, ochre library city, amethyst mirror canyon, floating stairway above clouds, great amber heavenly furnace. A luminous river flows from left to right becoming an amber sacred road, rich classical manhua game world map, daylight, crisp illustrated geography, ample empty space around landmarks for separately added UI labels. No text, no numerals, no seals. Cinematic believable geography, high quality book artwork."];
const MUSIC={"home":"assets/audio/a098210f29a846086a6f.mp3","lesson":"assets/audio/d8e38aa89df873e65fec.mp3","watch":"assets/audio/a6d2c6f680bc48e8e018.mp3","fight":"assets/audio/0fd8609ff90fd53c5516.mp3","river":"assets/audio/5cfdd4344d70904bde6e.mp3","mirror":"assets/audio/038a52832c19d269d3ec.mp3","snow":"assets/audio/dbed97d41cc8b9e1a6f9.mp3","sand":"assets/audio/796585d7addf7917fd66.mp3","thunder":"assets/audio/b16b01b72608dc955a4f.mp3","gears":"assets/audio/c81fdc4dacba12bfbafe.mp3","sea":"assets/audio/9ad171b7f50231db3087.mp3","cloud":"assets/audio/b850a1848c8945f33975.mp3","furnace":"assets/audio/418dbfdaef8ed581ddb1.mp3"};const TRACKS={"home":["主卷","Taohua","taohua","https://peritune.com/blog/2021/03/03/taohua/"],"lesson":["教学与剧情","Chinatown (Healing)","chinatown","https://peritune.com/blog/2017/06/22/chinatown/"],"watch":["守阵读词","Wuxia2 (Guzheng & Pipa)","strings","https://peritune.com/blog/2018/10/13/wuxia2/"],"fight":["敌近阵前","Wuxia2 (Orchestra)","wuxia","https://peritune.com/blog/2018/10/13/wuxia2/"],"river":["章节配乐","流水","chapters/Liu_Shui.ogg","https://commons.wikimedia.org/wiki/File:Liu_Shui.ogg","Charlie Huang","CC BY-SA 3.0"],"mirror":["章节配乐","Numina","chapters/Numina.mp3","https://peritune.com/blog/2019/09/23/numina/"],"snow":["章节配乐","梅花三弄（泛音选段）","chapters/MHSN_clip.ogg","https://commons.wikimedia.org/wiki/File:MHSN_clip.ogg","Charlie Huang","CC BY-SA 3.0"],"sand":["章节配乐","Desert6","chapters/Desert6.mp3","https://peritune.com/blog/2021/12/14/desert6/"],"thunder":["章节配乐","Wuxia","chapters/Wuxia.mp3","https://peritune.com/blog/2018/06/24/wuxia/"],"gears":["章节配乐","Folk Chinese","chapters/Folk_Chinese.mp3","https://peritune.com/blog/2018/01/14/folk_chinese/"],"sea":["章节配乐","阳关三叠","chapters/Guqin-Yangguan_Sandie.ogg","https://commons.wikimedia.org/wiki/File:Guqin-Yangguan_Sandie.ogg","Charlie Huang","CC BY-SA 3.0"],"cloud":["章节配乐","Shenxian","chapters/Shenxian.mp3","https://peritune.com/blog/2020/06/05/shenxian/"],"furnace":["章节配乐","Wuxia3","chapters/Wuxia3.mp3","https://peritune.com/blog/2021/05/22/wuxia3/"]};const CHAPTER_MUSIC=["watch","river","lesson","mirror","snow","sand","home","thunder","gears","sea","cloud","furnace"];
const REGIONS=[
 ['烬炉山门','山门','七户人家的门牌在同一夜褪成白木。沈砚从熄灭的铸剑台捡起第一枚名字。','替守门人续上残缺的火印，送村民过关。',0,0,[0,2,16,5],'松烟 丹炉 金砂 鹤隐'],
 ['白芦水国','河湾','芦伯的渡船载着一城灯影，在逆流的烬河反复靠岸。水位每涨一寸，便有一座村庄消失。','循水灯找到失踪的摆渡人。',1,1,[1,4,19,5],'芦白 鸣潮 停舟 渔歌'],
 ['青简书城','藏阁','整座城建在层层叠起的书页上。守史人发现，昨夜的记录里多了一座从未存在的城门。','收回被纸傀撕走的户籍，查出伪造的史页。',2,2,[2,14,10,5],'竹简 青砚 残碑 藏墨'],
 ['无相镜渊','镜湖','镜民用倒影替人保管记忆，直到第一面镜子拒绝归还主人。','从镜阵里辨回真名，将裂隙封住。',3,3,[3,20,10,6],'照影 琉璃 藏月 碎玉'],
 ['霜脊雪庭','雪岭','北方的巡山铃传了三天，山下却听不见一声。雪庭把钟声封进了冰层。','越过雪廊，把刻有声纹的铜铃送到山顶。',5,0,[8,9,10,11],'听雪 银杉 寒钟 飞霜'],
 ['赤砂星垣','沙海','观星台记录的星宿一颗接一颗转黑。埋在沙下的王庭仍在向熄灭的星辰进贡。','从砂傀围阵中取回星盘，重新校准方位。',6,2,[12,13,14,15],'赤砂 伏星 月牙 沉金'],
 ['碧篁灵洲','竹海','竹林一夜移走了百里山道。守林人的刻痕被收进树心，连他自己也认不出归路。','找齐林中的路标，领迷失的药师回家。',7,1,[16,17,18,19],'听竹 苍藤 碧芽 青荫'],
 ['紫霆雷泽','雷台','每当古塔鸣钟，便有一条雷河流入云海。今夜雷声落下，却再也没有回响。','护送引雷石至雷台，重接断去的天线。',8,3,[20,21,9,6],'惊蛰 紫电 悬云 落雷'],
 ['金枢机国','机城','机城把每个人的姓氏刻成一枚齿轮。天轴停摆后，城中再没有人敢交换姓名。','让停摆的机枢重新咬合，释放被困的工匠。',9,2,[21,13,5,2],'铜雀 金轮 百铆 锁星'],
 ['沉珠海府','海底','潮落后，一座王府仍沉在海眼里。守珠人托梦，说海水正在把家书里的字一点点洗白。','潜入海眼为珍珠刻字，把家书带回岸边。',10,1,[22,1,19,15],'沉珠 鲛绡 浮鲸 寻潮'],
 ['天阶云阙','天阶','十二方的名字汇到天阶，成了托起云阙的砖。云上仙官不肯让这些砖回到人间。','攀上天阶，与巡天使争得开启天炉的令符。',11,0,[23,8,20,10],'扶摇 乘风 流霞 朝日'],
 ['万名归炉','天炉','十一个界域失落的名字都落在同一座炉底。炉门上最后一道题，须由记得它们的人亲手写下。','击破噬名相，让所有名字各回其家。',4,4,[4,23,17,6],'赤霄 归元 万灯 长明']
];
const SITES=['驿站','石桥','祭坛','古关','望台','渡口','地窟','阵眼'];
const MISSIONS=[
 ['送灯','一队护灯人被堵在狭道，最后一盏灯离油尽只差半寸。','守住阵心，护送灯队。','灵泉', '开局真气额外 +2'],
 ['探脉','探路者留下半张舆图，脉石上的划痕仍指着敌人的来路。','踏勘灵脉，收回舆图。','坚甲','敌方初始生命 +1'],
 ['护卷','驿卒抱着湿透的名册等在桥头，墨迹正随雨水散去。','在墨迹消散前护住名册。','缓流','敌人的持续移动速度降低 30%'],
 ['破围','雾影同时出现在两座烽台外，援军困在两道山梁之间。','守住交叉阵线，接应援军。','伏兵','每四回合有一路额外来敌'],
 ['寻踪','一串陌生的足迹止于碑下。被挖出的石匣里传来孩子的呼声。','找到守碑人，夺回石匣。','共鸣','剑阵每重的伤害 +1'],
 ['镇魁','地脉尽头的领主收拢残兵，准备带走整座驿站的真名。','守住阵心并击败镇关首领。','首领','需在本局结束前击败领主']
];
const SPECIES=[
 ['墨狼','奔袭',3,.052],['溺灯灵','漂浮',3,.040],['封书纸鹤','飞行',3,.051],['碎镜魇','漂浮',4,.042],
 ['烬鳞蜥','爬行',4,.048],['铁面煞','重甲',7,.030],['噬名相','漂浮',7,.028],['剑阵','固定',0,0],
 ['雪纹鹿','奔袭',4,.060],['冰牙豹','奔袭',4,.065],['霜翼鸮','飞行',3,.058],['披甲雪象','重甲',7,.027],
 ['赤尾蝎','爬行',4,.051],['砂陶卫','重甲',6,.032],['三尾砂狐','奔袭',3,.068],['鸣砂蛇','爬行',3,.056],
 ['玉刃螳','奔袭',4,.057],['苔甲豕','重甲',6,.037],['菌冠童','漂浮',4,.039],['翠羽蜥','爬行',4,.055],
 ['紫雷鸦','飞行',3,.069],['铜枢虎','重甲',6,.043],['夜潮魟','漂浮',5,.045],['巡天青蛟','飞行',6,.050]
];
const MAP_SIZE=16,MAP_COUNT=Math.ceil(WORDS.length/MAP_SIZE);
const LORDS=['守炉铁判','溯潮河伯','断章学官','万相镜主','霜铃山君','赤沙天枢','古篁灵王','紫电巡狩','铜轮司命','沉珠海侯','天阶镇使','噬名相'];
const LORD_SKILLS=['铁衣 · 每次普通剑击减伤 1','招魂 · 在场两回合后召来一名援敌','踏影 · 每次推进额外移动 0.25 格','回元 · 在场两回合后回复 2 生命一次'];
function mapInfo(id){
 const realm=Math.floor(id*REGIONS.length/MAP_COUNT),start=Math.ceil(realm*MAP_COUNT/REGIONS.length),local=id-start;
 const region=REGIONS[realm],last=Math.ceil((realm+1)*MAP_COUNT/REGIONS.length)-1;
 const mission=MissionsFor(local,id===last);
 const title=region[7].split(' ')[Math.floor(local/SITES.length)%4]+SITES[local%SITES.length];
 const ids=Array.from({length:Math.min(MAP_SIZE,WORDS.length-id*MAP_SIZE)},(_,i)=>id*MAP_SIZE+i);
 const terrain=local%7===5?12:local%7===6?13:region[4];
 return {id,realm,local,title,region,mission,ids,boss:mission===5,terrain,art:region[5]};
}
function MissionsFor(local,last){return last?5:local%MISSIONS.length}
function realmMaps(realm){const start=Math.ceil(realm*MAP_COUNT/12),end=Math.ceil((realm+1)*MAP_COUNT/12);return Array.from({length:end-start},(_,i)=>mapInfo(start+i))}
const TASKS=[
 ['铸锋','完成一次三连答对','combo',1,'attack',1,'剑击伤害'],
 ['固元','累计击散 8 名敌人','kills',8,'hp',3,'阵心上限'],
 ['聚息','赢下 2 场战斗','wins',2,'energy',3,'初始真气'],
 ['刻阵','成功布下 4 次剑阵','wards',4,'ward',1,'每重剑阵伤害'],
 ['凝罡','得到第一颗复习星','reviewStars',1,'shield',1,'每次护印护盾'],
 ['炎心','完成 12 次独立拼写','recalls',12,'slash',2,'专招威力']
];
const BASE={attack:3,hp:10,energy:3,ward:2,shield:2,slash:4};
function heroStats(){const h={...BASE};for(const [name,,, ,stat,delta] of TASKS)if(data.talents.includes(name))h[stat]+=delta;return h}
function taskProgress(r,key,n=1){
 data.counts[key]=(data.counts[key]||0)+n;
 for(const [name,,metric,goal,stat,delta,label] of TASKS){
  if(data.talents.includes(name)||(data.counts[metric]||0)<goal)continue;
  data.talents.push(name);if(r){(r.newTalents??=[]).push(name);r.gifts.push('领悟「'+name+'」 · '+label+' +'+delta);if(stat==='hp'){r.max+=delta;r.hp+=delta}}
 }
}
const SPELLS=[['ward','立剑阵',3],['slash','引炎斩',2],['shield','结护印',2]];


const SITE_GAITS=['奔袭','重甲','漂浮','重甲','飞行','漂浮','爬行','飞行'];
function encounterRoster(m){
 const pool=m.region[6],first=(m.local+m.realm)%pool.length;
 const vignette=m.local===0?pool.at(-2):undefined;
 const native=pool.find(id=>SPECIES[id][1]===SITE_GAITS[m.local%8]);
 return [...new Set([pool[first],pool[(first+1)%pool.length],pool[(first+2)%pool.length],native,vignette].filter(Number.isInteger))];
}

const BATTLE_ROUTES=[
 [['马厩','前院','门庭','货栈','后窗'],[1,4,2,0,3]],
 [['上游','桥台','桥面','桥拱','浅滩'],[2,1,3,4,0]],
 [['偏殿','石阶','供桌','香道','碑廊'],[3,1,4,0,2]],
 [['城垛','箭楼','关门','瓮城','侧门'],[4,2,0,3,1]],
 [['山脊','塔梯','烽台','索桥','坡脚'],[0,3,1,4,2]],
 [['上滩','船舷','跳板','码头','下滩'],[1,2,4,3,0]],
 [['上洞','石梁','岩厅','暗道','窟底'],[3,4,1,0,2]],
 [['外环','东楔','阵心','西楔','内环'],[4,0,2,3,1]]
];
function landRoute(m,turn){const route=BATTLE_ROUTES[m.local%8][1];return route[(turn+Math.floor(m.local/8))%route.length]}
function routeName(m,lane){return BATTLE_ROUTES[m.local%8][0][lane]}

// 成就系统：[id, 名称, 分类, 印章字, 条件描述, 目标值, 功勋值, 可佩戴称号]
const ACHIEVEMENTS=[
 ['first-win','初试锋芒','战阵','锋','赢下第 1 场守阵战斗',1,15,'破阵新锋'],
 ['first-combo','三连诀成','战阵','连','完成 1 次三连答对触发全场追击',1,15,''],
 ['flawless-win','金汤不破','战阵','汤','阵心无损赢下 1 场战斗',1,20,'金汤守阵人'],
 ['perfect-quiz','字字如铁','战阵','铁','单局满 4 题且全对守阵胜利',1,20,''],
 ['ward-master','连营剑阵','战阵','阵','累计布下 4 次剑阵',4,20,''],
 ['slayer-25','斩晦除障','战阵','斩','累计击散 25 名异兽',25,25,'斩晦剑客'],
 ['first-star','界碑初明','星途','启','点亮第 1 颗界碑星',1,15,''],
 ['review-star','温故知新','星途','温','获得第 1 颗复习星（二星或三星）',1,25,'温故行者'],
 ['three-star-map','三星归位','星途','星','将任意 1 座界碑升至三星',1,30,'三星守碑人'],
 ['three-realms','踏遍三界','星途','界','在 3 个不同界域获得星级',3,30,'踏界行者'],
 ['vocab-50','初识五十','词谱','词','词谱累计已见 50 个单词',50,20,''],
 ['vocab-300','三百词锋','词谱','卷','词谱累计已见 300 个单词',300,35,'词锋弟子'],
 ['independent-12','独忆归名','词谱','忆','完成 12 次跨日独立拼写',12,35,''],
 ['first-decision','临阵明辨','拾遗','辨','完成 1 次战中临阵抉择',1,15,''],
 ['keepsake-3','博闻拾遗','拾遗','遗','收集 3 件十二界拾遗、地志遗物或藏印',3,25,'十二界拾遗人'],
 ['all-talents','六艺俱全','拾遗','宗','领悟全部 6 项修行任务',6,50,'万名铸剑师']
];
const MERIT_RANKS=[
 [0,'一阶 · 初执残剑'],
 [35,'二阶 · 守门灯使'],
 [80,'三阶 · 踏界行者'],
 [150,'四阶 · 辨名剑客'],
 [240,'五阶 · 镇关掌印'],
 [340,'六阶 · 万名归主']
];

const OPENING = [
 ['七扇白门','打铁的沈砚回村时，七户人家的门牌只剩白木。卖糖的婆婆还知道该给孙女留一块桂花糖，却想不起开口该叫谁。小姑娘索性在掌心画了条鱼，让婆婆先这么认她。'],
 ['谁借走了名字','沈砚在师父的风箱里找到一张借据。十二界曾在长冬把名字借给天炉换火，约好开春归还。如今春水已涨，收债的铜面人却每天过桥，再带走一户。师父的签押就在借据最底下。'],
 ['归名的办法','界碑记得每个名字的写法，却分不清哪一道声音属于谁。沈砚要先替乡亲认回名字，再让他们听懂、亲手写出。三次相认，天炉便不能再把这户人家收走。她从第一扇白门出发。']
];
const EPILOGUE = [
 ['天炉最后一笔账','沈砚把山门带来的空门牌横在炉口。她原指望账上写着一个可问罪的人，翻到最后，只有十二枚互相推托的印。她请十二界的人把印翻过来，让每一个被记作燃料的人先说自己的名字。'],
 ['炉口','天炉问沈砚要一个留下守火的人。她把师父的借据摊开，指给所有界碑看：到期归还。炉子第一次听见十二方从另一头同时应答。根本用不着谁永远留在里面。'],
 ['归还','河里，芦伯把一张旧船票剪成两半，一半递给从水下走回来的徒弟。雪庭的铜铃隔着山响了三声。机城换班时再也没人报齿轮号，食堂掌勺的喊一声阿柳，就有人伸手接碗。'],
 ['最后一家','师父没有从炉里走出来。沈砚在旧铺门口挂上他的姓名，给他留了一把凳子。卖糖婆婆隔街喊了一声“小满”，当初在手上画鱼的姑娘抬起头。沈砚这才把剑放下，坐下来吃一块早已凉透的糖。']
];
OPENING.push(['第一次还名','小满问：“我现在叫鱼，那明天呢？”沈砚把木牌压进她手里。只认出一次，字过夜还会淡掉。今天由沈砚带着她认，明天由她认给婆婆看，最后合上名册，让她把自己的名字写回来。']);
EPILOGUE.push(['第二年春天','第二年新学徒入门，拿下墙上那张借据问还能不能烧。沈砚把纸折成一只鱼，靠在小满已经写满名字的点名簿上。“留着吧。往后有人说一个名字无关紧要，就从第一页念给他听。”']);
// Chapter title, witness, meeting, two memories, local victory, chapter close, two keepsakes.
const CHAPTERS = [
 ['掌心的鱼','小满','门牌虽白，门槛上还有七道身高刻痕。小满认出最矮的一道属于自己，领沈砚去找给她量身高的人。','那年下雪，师父用剑背在门边比了一下。小满踮脚，他便把刻痕也偷偷往上挪了一分。','铜面人收走门牌时逐个清点，唯独漏了掌心那条歪鱼。沈砚这才想到，炉子认得账，却认不得人。','小满在新立的路标上画鱼，后面的人循着鱼头找到了山门。','七家人终于坐进同一条渡船。船尾少了一副桨，芦花深处却传来两个人的划水声。',['糖纸鱼','婆婆用糖纸折了一条鱼。翻过来，肚皮上歪歪扭扭写着“小满”。'],['缺齿炉钳','少的一齿卡在师父风箱里，两道缺口一合，刚好是一枚借火印。']],
 ['两声船桨','摆渡人芦伯','一条空船把沈砚送回同一块岸石。芦伯说，过河原该有两个人报岸名，如今只剩他记得前半句。','船底传来三短一长的敲击。芦伯年轻时怕黑，徒弟阿苇每回夜渡都这样敲给他听。','旧船账明明写了两份口粮，官册却只留一名船工。阿苇当年把名字押给炉子，换了师父的一条活路。','沈砚答出对岸的名字，空桨第一次在水里留下了波纹。','芦伯从舱底捞起阿苇的饭碗。碗下压着一张青简书城的注销单，墨还没干。',['半枚船票','两截船票沿齿纹对上，背面是阿苇教芦伯唱的号子。'],['芦结','河面看不见岸时，徒弟就用这个双套结把两个人的手腕拴在一起。']],
 ['空白户籍','誊书吏阿青','阿青靠听纸声辨真伪。她把注销单放到沈砚耳边，纸里响着人的喘息：活人被抄进了亡册。','阿青第一天值夜，师父教她把错字圈起来。后来学官送来新规矩，说空白处也得盖一个“亡”。','阿青掀起桌脚，底下全是没敢烧掉的原页。阿苇那页的押印朝左，书城所有官印却朝右。','一册原页回到了书架。城门的守卫终于肯让册上那户人家进城。','守史人把印按进水盆，水里的倒影正好朝左。假印从无相镜渊盖来，须带原页去同它对质。',['反字印泥','在指腹上转半圈，印痕会显出一行被抄手偷偷留下的日期。'],['夹页竹签','小吏用签子记今天救回几页。最后一道刻痕，是她自己的。']],
 ['借来的脸','磨镜匠素问','素问铺开十二面镜。每面都照出师父，却只有一面照得出他握钳时抖动的小指。','沈砚小时候问师父，手怎么抖了。师父把烫坏的手藏在围裙里，说吹风箱吹累了。','镜里的师父伸出一只完好的手，让她拿阿苇的名字来换。沈砚把那只手按回水中。','一面假镜熄了光，被它拴住的倒影追上了岸边的主人。','素问敲碎主镜，冰凉的铜片里传来一声钟。镜阵靠北境冻住的铃声才维持了这么久。',['背面铜花','镜背刻着一朵手歪了的梅花。素问说，正是歪的那瓣让人认出她的手艺。'],['蒙镜绢','黑绢上一圈浅白，是镜匠给失去倒影的人留出的脸。']],
 ['雪下三响','送铃人冬枝','雪崩埋了哨亭。冬枝抱着没有舌头的铃，一直等山另一侧的哥哥回报平安。','兄妹约好，一声是封山，两声是开路。第三声没有公务上的意思，只是告诉对面，我也听见了。','冰里冻的不是钟声，是守山人一遍遍喊出的村名。炉使截走回音，才让山下以为上面早已无人。','冰面裂开一指宽，山下的孩子第一次听到自家村名从高处回来。','冬枝摇了三次铃。哥哥在另一侧敲回三下，还托人送来一截裹着赤色星砂的绳。',['冻松果','松果芯刻着一个三，是哥哥给小妹的第一份哨兵口令。'],['红绒铃舌','铜舌外包了绒。冬枝说，这样夜里报平安就不至于吓醒孩子。']],
 ['错了一颗星','测星童陶九','王庭按星位收贡。陶九指着图上多出来的那颗星问，为什么一颗从没人见过的星也要吃粮？','陶九的母亲烧星盘时，特意把北斗最后一孔钻偏，好让儿子用指尖就能摸到家。','所谓黑星是天炉在盘底钻出的收粮口。每少一粒贡米，盘上便涂黑一个人的名字。','校准的盘面退下一圈红光，一袋本要进炉的粮食送回帐篷。','陶九封住盘底，沙中露出一截有根的竹。粮道的另一头穿进碧篁，根须还在悄悄搬动路碑。',['偏孔星盘','从偏孔望进去，看见的恰好是陶九家帐篷上的炊烟。'],['沙瓮豆','瓮里只剩一粒豆。陶九要把它种在旧王座上，看谁还敢把它叫作贡品。']],
 ['走失的路','药师竹音','竹音能记住百味药，却找不到自己采药的小屋。沈砚摸到竹根上的刻痕，整条山道被连根拔走了。','竹音第一次进山迷了路，父亲一边咳嗽一边吹笛。她跟着走，到家才发现他也一直在兜圈。','竹根把路迁到一座空坟前。守林人怕再也见不到女儿，曾求天炉让所有归路都通向这里。','一段被卷进竹心的路标舒展开来，背药篓的人认出了回家的岔道。','守林人亲手解开最后一根竹绳。山路归位时，笛声却被雷台接走了半截。',['竹哨','竹哨只剩一个孔，仍吹得出叫人回家吃饭的尾音。'],['药篓扣','扣子沾着甘草味，竹音认出那是父亲偷偷放进她苦药里的。']],
 ['雷去何处','修塔人霆娘','雷泽有闪电却没有回声。霆娘请沈砚贴着塔壁听，里面有人把求救声一遍遍压成雷石。','第一次架线时，霆娘让徒弟先学听雷再学避雷。最怕的是那种落地许久仍一声不响的闪光。','一块雷石滚到脚边，里面是北境的三声铃。天线原为诸界报信，后来被偷偷接进了机城。','一支断线搭回原位，两座孤村终于互相听见了雨声。','霆娘剪开征声线，顺着割口递来一张工票。上面的机城工号属于一个才七岁的学徒。',['焦瓷线轴','焦黑的瓷芯里夹着一纸平安信，投递已经晚了十一年。'],['避雷钉','钉头刻着一朵云。那是徒弟第一次登塔时，给自己壮胆留下的。']],
 ['停工的一息','匠童阿柳','阿柳指着一架不肯停的机床。她娘的工牌卡在轮齿里，整条街的人都忘了下工。','母亲教阿柳锉铁，说齿轮之间要留一丝空隙，铁也得有喘气的时候。','计工簿把吃饭、睡觉、给孩子编辫子的时间都记成欠炉时数。沈砚把工牌横过来，恰好顶住棘轮。','一排机床慢下来。换班的人摘下面罩，彼此认出多年没见的邻居。','天轴停了一息。阿柳在那一息里喊回了母亲，轴心滚出一颗收着千封家书的海珠。',['铜辫扣','小铜环一大一小，是母女俩原先约好下工后换着戴的。'],['半齿木轮','阿柳做的第一只木轮不会转，被母亲放在饭桌上当筷架。']],
 ['无人认领的信','投书人绡月','绡月在海底替亡舟投信。岸上只记得赔款数目，已经没人记得该给这些信留哪一扇门。','有个水手不会写字，请绡月在信角画一只烧焦的饼。他说妻子一眼就能认出来。','海侯把寄件人的名字磨成珠光。一颗珠愈圆，岸上便多一封永远投不到家的信。','一封家书浮上水面，岸上有人喊出写信人的乳名。','绡月送完最后一篓信，只剩一封退回：寄往天阶，收信人是当初批准借火的仙官。',['焦饼信角','信角画得实在不像饼。岸上的收信人看了一眼却笑着哭了。'],['贝壳邮戳','贝纹里有一小道缺口，专给没钱付邮资的孩子作记号。']],
 ['拆下第一块砖','执令官云衡','天阶由名字烧成的砖砌成。云衡说拆一块云阙便会坠落，沈砚问他有没有试着用自己的名字托过一块。','云衡年轻时也是挑砖的。他记得砖烫手，却直到升官以后才学会假装听不见里面的哭声。','退信里装着当年真正的借火令。仙官亲笔写的是“一冬”，后人在旁边补了一个“又”字。','一块砖回到人间。旁边的云梁下沉一寸，挑夫们已经把第一根支架搭好了。','云衡卸下冠带，自己扛起剩下的云梁。他把原令交给沈砚，请她进炉，当面问债。',['旧肩垫','肩垫磨出两道凹痕。云衡从没真的忘记自己从哪一级台阶爬上来。'],['刮字小刀','刀尖只长半寸，正好能把借火令上那个多出来的“又”字刮去。']],
 ['炉中无主','铸剑弟子沈砚','炉底堆满不肯熄灭的字。噬名相戴着师父的旧面具，请沈砚挑一个最舍不得的人带走。','师父第一次领她看炉时说，火认得木头，却记不住种树的人。所以炉边总得有人把借据念出声。','面具摘下，里面没有一个能作主的人，只有十二界盖过的官印。每个人都说自己只是照章办事。','一束名字从炉口逆流而出，远处有一户人家点起了灯。','沈砚把借据钉在炉门，请十二界逐个作证。炉门就此敞开，余下的名字，要等各地的人亲自记起才能离开。',['炉灰手印','灰里一大一小两个手印，才是沈砚与师父最早的借火契。'],['无字门牌','这块木头从来没有进过名册。小满说要把它留给明年才会出生的弟弟。']]
];
const SIGNATURES=[
 ['风箱火蟾','爬行',4,.048,'蓄焰','停一拍把炉灰吸进背囊，接着猛蹬向前。'],
 ['背舟水獭','漂浮',4,.044,'溯流','以空船压浪，受伤后顺着浪头加速。'],
 ['吞简墨蛾','飞行',3,.063,'振翅','头两次推进时借纸翅滑行。'],
 ['裂鉴角鹿','奔袭',4,.055,'镜甲','第一次普通剑击被镜片卸去一点力道。'],
 ['悬铃霜熊','重甲',6,.032,'镜甲','铃下藏着冰甲，能卸去第一次剑击的一点伤害。'],
 ['负星金蜣','爬行',5,.044,'蓄焰','先稳住星盘，再推着它冲过沙脊。'],
 ['笛节竹虺','爬行',4,.054,'复生','扎进竹根，受伤后有一次愈合的机会。'],
 ['引电须鲶','漂浮',4,.049,'溯流','伤口引来电流，让它游得更快。'],
 ['齿轮穿山甲','重甲',6,.036,'镜甲','齿轮联动，卸去第一次普通剑击的一点力道。'],
 ['珊宫寄居蟹','重甲',5,.038,'复生','把身子缩进珊瑚，受伤后能修补一次。'],
 ['金诏云鹭','飞行',4,.062,'振翅','头两次推进时踏云滑行。'],
 ['六面灰獒','奔袭',5,.050,'蓄焰','面具轮流吐息，先慢后快地冲阵。']
];
const TRAITS={'蓄焰':'前两次推进分别行进 0.40、1.20 格','溯流':'负伤后持续移速增加 35%','振翅':'头两次推进各行进 0.98 格','镜甲':'首次普通剑击减伤 1','复生':'负伤后首次推进回复 1 生命'};
const LOCAL_FAUNA=[[0,4],[1],[2],[3],[8,9,10,11],[12,13,14,15],[16,17,18,19],[20],[21],[22],[23],[5]];
SIGNATURES.forEach((s,i)=>{const id=SPECIES.push(s)-1;REGIONS[i][6]=[id,...LOCAL_FAUNA[i]]});
const COMPANIONS=[
 ['走火锻锤','重甲',5,.036],['提灯鸬鹚','飞行',3,.057],['卷页百足','爬行',4,.050],['鉴月玄龟','重甲',6,.030],
 ['冰须雪兔','奔袭',3,.072],['日晷赤鹫','飞行',4,.062],['负药山魈','奔袭',4,.054],['云角雷羊','奔袭',5,.052],
 ['锁芯铜蛛','爬行',4,.047],['衔笺鮟鱇','漂浮',4,.046],['金绶翼狮','飞行',5,.049],['残契火凰','飞行',5,.058]
];
COMPANIONS.forEach((s,i)=>REGIONS[i][6].push(SPECIES.push(s)-1));
const eggCondition=['本局答对一次后，调查战场上的遗物','本局成功施放任意术法后，调查第二件遗物'];
function chapterLast(m){return m.id===MAP_COUNT-1||mapInfo(m.id+1).realm!==m.realm}
function chapterBeat(m){const n=realmMaps(m.realm).length;return Math.min(2,Math.floor(m.local*3/n))}
function storyPanels(m,n){
 const c=CHAPTERS[m.realm],mission=MISSIONS[m.mission],phase=chapterBeat(m);
 return [
 ['卷首 · '+c[0],c[1],(m.realm===0&&m.local===0?OPENING[0][1]+' ':'')+m.region[2]+(m.local===0?' '+CHAPTER_FRAMES[m.realm][0]:'')+(m.realm>0&&m.local===0?' 上一界留下的线索是这样的：'+CHAPTERS[m.realm-1][6]:'')],
 ['前因 · 借火旧契','沈砚手记',m.realm===0&&m.local===0?OPENING[1][1]:phase===0?c[2]:phase===1?c[3]:c[4]],
 ...(m.local===0?[meeting(m)]:[]),
 ['现场 · '+m.title,c[1],(m.realm===0&&m.local===0?c[2]+' ':'')+placeInfo(m).entry+' '+m.region[3]],
 ['地标 · '+placeInfo(m).landmark,c[1],SITES_DETAIL[m.local%8][2]+' '+(m.local%8===LETTERS[m.realm][3]?sealHint(m.realm):'')+' '+(LOCAL_TREASURE[m.realm][0]===m.local%8?'这地方有人特意留过东西，入阵后可以勘察。':'沈砚把位置记在图上，等交手时再来细看。')],
 ['入阵 · '+mission[0],mission[2],(m.realm===0&&m.local===0?OPENING[2][1]+' ':'')+mission[4]+'。第一波从'+routeName(m,landRoute(m,0))+'逼近。守住 '+n+' 回合'+(m.boss?'，击败'+LORDS[m.realm]+'。'+LORD_SKILLS[m.realm%4]+'。':'。')]
 ];
}
function memoryIndex(r){return r.turn>=Math.max(1,Math.floor(r.ids.length*2/3))?1:0}
function endingLine(m,win){return win?placeInfo(m).closure+' '+CHAPTERS[m.realm][chapterLast(m)?6:5]:'沈砚收拢散页退回驿站。'+CHAPTERS[m.realm][1]+'替她看住来路：“我还在。下次听见我的声音，就从这里接着找。”'}
const FAREWELLS=[
 '小满把糖分成七块，给每家留一块。她数到最后才发现自己忘了给自己留。沈砚把那块最大的掰开，两人坐在船头慢慢吃。',
 '芦伯用旧布擦干第二只碗，摆在自己对面。他还没等回徒弟，可这一桌两副碗筷，从此再也没人收走。',
 '阿青把第一张注销单钉在官署门口，旁边摆了笔。到傍晚，纸边全是邻里认领的手印；有个孩子太矮，是被父亲托起来按的。',
 '素问用一块不再说话的碎镜挽起头发。“以前我出门总要照一眼。”她笑了，“今天我知道自己是谁。”',
 '冬枝沿着雪沟往下跑。哥哥没带礼物，口袋里只有一把早冻硬的栗子。两人蹲在哨亭门口，把栗子一颗一颗烤开。',
 '陶九把旧星盘翻过去，用从前刻贡数的那一面记雨水。第一行很短：今天落了七滴，还不够。第二天他又去了。',
 '药师回小屋时，父亲正背对门口煎药。竹音没喊，只吹了一声竹哨。老守林人往桌上放了第二只杯子。',
 '雷台不再征收回音的那一夜，有个守夜人偷偷对着传声口唱歌。到了清早，另一端有人把他唱错的那一句接完了。',
 '阿柳给停下的机床披了块布，第一次牵着娘从正门走出去。街上全是下工的人，谁也没急着回家。',
 '绡月把空邮篓翻扣在沙滩上晒。晚潮回来时，有人放进一封新的信，信封上认真写着一个活人的地址。',
 '云衡扛着梁吃了第一顿午饭。挑夫嫌他托梁的姿势太费劲，踢踢他的鞋，教他把两只脚错开一点。',
 '炉口外站满了人。沈砚认出了小满的糖纸、芦伯的船票和阿柳的辫扣。她把名册摊平，让第一个来认名字的人坐下。'
];



const DISTRICTS=[
 [
 ['松烟压低了屋檐，七户人家把空门牌背朝外，怕孩子看见。','小满曾在每块门牌背面画一条鱼，鱼头总是朝着回家的路。'],
 ['丹炉一夜没熄，账上却写着这一带的炉户全都搬走了。','小满掰开过一块冷炉砖，里面夹着报平安的纸条。师父替不会写字的人念过许多回。'],
 ['淘金人从沙里筛出铜钉，钉上还留着白木的碎屑。','婆婆用簸箕筛去金砂，专挑不值钱的弯钉。她说自家门板的老钉子一眼就认得。'],
 ['雾里的白鹤一受惊就往山下飞，只有这一群始终盘桓。','师父曾在鹤脚系上红绳。有人从山顶放鹤，山下的人便知道炉边还有活人。']
 ],[
 ['白芦荡里插着没系船的桩子，桩脚却有两种粗细的缆痕。','芦伯教过阿苇打结。徒弟习惯留长一截绳头，说落水的人有东西可抓。'],
 ['潮水每退一寸，石面便露出一行倒刻的船工名。','阿苇没上过学，芦伯把他的名字反着刻在木头上，让他每天往掌心印一次。'],
 ['停舟处的船身全朝下游，水底那一道桨痕却逆流而来。','夜渡碰上大雾，师徒就交换桨位。徒弟看不清师父，也总能替他把船头掰正。'],
 ['渔家唱到最后一句便住了口，席间缺了应歌的人。','芦伯终于记起那半句歌唱的是船靠拢时，记得给后面的人留一尺岸。']
 ],[
 ['竹简以红绳串成册，有人单独剪断了记工钱的那一卷。','阿青小时候靠捡废简学写字。她认识的第一个字是“在”，因为一家人天天要点卯。'],
 ['青砚积了一层雨水，两枚印章的倒影恰好相反。','学官让她磨掉旧砚的一角，她把石屑攒了一袋，好让后来的人能将断口拼回去。'],
 ['残碑底下堆着没有姓的抄本，册页边缘留下揭过两次的胶。','有个老兵每月来书城看一次名册。他不识字，只认得儿子按印时缺了半个指节。'],
 ['藏墨处连井水都染黑了，真底册却用米汤写成。','阿青用掌心焐着一张似乎空白的纸。先浮出来的，是她母亲的小名。']
 ],[
 ['照影的水走得很慢，岸上人早走过，水中的人还在回头。','素问说，真正的倒影会学人的小毛病。她左脚畏寒，水里的自己也总迟一步。'],
 ['琉璃铺子熄了火，碎片里却各亮着一间假屋。','磨镜匠拿一条系歪的围裙认出了自己的娘。镜贩记得脸，没记得那个总滑开的结。'],
 ['藏月处只映得到半轮月，余下半轮被扣在镜背。','沈砚小时候跟师父看月亮，他总用烫伤的手遮住左眼。镜中那个人却换了手。'],
 ['碎玉堆里竖着一面完好的镜子，诱人走过去。','素问把镜子轻轻转开。一户没了倒影的人家第一次能在水里看见一桌四双筷子。']
 ],[
 ['听雪处的脚印走到一半被风填平，绳桩上还结着两个人的套。','冬枝记得哥哥给她量绳时故意多放一肘，说跌跤的人总得有翻身的余地。'],
 ['银杉腰上系着铜线，树梢一动，声音却被冰层吞进去。','兄妹巡山会用杉果报数。最后一枚不丢，带回去给等门的人看。'],
 ['寒钟下挂着冻住的锤，冰里却封着三圈未散的回声。','第三声落下后，哥哥总会再敲一下木桩。这一声只响在冬枝贴着绳的耳边。'],
 ['飞霜把哨亭的门埋过一半，雪下有一线热气。','有人给冬枝错留了一副大手套。她戴上才知道，哥哥很久以前就打算让她接班。']
 ],[
 ['赤砂把旧城的星孔填平，惟独征粮用的孔一尘不染。','陶九用一粒小米试过那个孔。米没落地，却从远处的铜管里响了一声。'],
 ['伏星盘半埋沙中，刻在底面的星图朝向活人的帐篷。','母亲教陶九闭眼摸北斗。少一颗都能摸出来，更不用说有人添了一颗。'],
 ['月牙形的沙脊护住了最后一户粮仓，仓门上的锁却已经响了。','老粮吏睡着时仍把量斗倒扣。这样天亮以后，至少没人能说他夜里多收一斗。'],
 ['沉金地的铸盘坑里没有黄金，只有一层层刻名的陶片。','陶九挑出带拇指印的那一块。那是母亲校星盘时留下的，也是捏饭团的那只手。']
 ],[
 ['风穿过听竹林，有一节空竹响得特别迟。','竹音小时候跟丢了父亲，就听最后一声。父亲喘气比旁人久，笛音会在那里停一停。'],
 ['苍藤绷得很紧，一头缠着路牌，一头绕进无字坟。','守林人舍不得拆掉废路。女儿走丢的那天，他以为只要把路留着，人就总能回来。'],
 ['碧芽从石缝顶出药渣，有人一直在给看不见的病人煎药。','竹音分得出十种苦味，独独不记得小时候喝过苦药。是父亲总在碗底藏一片甘草。'],
 ['青荫遮住了林口，小屋窗下那片日光始终没挪过。','旧药篓里压着一张回家路线，父亲专把最难走的弯画得又大又笨。']
 ],[
 ['惊蛰第一声闷雷过去，泥里的虫醒了，村里值夜的人却没收到报信。','霆娘学徒时接的第一条线只通两户。她故意不剪短，给隔壁的新屋也留了一截。'],
 ['紫电沿铜丝跳动，瓷瓶里有人断断续续在叫门。','修塔人记得徒弟从来不喊救命，只喊师父快来看看这个结打得对不对。'],
 ['悬云下面吊着旧线轴，轴里困着从别处收来的脚步声。','北方三声铃原来先到过这里。霆娘拆开线套时，手上沾了一点还没化的雪。'],
 ['落雷地焦黑一片，惟有通向机城的线从未烧断。','旧接线图的末尾有个工号。霆娘用指背擦去烟灰，才看见它旁边写着一个“童”字。']
 ],[
 ['铜雀的报时翅膀停在半空，轮班的工人还接不到放工的铃。','阿柳小时候坐在娘肩上听过真的鸟叫。她一直以为铜雀报时，也该有一刻能闭嘴。'],
 ['金轮遮住了整条街的日头，轮轴缝里露出母亲的工牌。','母亲教阿柳隔一张纸装配轮齿。纸能抽出来，才算给铁留了活口。'],
 ['百铆墙上的每一枚钉子都钉住一张加班票，最矮的一排同孩子齐腰。','阿柳数过那些矮钉。每十个就有一个打歪，只因为学徒到了夜班再也抡不动锤。'],
 ['锁星轮盘上缠了三层链，松一扣，全城便能喘一口气。','当年造天轴的师傅特意留了一根木销。要紧的时候，一个孩子也能把它敲断。']
 ],[
 ['沉珠地堆着一篮没有收信人的家书，每颗珍珠都缺同样一笔。','绡月认得渔家的笔迹。这里的人写“归”字往往把最后一捺拖长，像船滑进湾里。'],
 ['鲛绡挂在廊下，潮水把一封信拆成许多片，字还黏在丝上。','绡月当年学投信，不会读收信人的姓。她师父让她看门环上补过几颗钉。'],
 ['浮鲸的影子遮住海底街市，有人借鲸背运走了成箱的落款。','鲸一换气，过去寄出的信便轻轻颤一下。岸上的家属从不肯把这个时辰睡过去。'],
 ['寻潮道尽头有一只空邮篓，篓底的水总往云上流。','最后一个收件人留下天阶印章。他以为把地址抬得够高，凡人的来信便永远到不了。']
 ],[
 ['扶摇道上的砖个个刻名，挑夫经过时尽量不踩正中。','云衡刚上天阶时鞋底很薄，他曾真真切切听见一块砖叫了一声疼。'],
 ['乘风旗指向上行，运砖的空筐却都在往下送。','工人们把一根竹杠悄悄传到底层。口令往上报给官听，绳结往下留给自己人。'],
 ['流霞染红梁柱，金漆下旧令上的添字已经开始剥落。','云衡记得抄令那天笔尖分了叉。后来补的那一笔却圆得很，连擦墨用的沙都不同。'],
 ['朝日照出了一道空梁，卸下名砖后，是活人站在梁下接住它。','第一个去扛的人曾经负责催工。他把冠带折四层垫在肩上，再没报过官衔。']
 ],[
 ['赤霄尽头冒出的烟有十二种颜色，炉口却只许报一个主人的名。','沈砚想起师父每次开炉都先喊学徒的名字。叫得应，才肯把火门打开。'],
 ['归元铜环把旧债一圈圈绕回原处，印章盖得越多，字反倒越模糊。','小满把画过鱼的手伸进残影里。炉子读不懂那幅画，头一次在账上空了一格。'],
 ['万灯照出无数张面具的背面，钉痕都朝着同一张空椅子。','沈砚把椅子挪开。后面没有藏着另一个判官，只有一遍遍替别人说“照办”的回音。'],
 ['长明处的火只剩掌心大，曾经借走的名字还在里面相互取暖。','炉边空凳的四条腿长短不一。是师父自己锯的，坐下去会轻轻晃一下。']
 ]
];
const SITES_DETAIL=[
 ['驿檐下的换马铃','客房后窗','驿卒揭开墙上的旧路单，空钉上挂着一件来不及领走的行李。','又一户人拿回了寄存在驿里的东西。'],
 ['桥腹的拱石','桥头石墩','沈砚俯身看进桥腹。有人曾躲在这里，趁换岗把消息刻在水线以下。','人群试着踏上拱桥，走在最后的人也平安越过了水线。'],
 ['供桌下的石槽','祭坛供桌','供桌上摆的是给炉使看的供品。孩子把真正想留下的东西，都塞进了桌脚。','守祭人把石槽中的东西摆回桌面，第一次有人敢在这里大声报自己的姓。'],
 ['关门背后的门闩','古关门闩','关兵每查过一户就敲一下门闩。木纹最深的地方，全是没能出关的人等出来的。','门闩从里面抽开，候在关外的亲人互相认出了脸。'],
 ['望台的烽绳','望台旗绳','烽火熄了，绳上的结还留着。值守的人打过约定，三结是求救，两结是平安。','望台升起了报平安的信号，远处接连亮起回应。'],
 ['码头边的系缆桩','渡口缆桩','一圈干绳下还有一圈湿绳。昨夜有人临时靠过岸，甚至来不及把绳头收走。','最后一块跳板收起，留在岸边的人终于等到了回船。'],
 ['洞壁上的旧凿痕','地窟石壁','火光贴低，原来看不见的凿痕便连成了一条窄路。有人曾数着步子从这里逃出去。','洞口透进日光，困在底下的人沿着复原的路记走了出来。'],
 ['阵环缺口的石楔','阵眼石楔','所有阵纹都催人向内走。沈砚拔掉石楔，才看到底下有一道细细的返程纹。','逆向的阵环转动起来，困在环中的回声找到了出口。']
];
const FIELD_JOBS=[
 ['送灯','把最后一盏灯送到','灯芯在风里偏了一下，前方终于有人接灯。'],
 ['探脉','带着半张舆图去核对','半张残图与现场的刻线接上了。'],
 ['护卷','把湿透的名册转移到','沈砚揭开油布，最后一页的落款仍清清楚楚。'],
 ['破围','接应被困的同伴，一起绕过','两束烽烟隔空相认，被堵在中间的人走出了包围。'],
 ['寻踪','循足印找到藏着石匣的','石匣打开时，里面还留着递信人的指温。'],
 ['镇魁','从镇关领主手中夺回','领主的旗落下来，被盖在底下的旧路重新露出。']
];
const LOCAL_TREASURE=[
 [0,'叠鱼的旧路单','小满一连折了七条纸鱼，把多出的一条留给还没学会写字的孩子。'],
 [5,'双人桨环','两个环的磨痕一深一浅。芦伯头一次发现，阿苇一直在替他划水最急的那一侧。'],
 [2,'漏盖的户签','祭册里有个空格，阿青用自己的钱替这户人家赎下了一天。'],
 [7,'缺角的镜托','磨坏的木托缺了一角。素问没舍得补，那是女儿第一次动锉留下的。'],
 [4,'第三声的绳结','按住绳结，能感觉到山那边也有人轻轻拉了一下。'],
 [6,'刻星的米斗','斗底不是星名，是十二户人家的口粮数。陶九算完，把米一户户送还。'],
 [0,'试药的小木勺','勺柄被握得发亮。父亲总把每碗药先尝过，才端到竹音面前。'],
 [4,'烧断的听筒','听筒只剩一半，贴近耳边还能听见徒弟学着师父说“收到”。'],
 [3,'刻花的木销','母亲在销上刻了朵歪花，好让最小的学徒也知道停机时该找哪一根。'],
 [5,'潮汐收条','渔人不识字，在收条上印了半边贝壳，另一半寄给了多年没见的妻子。'],
 [1,'抬梁人的肩布','布角记着第一班挑夫的名字，最末才是后来补上的云衡。'],
 [7,'空椅上的铜垫','铜垫刚好塞进短了一点的椅脚。沈砚让下一位来认名字的老人坐稳。']
];
function placeInfo(m){
 const district=DISTRICTS[m.realm][Math.floor(m.local/8)],site=SITES_DETAIL[m.local%8],job=FIELD_JOBS[m.mission];
 const witness=CHAPTERS[m.realm][1],landmark=site[1];
 return {landmark,entry:district[0]+' '+witness+'请沈砚'+job[1]+landmark+'。',memory:site[2]+' '+district[1],closure:job[2]+' '+site[3],district:district[0],target:job[1]+landmark,inspect:site[0]};
}
function placeArt(m){return 'var(--place'+m.id+')'}
function placeStyle(m){return 'style="--art:'+placeArt(m)+'"'}
const FIELD_CREATURES=[
 ['炭窑獾','奔袭',4,.052,'蓄焰','背炉吸炭后蹬地冲阵。'],['芦棚招潮蟹','爬行',5,.041,'镜甲','用芦棚下的厚螯接住头一剑。'],
 ['笔尾简蠹','爬行',4,.050,'复生','从散落的墨汁里补全断节。'],['双面鉴猞','奔袭',4,.056,'溯流','负伤时由另一张镜面引路奔袭。'],
 ['缆铃麝牛','重甲',6,.033,'蓄焰','先压低铃角，再顶开积雪。'],['浑仪砂守宫','爬行',4,.048,'镜甲','绕身的星环能弹开第一击。'],
 ['竹根药鹿','奔袭',4,.052,'复生','受伤后啃食角上的药藤。'],['电翅蜻蛉','飞行',3,.062,'振翅','借两次落雷迅速掠过阵前。'],
 ['发条铜鸡','奔袭',4,.052,'蓄焰','拧满发条再猛冲。'],['信匣水母','漂浮',4,.044,'溯流','伞盖受伤会喷出一股急流。'],
 ['负砖云羚','奔袭',5,.047,'镜甲','身侧的天阶砖承受第一次剑击。'],['烬契赤鲤','飞行',4,.058,'振翅','扇动纸契双鳍越过炉口。']
];
FIELD_CREATURES.forEach((s,r)=>REGIONS[r][6].push(SPECIES.push(s)-1));
function fieldRelicHint(realm){return '调查'+REGIONS[realm][0]+'任一'+SITES[LOCAL_TREASURE[realm][0]]+'里的'+SITES_DETAIL[LOCAL_TREASURE[realm][0]][1]+'。'}
function fieldRelicFound(realm){return (data.landRelics||[]).includes(realm)}


const INCIDENTS = [
 {title:'风口的最后一盏灯',situation:'灯队走到{spot}，前面的灯芯快灭了，后面还有人没跟上。',
  choices:[
   ['围住灯火','shield','沈砚解下外衣挡风，把灯递到下一双手里。提灯人空出的竹罩扣在阵心，替众人挡住飞石。','灯罩烧掉了半边，火种还在。回来找路的人沿着灯光走了过去。'],
   ['折回接人','qi','沈砚让前队站稳，转身去拉落在后面的人。大家把手里的余火凑给她，供下一道术法。','最后那个人回来时手上全是泥，怀里却紧紧搂着替前队带来的灯油。']
  ]},
 {title:'两半舆图',situation:'在{spot}，新刻的标记与旧图相反。测路的绳还在绷紧，有人从另一头拉了两下。',
  choices:[
   ['沿绳去找人','qi','沈砚沿绳回拉两下。失散的探路人循绳归队，交出贴身留着的灵石。','探路人摊开另外半张地图，两半纸边恰好拼出一条绕开塌方的小路。'],
   ['先钉稳路桩','ward','沈砚钉下路桩，把测绳绷成一道剑阵。后来的人只要摸到绳，就知道阵眼在哪。','收绳的时候，最后一节打着一个谢结。对面的人已经平安下了山。']
  ]},
 {title:'雨中的名册',situation:'守卷人在{spot}跌了一跤。雨水洇开墨迹，最后一页纸粘在了封皮上。',
  choices:[
   ['以衣护住原卷','shield','沈砚托起湿卷，让同行人撑起油布。留出的另一半油布遮住阵心，挡下迎面碎屑。','纸页晒干以后，连那个没写好的末笔都留住了。孩子一眼认出是父亲的字。'],
   ['请众人接力报名字','qi','沈砚念出第一行，众人逐个接声。应答声给残剑续上一股真气。','有个名字被叫了三次才得到回答。那人不是没听见，是从来没听人这样认真叫过他。']
  ]},
 {title:'两处求援火',situation:'一支小队被堵在{spot}。前方有人摇旗，后方还压着一辆坏了轴的车。',
  choices:[
   ['守住退路','ward','沈砚在退路上刻下剑纹。能走的人先走，留下的人有时间把车轴重新装好。','撤回来的车上，坐着两名原本坚持要让别人先走的伤员。'],
   ['点亮接应信号','qi','沈砚把求援旗举过烟层。远处的守阵人终于看清方向，送来一束应援真气。','两处烽火按同一个节奏亮起来。走散的队伍在半路认出了彼此。']
  ]},
 {title:'石匣上的两道印',situation:'{spot}旁埋着半只石匣。匣盖刻了官印，泥里还留着一个很小的手印。',
  choices:[
   ['照着手印找见证人','qi','沈砚把手掌按在泥边比了比。一直躲着的递信人走出来，交给她最后一块引气石。','递信人用自己的手对上泥印，说出了当时亲眼看见的事。'],
   ['连封泥带回','shield','沈砚用护符裹住整块封泥，抬匣的人把两枚备用护符留给阵心。','封泥送到时完整无缺。原来官印下方，还有一道被人故意盖住的指纹。']
  ]},
 {title:'领主旗下的退路',situation:'领主的旗压住{spot}。旗后面有动静，有人趁鼓声间隙朝外推了一块石头。',
  choices:[
   ['替被困者挡住第一击','shield','沈砚横剑接住旗杆，把空隙留给受困的人。获救者替她在阵前撑开护印。','被救的人折回来捡起那块石头。后来，他们用它压住写有证词的第一张纸。'],
   ['封住领主的来路','ward','沈砚将阵钉打在来路上。敌旗被剑气卷起，旗后的求救者终于看见了光。','倒下的旗杆架成了一座小桥，受困的人踩着它走出了领主的营地。']
  ]}
];
// One line in the witness's own voice for each of the six mission types.
const WITNESS_LINES = [
 ['风大得很，我两只手只能护住一样。你说，我抱灯，还是去牵婆婆？','师父教我把鱼头画在回去的那头。这张图上的鱼，怎么跟脚印相反？','我记得那个歪掉的字。下雨以前，婆婆还用手指描过呢。','车里的人把糖塞给我，叫我先跑。我想把糖亲手还给他。','那不是我的手印。可我认得，是隔壁家比我还矮的小姑娘。','我个子小，看得见旗底下。有一只手在往外推石头。'],
 ['前船要看灯，后船得抓绳。你指一头，另一头我看住。','两下是阿苇教的暗号。跟水打交道的人，手上不会记错。','账上是一个船工，碗却明明有两只。别让水把这个字带走。','听桨声，前后两条船都搁浅了。我还有一根绳。','那孩子总爱在封泥边上按一下，说这样送错了也认得。','水里也有人。旗倒的时候，得给他们留口换气的地方。'],
 ['油灯若灭了，还能再点。趁亮，先数清来领卷的人。','旧图是我师父描的，绳结却是昨天才打的。两头都值得去看。','我最怕的就是湿纸粘在一起。揭错一页，一家人就没了。','两烽之间夹着的，是没来得及誊抄的原册。守卷的人还在里头。','官印太正，手印倒有一块缺。我认得那根断过的指头。','有人在背面抄证词，旗子再往下落一寸，那些字就蹭花了。'],
 ['镜面能把一盏灯照成两盏，可后面那个人，还是得有人去扶。','图上那道弯我在镜背见过。先看实物，再信倒影。','这页墨还没干，倒在镜子里就恰好能读。先别擦。','迎面那团火是镜光，另一团才在冒烟。用你的眼睛选。','原印朝左，指腹回纹却朝右。有人借了一面镜来盖章。','旗后那个人的影子抖个不停。镜子装得再像，也装不出冷。'],
 ['风从袖口往里钻。把铃拴在最后那人身上，我就知道队伍有没有断。','绳结打得这么紧，是哥哥的手法。他拉第三下之前一定会停。','先把纸夹在干衣裳里。雪一化，巡山人的姓就要散了。','两边都在敲第三声。他们还记得彼此，不能让铃声断在这里。','雪盖不住掌纹最深的地方。我能认出是谁一直在挖。','听，鼓声之间有一记木头响。那是雪庭求救的老规矩。'],
 ['把灯抬高一点，倒在沙窝里的那个人才能知道往哪儿爬。','舆图上多了一个星孔。让我摸摸底下，钻新孔会留下毛刺。','上面写的是星数，底下记的是每户还有几斗粮。两行都得留。','那辆车里是给孩子们留的粮。坏轴我会修，你替我争点工夫。','匣上那个小指印和我差不多大，盖它的人怕是还够不到供桌。','他们用旗遮住了盘底。拆开以前，先听听下面还有没有人。'],
 ['最后的人走不快，药篓太重了。我可以替他背一段。','这绳子闻起来有甘草味。昨天有人从药圃经过。','我娘不识字，她那一页上画了一片竹叶。找得到就请留着。','林子里的火光会兜圈。吹一声哨，让他们知道我们在这里。','指缝里的泥是药田的黑土。这个人曾在我家窗下停过。','有人在旗底吹我教过的曲子。听到最后那个停顿了吗？'],
 ['看灯的人多，守末尾的人少。落在后面的那个人喊了一声。','这不是拉测绳，是修塔人在试线。绳子那头还有人醒着。','把湿纸贴在干燥的瓷瓶上晾，得有人替我守着这阵风。','信号跳了两回，只有一次有回声。那边还在等我们答复。','这层泥里有瓷粉，是修线的人留给自己人的记号。','雷声一停就能听见。那块石头后面，有人在敲报平安的三下。'],
 ['娘说，灯油要省着，可送人回家的那一盏不能省。','把绳子放松一指，别崩断了。铁都得留活口，何况是人的手。','如果字花了，我还能认工牌上的缺齿。那一页是娘的。','车上这根轴我接得回去。得有人告诉前面，别把我们算成旷工。','手印才到这么高。我知道踮脚按印的时候有多疼。','旗杆下压着一枚木销。只要有人挡一下，我够得着。'],
 ['退潮时最后那个人最容易滑倒。给他留一盏看脚下的灯。','绳上是贝壳粉，拉绳的人跟我送过同一班潮信。','这封信只画了半块焦饼。把那一角留住，收信的人就认得。','两盏烽火之间，有人把邮篓举出了水。信和人都还在。','官印可以借。收信人的贝壳缺了哪一角，只有寄信人才知道。','听见信封摩擦的声音了吗？旗底的人怀里还护着一束信。'],
 ['从前我只管灯按时到。今夜你来告诉我，最后一人走到哪儿了。','我也背过测绳。图上画得再直，人的肩头还是会擦出弯来。','名册翻得太快，我曾经没看见那些名字。今天读慢一点。','我能替他们扛一会梁。你决定，是固住后路，还是先发信号。','官印是我的。我愿意等那个按手印的人来，当着他的面开匣。','旗后面是从下界来的挑夫。我认得那双草鞋。'],
 ['师父从前一手拢火，一手拉我。轮到我时，才知道有多难。','炉上刻的是收债的路。绳结指的，才可能是回家的路。','写下名字的人不在了，认得这名字的人还在。把灯再拨亮一点。','十二界都能听见这里的求援声。让我先听清离得最近的那一个。','这枚印我学徒时见过。可旁边那个手印，我到今天才肯细看。','面具在等我看它。可旗后面还有人，我想先听他们说。']
];
const INCIDENT_BONUS = {shield:'护盾 +2',qi:'真气 +2',ward:'来敌首路剑阵 +1 重；已满则护盾 +2'};
function encounterText(m){
 const incident=INCIDENTS[m.mission];
 return {title:incident.title, situation:incident.situation.replace('{spot}',placeInfo(m).landmark), line:WITNESS_LINES[m.realm][m.mission], choices:incident.choices};
}
function speakerPortrait(realm){return '<span class="witness-portrait" aria-hidden="true" style="--face:var(--witness'+realm+')"></span>'}

const WAYFARERS=[
 ['陶壶火螈','爬行','伏行'],['桨尾溪鲤','漂浮','借道'],['简翼墨鸮','飞行','振翅'],['鉴盘蛛','爬行','镜甲'],
 ['霜铃白鼬','奔袭','伏行'],['星纹砂兔','奔袭','借道'],['参须药灵','爬行','复生'],['瓷环电鳗','漂浮','溯流'],
 ['钳角铜甲虫','重甲','镜甲'],['信筒海马','漂浮','伏行'],['金诏尾燕','飞行','振翅'],['烟囱玄龟','重甲','蓄焰'],
 ['炭角山羊','奔袭','蓄焰'],['芦棚水蛇','爬行','伏行'],['朱印石狮','重甲','镜甲'],['棱镜蝠','飞行','借道'],
 ['银围霜角兔','奔袭','借道'],['日盘蝎','爬行','伏行'],['菌尾青狐','奔袭','复生'],['雷鼓蟾','爬行','蓄焰'],
 ['磨轮铜百足','爬行','借道'],['封蜡狮子鱼','漂浮','溯流'],['云笺纸龙','飞行','振翅'],['负契灰蛾','飞行','伏行']
];
TRAITS['伏行']='首轮伏低只走 0.32 格，第二轮跃进 1.08 格';
TRAITS['借道']='本路没有剑阵时每次推进 0.96 格，有阵时仅推进 0.48 格';
WAYFARERS.forEach(([name,gait,trait],i)=>{
 const hp=gait==='重甲'?6:gait==='飞行'?3:4,speed=gait==='重甲'?.033:gait==='飞行'?.061:.048;
 REGIONS[i%12][6].push(SPECIES.push([name,gait,hp,speed,trait,name+'出没于'+REGIONS[i%12][0]+'。'])-1);
});
// Keepsake, witness's memory, final letter, site, spell.
const LETTERS=[
 ['补过的糖袋','小满头一回跟婆婆出山，糖撒了一地。婆婆蹲下来说，少两颗也能去赶集。如今小满把掉队的人一个个数回来，也学会等最后一个。','这条纸鱼送给你。认不出的字，明天我们再认一次。',1,'ward'],
 ['灯下的空碗','芦伯每晚在船头多放一只碗。他忘了要等谁，手却一直记得摆第二双筷子。沈砚第一次明白，一个人可以在账外被记住。','逆水时划慢一点也好。这一岸，始终给你留着灯。',5,'shield'],
 ['改错的朱笔','阿青从废纸里救出过一个写错的姓。那家人偏要留下原稿，说这是孩子第一次写全家人的名字。','那一页有涂改，我照样收下了。你写过的每一笔都算数。',0,'ward'],
 ['磨花的小铜片','素问第一次磨镜，边上有块擦不亮。师母拿去挂在窗边，那块小斑正好挡住午后最刺眼的光。','今天看不清的，换个角度再看。你已经走到这里了。',2,'slash'],
 ['缝歪的铃带','冬枝学打结时总把末端留得太长。哥哥戴了多年才说，风雪里正靠这截绳头，冻僵的手也能拉响。','我替你摇第三声铃。山的这一边，有人听见你了。',4,'ward'],
 ['掌心的小种子','陶九从征粮斗里拣出一颗发了芽的种子。他第一次看见一粒粮不必交进星盘，也可以有别的去处。','今天只种下一粒也很好。等它发芽，再来看。',6,'shield'],
 ['火塘边的竹杯','竹音离开小屋前把药匙倒扣，以为父亲会生气。回来那天，倒扣的匙替她挡住了整整一季落灰。','累了就坐下喝口水。路还在，我们认得回去的方向。',0,'shield'],
 ['剪短的废线','霆娘当学徒时接错过一根线，两个偏远村子意外听见彼此。拆线那天，两村的人求她留下一条支路。','那一声很轻的回答，我听见了。再试一次，我还在听。',4,'slash'],
 ['铜片小风车','阿柳最早的齿轮歪了一齿。母亲给它补了片薄铜，挂在窗上，它便成了唯一不必替谁计工的小风车。','瞧，那枚歪齿也转起来了。你可以按自己的步子走。',3,'ward'],
 ['邮篓里的回函','绡月收到过一封空信，只压着一个湿手印。岸上的水手把手覆上去，半晌才说，这是女儿在学写信。','这封回信不用写得漂亮。能读见你的名字，我就很高兴。',5,'shield'],
 ['磨平的肩垫','云衡升官后一直没扔掉旧肩垫。初次扛梁时，教他的挑夫把厚的一头让给了他，此后再也没提这件事。','歇一肩吧。你走过的那些台阶，我们会一起托住。',1,'ward'],
 ['新铺的门匙','沈砚用残剑上最后一点铜打了一把钥匙。小满问它开什么门，她说，新学徒来了，总得能自己进屋。','把剑放下，回头看看。一路亮起来的灯里，也有你的一盏。',7,'shield']
];
function sealHint(i){return '在'+REGIONS[i][0]+'的'+SITES[LETTERS[i][3]]+'，于首波来敌路成功施放「'+(LETTERS[i][4]==='slash'?guises[i][1]:SPELLS.find(s=>s[0]===LETTERS[i][4])[1])+'」。'}
function endingFilm(){return '<figure class="end-film"><video controls playsinline preload="metadata" aria-label="十二界来信 · 十二段鼓励寄语" src="assets/video/4b5b9381add8c748d9f8.mp4"></video><figcaption>十二界来信　·　十二封寄语　·　配乐《Taohua》／PeriTune（节选）</figcaption></figure>'}

const CHAPTER_FRAMES=[
 ['山门平常先起炊烟，再响铁锤。今天头一声响来自讨债人的指节。每敲一扇门，就有一个本来熟悉的字变得陌生。','村里人把白门牌翻了个面，画着鱼的那面朝街挂起。过客问起，他们便从一个孩子的名字开始讲。'],
 ['渡口的伙计每天清晨摆两只碗，到了晚上却只收一只。城里的人以为是河伯索饭，芦伯看着多出的筷子不肯点头。','留在岸边的空位终于有了名字。即便船还没回来，芦伯也能向打听的人准确说出，自己是在等谁。'],
 ['城里新造了座门，活人进得去，名字却留在门外。阿青拿着一册写满“已故”的名单，挨家敲门，都有人答。','从那天起，书城更改一户的记录，要先让那一户的人读一遍。阿青把笔放在桌子的外侧。'],
 ['磨镜铺里摆着十二个沈砚。十一个都认得她的剑，只有最小的一块残片里，师父用的是那只烫伤过的手。','镜民把好看的假相撤下，将磨损的旧镜装回窗台。有人照见自己老了，还是举起手同自己打了个招呼。'],
 ['山下把雪庭记成无人区，送米的路也从图上抹了。可冬枝每天清晨还得把米分作两份，因为对面从来都有人。','新哨牌上添了第四行字。遇到无人应答，先派两个人上山去看，谁也不能在纸上替另一头回话。'],
 ['陶九把账册举到夕阳里，数字的背后，全是压红了的指节印。一颗凭空多出来的星，吃掉的是人明年的口粮。','观星台屋檐下多放了一筐种子。孩子们来问星座的名字，老人就先领他们认认泥土里的芽。'],
 ['这片竹林谁都能走进去，回来时却会抵达别人家的门前。竹音带着药篓走了六回，每回都听见同一声咳嗽。','旧路通了，竹音却没拔掉绕远的路牌。那一小段弯路，正好够父女慢慢讲完分别的那些年。'],
 ['塔下的瓷瓶天天发烫，雷落下去，无人听见回答。霆娘停下锤子，第一次贴着塔壁数那些没送出去的声音。','塔顶装回一盏回信灯。有话从远处回来，它就亮一会儿，看守的人可以放心去煮一壶热茶。'],
 ['阿柳的娘已经三年没出机房。点卯簿却说她每天都准时下工，因为在机国，替人报到的齿轮从来不会累。','阿柳把新规矩刻在木牌上。下工铃响，要由活人拉开机房的门，再逐个问一声：今天可以回去了吗？'],
 ['海府为每颗珠子造了精巧的盒子，唯独千封家书堆在一只漏水的篓里。绡月知道，那些皱巴巴的纸才有人在等。','往后遇上无人投递的信，绡月先在码头挂三天灯。有些收信人住得很远，得给他们走来的时间。'],
 ['云衡带沈砚上天时让她避开松砖。她蹲下去一看，每块松动的砖底下都有手指抠过的痕迹——是砖里的人想出去。','第一批改用普通青石的新台阶略矮了些。挑夫们笑说这样更好，幼童上山也用不着大人抱。'],
 ['十二界的回信随沈砚进了炉门。过去她总想一个人问出答案，走到这里却发现，每一封信里都已经有人替自己说了第一句话。','炉门敞开的那个夜晚，沈砚终于睡了一个整觉。天亮时窗外传来有人学写名字的声音，一个字一个字，慢慢来。']
];

const LESSON=[
 ['空出来的第七扇门','小满','婆婆还能认出我的脸。可是隔着这扇门，她要喊我吃饭的时候，嘴巴张了好一会儿。要是明天她连我的脸也忘了呢？',0],
 ['炉账上的一行小字','沈砚','师父的工钱簿最后夹着一张借据。那年长冬，十二界以名字借来炉火，约定第一场春雨后归还。雨早就落过了，收名字的人却还在敲门。七扇空门，是他们走过的第一条街。',11],
 ['门闩响了两声','小满','门庭那边的陶壶在自己走路！里面有条火螈，每爬一步就舔掉门牌上的一笔。你看住它，我把婆婆带回来。',0],
 ['认出护门的词','沈砚','师父刻在门上的词是 guard，意思是“守护”。认对词义，剑就会击中你选定的那一路，还会回给你两点真气。先替小满把路守住。',11],
 ['把剑留在门前','沈砚','火螈缩回壶里，烟下还有一只在爬。我只有一双手。把三点真气放在门庭立起剑阵，它便会在推进时替我守住这里。',11],
 ['糖纸里的旧约','小满','以前婆婆领我赶集，怕我走散，就用糖纸折一条鱼，说“拿着它的人要记得回来”。我以为她不会忘。今天轮到我拿着鱼，带她回家。',0],
 ['把门上的另一半补齐','沈砚','门闩背面另有一个词。return，回来、归还。原来师父给炉使留的并非收据，而是一句讨还的话。听到“归还”，你能把那个词认出来吗？',11],
 ['合上账簿','小满','我来拿着灯，你把账簿合上。刚才你教我，守护一个人该怎么写？我想把它也写在门牌背面。',0],
 ['这一扇门亮了','沈砚','婆婆先看见那条纸鱼，然后叫出了“小满”。隔壁六盏灯还黑着。沈砚拾起残剑，带上借据，答应在下一次涨潮前查清账是谁改的。小满把剩下的一半糖塞给她：“路上饿了吃。”',11]
];
function lessonInfoPage(step){const [title,who,story]=LESSON[step];return '<h3>'+title+' · '+who+'</h3><p>'+story+'</p>'}
function lessonStart(){
 closeModal();if(!data.lesson||data.lesson.page===8)data.lesson={page:0,energy:1,lane:null,foeHp:4,ward:false,feedback:''};
 save();showLesson();up();
}
function lessonNext(msg=''){data.lesson.page++;data.lesson.feedback=msg;if(data.lesson.page===8)data.lessonDone=true;save();showLesson();up()}
function lessonAction(a,b){
 const r=data.lesson;if(view!=='lesson'||!r||Number(b.dataset.step)!==r.page)return;
 const wrong=t=>{r.feedback=t;cue('hint');save();showLesson()};
 if(a==='lesson-next'&&[0,1,5].includes(r.page)){cue('page');lessonNext()}
 if(a==='lesson-lane'&&r.page===2){if(+b.dataset.value!==2)return wrong('看门牌上的火星。火螈就在第三路「门庭」。');r.lane=2;lessonNext('已锁定第三路 · 门庭')}
 if(a==='lesson-word'&&[3,6].includes(r.page)){if(+b.dataset.value!==1)return wrong(r.page===3?'guard 是守护。看看门边那个人正在做什么，再选一次。':'把东西还回去，用 return。再认一次这张词牌。');r.energy+=2;if(r.page===3)r.foeHp=Math.max(0,(r.foeHp??4)-3);cue('hit');lessonNext(r.page===3?'剑击命中火螈 · 真气 +2':'已认回 return · 真气 +2')}
 if(a==='lesson-ward'&&r.page===4){r.energy-=3;r.ward=true;r.foeHp=Math.max(0,(r.foeHp??1)-2);cue('ward');lessonNext('剑阵追击 2 伤 · 火螈退散，门庭已守住')}
 if(a==='lesson-help'&&r.page===7)wrong('guard · 守护。看一遍，移开视线，再拼一次。');
}
function lessonRecall(value){
 if(view!=='lesson'||data.lesson?.page!==7)return;
 if(value.trim().toLowerCase()!=='guard'){data.lesson.feedback='再听一遍：guard，守护。开头是 gu。';cue('hint');save();showLesson();return}
 cue('win');lessonNext('guard · 回想完成');
}
function showLesson(){
 const r=data.lesson,p=r.page,[name,who,story,portrait]=LESSON[p];
 const act=(a,t,v='',cl='quiet')=>action(a,t,cl,'data-step="'+p+'" data-value="'+v+'"');
 let controls='';
 if([0,1,5].includes(p))controls=act('lesson-next',['推开门','循声去门庭','','','','展开旧约'][p],'','gold');
 if(p===2)controls='<strong>看清火螈的位置，点选下方对应路线。</strong>';
 if(p===3||p===6)controls='<strong>'+(p===3?'guard 的意思是什么？':'哪个词表示“归还”？')+'</strong><div class="lesson-choices">'+(p===3?['遗忘','守护','借入']:['borrow','return','hide']).map((w,i)=>act('lesson-word',w,i)).join('')+'</div>';
 if(p===4)controls='<div class="lesson-choices">'+act('lesson-ward','第三路 · 立剑阵（3 真气）','','gold')+'</div>';
 if(p===7)controls='<form id="lesson-recall" class="options"><input class="spellinput" name="answer" required autocomplete="off" spellcheck="false" placeholder="写出“守护”的英文" aria-label="教学拼写"><button class="ink">写回门牌</button></form>'+act('lesson-help','再看一次词牌');
 if(p===8)controls='<p>如今这两个词已能在故事里认回。正式关卡首胜获一星，完整反向辨认获二星，跨日且间隔六小时后的独立拼写获三星。</p>'+(data.run&&data.run.state!=='end'?action('resume','继续原战局','gold'):action('prep','去松烟驿站 · 第一关','gold','data-map="0"'));
 const field=p>=2&&p<=5?'<div class="tutor-field" aria-label="教学阵线">'+BATTLE_ROUTES[0][0].map((route,i)=>{
 const here=i===2;
 const beast=here&&(r.foeHp??4)>0?'<span id="lesson-beast" class="tutor-beast gait-爬行'+(p===4?' beast-resting':'')+'" style="left:'+(r.approach??100)+'%">'+fig(60)+' 火螈 · '+(r.foeHp??4)+' / 4</span>':'';
 const body='<b>'+route+'</b><span class="lesson-track"><span class="lesson-path">'+beast+'</span>'+(here&&r.ward?fig(7)+' 剑阵一重':'')+'</span>';
 return '<button type="button" data-act="lesson-lane" data-step="'+p+'" data-value="'+i+'" class="'+(here&&r.lane===2?'targeted':'')+'" '+(p===2?'':'disabled')+'>'+body+'</button>';
 }).join('')+'</div>':'';
 const panel=p===8?3:p===1?1:p>=2&&p<=4?2:0;
 const descriptions=['小满和婆婆站在雨后的白门前','沈砚在炉边打开藏有旧借据的木箱','沈砚在门前挥剑，剑阵围住了陶壶里的火螈','婆婆拥住小满，沈砚沿着亮灯的街道远行'];
 const illustration='<img src="'+LESSON_ART[panel]+'" width="834" height="468" alt="'+descriptions[panel]+'">';
 render('lesson','<section class="lesson-shot">'+illustration+'<div class="lesson-caption"><span class="kicker">教学关　／　七扇白门　'+(p+1)+' / '+LESSON.length+'</span><h1>'+name+'</h1></div></section><section class="narrative"><div><div class="speaker-row">'+speakerPortrait(portrait)+'<b>'+who+'</b></div><blockquote>'+story+'</blockquote>'+field+'</div><div class="options" data-realm="0"><div class="lesson-status">真气 '+r.energy+'　·　'+(r.ward?'门庭剑阵一重':r.lane===2?'已锁定门庭':'守门前夜')+'</div>'+(r.feedback?'<p role="status">'+r.feedback+'</p>':'')+controls+action('home','回主卷','linkbtn')+'</div></section>');
}

const FX_NAMES={hit:'破',miss:'突进',combo:'三连诀',ward:'剑阵 · 起',shield:'护印',slash:'引炎斩',pulse:'阵击',breach:'破阵'};
function fx(name,lane){if(!motionOn())return;if(view==='fight'){if(name==='breach')warFX.breach(lane,data.run.notice?.includes('抵消'));return}
 const layer=document.getElementById('fxlayer');if(!layer)return;
 const el=document.createElement('div');el.className='fx fx-'+name;el.style.setProperty('--l',String(lane));
 el.innerHTML='<i></i><i></i><i></i><strong>'+FX_NAMES[name]+'</strong>';layer.append(el);setTimeout(()=>el.remove(),1050);
}

const DAY = 86400000;
const TEN_MINUTES = 600000;
const RECALL_INTERVALS = [1, 3, 7, 14, 30];
function scheduleOf(rec) {
 if (!Number.isFinite(rec.due)) {
  rec.stage = 0;
  rec.due = (rec.last || Date.now()) + (rec.lastOutcome === 'hit' ? DAY : TEN_MINUTES);
 }
 return rec.due;
}

function studyOrder(ids, now = Date.now()) {
 return ids.slice().sort((a,b) => {
  const x=data.book[a], y=data.book[b], dx=scheduleOf(x), dy=scheduleOf(y);
  return Number(dy<=now)-Number(dx<=now) || Number(x.lastOutcome==='hit')-Number(y.lastOutcome==='hit') || dx-dy;
 });
}
function seenIds(){return Object.keys(data.book).map(Number)}
function dueIds(now=Date.now()){return studyOrder(seenIds().filter(i=>scheduleOf(data.book[i])<=now),now)}
function whenDue(due,now=Date.now()){
 const minutes=Math.ceil((due-now)/60000);
 if(minutes<=0)return '现在';
 if(minutes<60)return minutes+' 分钟后';
 if(minutes<=1440)return Math.ceil(minutes/60)+' 小时后';
 return Math.ceil(minutes/1440)+' 天后';
}
function alreadyExposed(rec,now){
 return now-rec.last<6*3600000 || new Date(now).toDateString()===new Date(rec.last).toDateString();
}

// Only a due, unaided, independent spelling recall advances the interval.
function recordRetrieval(id, outcome, now=Date.now(), localRetry=false){
 const rec=data.book[id], due=scheduleOf(rec);
 const independent=!localRetry && !alreadyExposed(rec,now) && outcome!=='hint';
 if(independent){
  rec.recallN=(rec.recallN||0)+1;
  if(outcome==='hit')rec.recallOK=(rec.recallOK||0)+1;
 }
 if(outcome!=='hit'){
  rec.stage=0;rec.due=now+TEN_MINUTES;rec.lapses=(rec.lapses||0)+Number(outcome==='miss');
 }else if(independent&&due<=now){
  rec.stage=Math.min(RECALL_INTERVALS.length-1,(rec.stage||0)+1);
  rec.due=now+DAY*RECALL_INTERVALS[rec.stage];
 }else if(rec.lastOutcome!=='hit'||due<=now){
  rec.due=now+DAY;
 }
 rec.last=now;rec.lastOutcome=outcome;
 return independent;
}


const SAVE='wordfront.atlas.faces.v1', OLD='wordfront.ember.chronicle.faces.1';
const initial=()=>({v:1,book:{},maps:{},talents:[],counts:{},run:null,focus:0,quantity:16,history:[],ending:false,muted:false,keepsakes:[],achievements:[],seenAchievements:[],title:''});
let data=initial(),storageIssue=false;
function save(){try{localStorage.setItem(SAVE,JSON.stringify(data));storageIssue=false}catch{storageIssue=true}}
function migrate(){
 try{
  const existing=JSON.parse(localStorage.getItem(SAVE)??localStorage.getItem('wordfront.atlas.journey.v1')??localStorage.getItem('wordfront.atlas.imprint.v1')??localStorage.getItem('wordfront.atlas.homeward.v1')??localStorage.getItem('wordfront.atlas.ascent.v1')??localStorage.getItem('wordfront.atlas.wardrobe.v1')??localStorage.getItem('wordfront.atlas.flare.v1')??localStorage.getItem('wordfront.atlas.yan.v1')??localStorage.getItem('wordfront.atlas.direct.v1')??localStorage.getItem('wordfront.atlas.tide.v1')??localStorage.getItem('wordfront.atlas.court.v1')??localStorage.getItem('wordfront.atlas.allies.v1')??localStorage.getItem('wordfront.atlas.lacquer.v1')??localStorage.getItem('wordfront.atlas.cet.v1'));
  if(existing?.v===1){
   data=existing;
   data.achievements??=[];data.seenAchievements??=[];data.title??='';
   return;
  }
  const old=JSON.parse(localStorage.getItem(OLD));if(!old?.book)return;
  for(const [key,rec] of Object.entries(old.book)){const word=PROLOGUE_WORDS[Number(key)],id=WORDS.findIndex(v=>v[0]===word);if(id>=0)data.book[id]={...rec}}
  data.muted=old.muted??true;save();
 }catch{}
}
const norm=s=>s.trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ');
const shuffled=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function progress(id){return data.maps[id]||{stars:0,rows:[[],[],[]]}}
function mapOpen(id){const m=mapInfo(id);return m.local===0||progress(id-1).stars>0||progress(id).stars>0}
function stageFor(id){const m=mapInfo(id),p=progress(id);const row=p.rows.findIndex(ids=>ids.length<m.ids.length);return row<0?3:row}
function remainingFor(id){const m=mapInfo(id),p=progress(id),stage=stageFor(id);return stage===3?m.ids:m.ids.filter(i=>!p.rows[stage].includes(i))}
function readyFor(id,now=Date.now()){
 const p=progress(id);return remainingFor(id).filter(i=>p.stars!==2||!data.book[i]||!alreadyExposed(data.book[i],now));
}
function starTotal(){return Object.values(data.maps).reduce((s,p)=>s+p.stars,0)}
function statsForStage(stage){return Object.values(data.maps).reduce((n,p)=>n+p.rows[stage].length,0)}
function keepsakeCount(){return (data.keepsakes||[]).length+(data.landRelics||[]).length+(data.letterSeals||[]).length}
function realmsLitCount(){
 const lit=new Set();
 for(const [id,p] of Object.entries(data.maps))if(p.stars>0)lit.add(mapInfo(Number(id)).realm);
 return lit.size;
}
function threeStarCount(){return Object.values(data.maps).filter(p=>p.stars===3).length}
function realmStats(realmId){
 const maps=realmMaps(realmId);
 let stars=0,open=0,done=0,next=maps[0];
 for(const m of maps){
  const s=progress(m.id).stars;
  stars+=s;
  if(mapOpen(m.id))open++;
  if(s===3)done++;
  if(mapOpen(m.id)&&s<3&&(!next||progress(next.id).stars===3))next=m;
 }
 return {maps,stars,maxStars:maps.length*3,open,done,next};
}
function achievementValue(id){
 const c=data.counts||{};
 switch(id){
  case 'first-win':return c.wins||0;
  case 'first-combo':return c.combo||0;
  case 'flawless-win':return c.flawlessWins||0;
  case 'perfect-quiz':return c.perfectRuns||0;
  case 'ward-master':return c.wards||0;
  case 'slayer-25':return c.kills||0;
  case 'first-star':return starTotal();
  case 'review-star':return c.reviewStars||0;
  case 'three-star-map':return threeStarCount();
  case 'three-realms':return realmsLitCount();
  case 'vocab-50':return Object.keys(data.book||{}).length;
  case 'vocab-300':return Object.keys(data.book||{}).length;
  case 'independent-12':return c.recalls||0;
  case 'first-decision':return c.decisions||0;
  case 'keepsake-3':return keepsakeCount();
  case 'all-talents':return (data.talents||[]).length;
  default:return 0;
 }
}
function hasAchievement(id){return (data.achievements||[]).includes(id)}
function unseenAchievements(){const seen=new Set(data.seenAchievements||[]);return (data.achievements||[]).filter(id=>!seen.has(id))}
function meritScore(){return ACHIEVEMENTS.reduce((sum,a)=>sum+(hasAchievement(a[0])?a[6]:0),0)}
function meritRank(){
 const pts=meritScore();let idx=0;
 for(let i=0;i<MERIT_RANKS.length;i++)if(pts>=MERIT_RANKS[i][0])idx=i;
 const cur=MERIT_RANKS[idx],next=MERIT_RANKS[idx+1]||null;
 return {pts,name:cur[1],floor:cur[0],nextPoints:next?next[0]:cur[0],nextName:next?next[1]:'已臻圆满',maxed:!next};
}
function nextTaskPreview(){
 const pending=TASKS.filter(([name])=>!(data.talents||[]).includes(name));
 if(!pending.length)return null;
 return pending.slice().sort((a,b)=>((data.counts[b[2]]||0)/b[3])-((data.counts[a[2]]||0)/a[3]))[0];
}
function checkAchievements(r){
 const list=(data.achievements??=[]),newly=[];
 for(const a of ACHIEVEMENTS){
  if(list.includes(a[0]))continue;
  if(achievementValue(a[0])>=a[5]){
   list.push(a[0]);
   newly.push(a);
   if(r){
    (r.unlockedAchievements??=[]).push(a[0]);
    const label='成就解锁 · '+a[1]+'（功勋 +'+a[6]+(a[7]?' · 称号「'+a[7]+'」':'')+'）';
    if(!r.gifts.includes(label))r.gifts.push(label);
   }
  }
 }
 return newly;
}
function validWord(id){return Number.isInteger(id)&&id>=0&&id<WORDS.length}
function beginRun(map,ids,kind){
 if(!Number.isInteger(map)||map<0||map>=MAP_COUNT||!mapOpen(map))return false;
 ids=Array.from(new Set(ids));if(!ids.length||ids.length>40||!ids.every(validWord))return false;
 const m=mapInfo(map),phase=stageFor(map),allowed=new Set(readyFor(map));
 if(kind==='campaign'&&(phase>=3||ids.some(i=>!allowed.has(i))))return false;
 const h=heroStats(),r={map,kind,stage:kind==='campaign'?phase:-1,ids:shuffled(ids),turn:0,state:'intro',chapterPage:0,hp:h.hp,max:h.hp,qi:h.energy+(m.mission===0?2:0),shield:0,wards:[0,0,0,0,0],foes:[],serial:0,streak:0,correct:0,kills:0,misses:0,rescue:false,passed:[],mistakes:[],echoes:[],echo:null,echoAt:-1,updates:[],gifts:[],unlockedAchievements:[],lane:2};
 r.beganAt=heroTier();data.run=r;data.focus=map;save();return true;
}
function enterRun(r){if(r.state!=='intro')return;r.state='ask';setQuestion(r);save()}
function spawn(r,lane,boss=false){
 const m=mapInfo(r.map),pool=encounterRoster(m);
 const index=boss?(m.realm===11?6:m.region[6][0]):pool[r.serial%pool.length];
 const monster=SPECIES[index],hp=boss?Math.min(15,3+r.ids.length):monster[2]+(m.mission===1?1:0);
 r.foes.push({id:++r.serial,type:index,name:boss?LORDS[m.realm]:monster[0],hp,max:hp,lane,pos:5.15-(r.turn===0?.7:0),speed:monster[3]*(boss?.65:1)*(m.mission===2?.7:1),boss,trait:boss?m.realm%4:-1,born:r.turn,heavy:monster[1]==='重甲'});
}
function setQuestion(r){
 r.aidTime=0;
 const m=mapInfo(r.map),id=r.ids[r.turn],seed=landRoute(m,r.turn);
 spawn(r,seed,m.boss&&r.turn===Math.floor((r.ids.length-1)/2));
 if(m.mission===3&&r.turn%4===3)spawn(r,(seed+2)%5);
 r.mode=r.stage===2||r.kind==='due'?'spell':r.stage===1?'reverse':r.turn%4===3?'reverse':'read';
 const labels=new Set([norm(WORDS[id][r.mode==='reverse'?0:1])]),opts=[id];
 for(const j of shuffled([...m.ids,...Array.from({length:12},()=>Math.floor(Math.random()*WORDS.length))])){
  const label=norm(WORDS[j][r.mode==='reverse'?0:1]);if(j!==id&&!labels.has(label)){opts.push(j);labels.add(label)}if(opts.length===3)break;
 }
 r.options=shuffled(opts);r.fired=false;r.result=null;r.state='ask';r.lane=r.foes.slice().sort((a,b)=>a.pos-b.pos||b.boss-a.boss)[0].lane;
 // Seeing an English answer in a choice set starts a fresh exposure window.
 if(r.mode==='reverse')for(const i of r.options){if(data.book[i])data.book[i].last=Date.now()}
 if(r.mode==='read'&&data.book[id])data.book[id].last=Date.now();
 const e=r.echoes.find(q=>q.after<=r.turn&&q.id!==id);
 if(e){r.echo={id:e.id,result:null};r.echoes=r.echoes.filter(q=>q!==e)}
}
function getRec(id){return data.book[id]??=( {tries:0,ok:0,err:0,hint:0,last:0,lastOutcome:'new',stage:0,due:Date.now()+DAY} )}
function matchesWord(id,value){const test=norm(value);return [WORDS[id][0],...(WORDS[id][4]||[])].some(s=>norm(s)===test)}
function kill(r){let dead=r.foes.filter(e=>e.hp<=0);if(dead.length){r.kills+=dead.length;taskProgress(r,'kills',dead.length);r.foes=r.foes.filter(e=>e.hp>0)}}
function breaches(r){
 const escaped=r.foes.filter(e=>e.pos<=0);if(!escaped.length)return false;
 const dmg=escaped.reduce((n,e)=>n+(e.boss?4:e.heavy?3:2),0),absorb=Math.min(dmg,r.shield);
 r.shield-=absorb;r.hp=Math.max(0,r.hp-dmg+absorb);if(escaped.some(e=>e.boss))r.bossEscaped=true;
 r.foes=r.foes.filter(e=>e.pos>0);r.notice='突破阵线 · 阵心 −'+(dmg-absorb)+(absorb?'，护盾抵消 '+absorb:'');if(!r.hp)settle(r,false);return true;
}
function advanceTime(r,dt){
 if(r.stillLeft>0){const paid=Math.min(dt,r.stillLeft);r.stillLeft-=paid;dt-=paid;if(!r.stillLeft)updateGuard(r)}
 if(r.state!=='ask'||r.echo)return false;
 for(const e of r.foes){const quick=!e.boss&&SPECIES[e.type][4]==='溯流'&&e.hp<e.max;const hold=Math.min(dt,e.frost||0);if(hold)e.frost-=hold;e.pos-=e.speed*(dt-hold)*(quick?1.35:1)}
 return breaches(r);
}
function answer(r,outcome){
 if(r.state!=='ask'||r.echo)return false;
 const id=r.ids[r.turn],rec=getRec(id),now=Date.now(),hit=outcome==='hit',h=heroStats();
 const independent=!!rec.last&&!alreadyExposed(rec,now)&&r.mode==='spell'&&outcome!=='hint';
 if(r.mode==='spell')recordRetrieval(id,outcome,now);
 else{if(!hit){rec.stage=0;rec.due=now+TEN_MINUTES}rec.last=now;rec.lastOutcome=outcome}
 rec.tries++;if(hit)rec.ok++;else if(outcome==='hint')rec.hint++;else rec.err++;
 r.state='deploy';r.gifts=[];r.notice='';r.result={outcome,text:''};
 if(hit){
  r.correct++;r.streak++;r.misses=0;r.qi+=2;
  let target=r.foes.filter(e=>e.lane===r.lane).sort((a,b)=>a.pos-b.pos)[0];
  const armor=target&&!target.boss&&!target.armorSpent&&SPECIES[target.type][4]==='镜甲';
  const damage=h.attack-(target?.trait===0||armor?1:0);if(target){target.hp-=damage;if(armor)target.armorSpent=true}
  r.result.text='真气 +2 · '+(target?target.name+' 受 '+damage+' 伤':'所选路线已清空');
  if(r.streak%3===0){r.foes.forEach(e=>e.hp-=2);r.result.text+=' · 三连诀全场 2 伤';taskProgress(r,'combo')}
  rememberHit(r,target);learnHit(r,target);if(independent)taskProgress(r,'recalls');kill(r);
  if(r.stage!==2||independent)r.passed.push(id);else r.result.text+=' · 同日练习，尚待独立回忆';
 }else{
  r.streak=0;r.mistakes.push(id);r.echoes.push({id,after:r.turn+3});
  if(outcome==='miss'){r.misses++;r.foes.forEach(e=>e.pos-=e.boss?.12:.65);r.result.text='连击归零 · 敌影突进';breaches(r);
   if(r.misses===2&&!r.rescue&&r.hp){r.rescue=true;r.shield+=2;r.result.text+=' · 应急护盾 +2'}
  }else{r.result.text='借灯显词 · 已安排重温';r.misses=0}
 }
 checkAchievements(r);
 save();return true;
}
function echoAnswer(r,v){if(!r.echo||r.echo.result)return;const id=r.echo.id,out=v===null?'hint':matchesWord(id,v)?'hit':'miss';recordRetrieval(id,out,Date.now(),true);r.echo.result=out;save()}
function cast(r,id){
 if(r.state!=='deploy'||r.fired)return false;const s=SPELLS.find(x=>x[0]===id),h=heroStats();if(!s||r.qi<s[2])return false;
 if(id==='ward'){if(r.wards[r.lane]>=2)return false;r.wards[r.lane]++;taskProgress(r,'wards');r.notice='第 '+(r.lane+1)+' 路剑阵已立'}
 if(id==='slash'&&!chapterMove(r,h.slash))return false;
 if(id==='shield'){r.shield+=h.shield;r.notice='护盾 +'+h.shield}
 studySkill(r,id);practise(id);r.lastArt=id;r.fired=true;r.usedSpell=true;r.qi-=s[2];checkAchievements(r);save();return true;
}
function march(r){
 if(r.state!=='deploy')return false;
 const h=heroStats(),bonus=mapInfo(r.map).mission===4?1:0;
 r.wards.forEach((n,lane)=>{const e=r.foes.filter(e=>e.lane===lane).sort((a,b)=>a.pos-b.pos)[0];if(e)e.hp-=n*(h.ward+bonus)});kill(r);
 for(const e of r.foes.slice()){
  const age=r.turn-e.born,trait=e.boss?'':SPECIES[e.type][4];
  let step=.78;
  if(trait==='借道')step=r.wards[e.lane]>0 ? .48 : .96;
  if(trait==='伏行'&&age<2)step=age===0?.32:1.08;
  if(trait==='蓄焰'&&age<2)step=age===0?.40:1.20;
  if(trait==='振翅'&&age<2)step=.98;
  if(trait==='复生'&&!e.healed&&e.hp<e.max){e.hp++;e.healed=true}
  e.pos-=e.boss?(e.trait===2?.57:.32):step;
  if(!e.boss||e.used||r.turn-e.born<2)continue;
  if(e.trait===1){spawn(r,(e.lane+2)%5);r.notice=e.name+'召来援敌'}
  if(e.trait===3){e.hp=Math.min(e.max,e.hp+2);r.notice=e.name+'回元 +2'}
  e.used=true;
 }
 breaches(r);
 if(r.state==='end')return true;
 if(r.turn===r.ids.length-1)settle(r,r.hp>0&&!r.bossEscaped&&!r.foes.some(e=>e.boss));else{r.turn++;setQuestion(r);save()}return true;
}
function settle(r,win){
 if(r.state==='end')return;r.state='end';r.win=win;settleMemory(r);r.award=0;r.added=0;
 if(win){
  taskProgress(r,'wins');
  if(r.hp>=r.max)data.counts.flawlessWins=(data.counts.flawlessWins||0)+1;
  if(r.ids.length>=4&&r.correct===r.ids.length&&!r.mistakes.length)data.counts.perfectRuns=(data.counts.perfectRuns||0)+1;
  if(r.kind==='campaign'){
   const m=mapInfo(r.map),p=data.maps[r.map]??={stars:0,rows:[[],[],[]]};
   if(stageFor(r.map)===r.stage){const row=p.rows[r.stage],earned=r.stage===0?r.ids:r.passed;
    for(const i of earned)if(!row.includes(i)){row.push(i);r.added++}
    const earnedStar=r.stage===0?1:row.length===m.ids.length?r.stage+1:0;
    if(earnedStar>p.stars){p.stars=earnedStar;r.award=p.stars;if(p.stars>1)taskProgress(r,'reviewStars')}
   }
  }
 }
 checkAchievements(r);
 data.ending=Object.values(data.maps).filter(p=>p.stars===3).length===MAP_COUNT;
 data.history.unshift({map:r.map,kind:r.kind,win,n:r.turn+1,hits:r.correct,award:r.award,decision:r.decision,at:Date.now()});data.history.length=Math.min(30,data.history.length);save();
}


// Fixed game screens. Long journal entries and collections turn like book pages.
function openCourtPanel(section){stopYan();queueMicrotask(screenFocus);
 const ledger=main.querySelector('.court-ledger');
 const movie=main.querySelector('.lobby-movie');
 const back=section==='back-court';
 ledger.hidden=back;
 main.querySelector('.moon-court').hidden=!back;
 document.body.classList.toggle('in-ledger',!back);
 clearArrival($('atlas'));
 if(back){
  main.style.removeProperty('zoom');
  syncCourtFilms();
  atlasMusicRealm=null;
  syncScore();
  return;
 }
 movie.pause();
 $('profile').hidden=section!=='profile';
 $('atlas').hidden=section!=='atlas';
 syncCourtFilms();
 ledger.querySelector('h2').textContent=section==='atlas'?'十二界舆图':'修行手札';
 fitScreen();
 if(section==='atlas')enterIllustration($('atlas'),'atlas');else if(section==='profile'){livingYan();fitScreen();}
}
function layoutScreen(){
 main.classList.remove('picking');
 document.body.classList.remove('in-ledger');
 const results=main.querySelector('.narrative>div:first-child');
 if(results&&['result','finale'].includes(view))makeBook(results);
 if(view==='fight'){
  const paper=main.querySelector('.fightgrid>.paper');
  if(paper.scrollHeight>paper.clientHeight+2)paper.classList.add('dense');
 }
 fitScreen();
}
function fitScreen(){
 main.style.removeProperty('zoom');
 if(['fight','intro','prep'].includes(view)||view==='home'&&!document.body.classList.contains('in-ledger'))return;
 if(!main.clientHeight)return;
 // Fit short landscape displays and unusually long quiz answers.
 for(let i=0;i<5;i++){
  let required=main.scrollHeight;
  if(view==='fight'){
   const board=main.querySelector('.front'),paper=main.querySelector('.fightgrid>.paper');
   const excess=el=>Math.max(0,el.scrollHeight-el.clientHeight);
   required=Math.max(required,main.clientHeight+Math.max(excess(board),excess(paper)));
  }
  if(required<=main.clientHeight+2)break;
  const scale=(Number(main.style.zoom)||1)*main.clientHeight/required;
  main.style.zoom=String(scale*.99);
 }
}
function makeBook(container){
 const sheet=document.createElement('div');
 sheet.className='sheet';
 sheet.append(...container.childNodes);
 container.classList.add('paged-book');
 container.append(sheet);
 container.insertAdjacentHTML('beforeend','<div class="page-controls">'+
  action('turn-page','上一页','quiet','data-delta="-1"')+
  '<span aria-live="polite"></span>'+action('turn-page','下一页','quiet','data-delta="1"')+'</div>');
 updateBook(container,0);
}
function pageDialog(){
 const section=document.createElement('section');
 section.className='dialog-pages';
 section.append(...Array.from(db.children).slice(1));
 db.append(section);
 makeBook(section);
}
function updateBook(book,index){
 const sheet=book.querySelector('.sheet');
 book.classList.remove('single-page');
 if(!sheet.clientWidth)return;
 const controls=book.querySelector('.page-controls');
 const pages=Math.max(1,Math.round((sheet.scrollWidth+24)/(sheet.clientWidth+24)));
 const page=Math.max(0,Math.min(pages-1,index));
 sheet.scrollLeft=page*(sheet.clientWidth+24);
 book.dataset.page=page;
 controls.firstElementChild.disabled=page===0;
 controls.lastElementChild.disabled=page===pages-1;
 controls.querySelector('span').textContent=(page+1)+' / '+pages;
 controls.style.visibility=pages===1?'hidden':'visible';
 book.classList.toggle('single-page',pages===1);
}
function turnPage(button,delta){
 const book=button.closest('.paged-book');
 updateBook(book,Number(book.dataset.page)+delta);
}
document.addEventListener('toggle',event=>{
 const book=event.target.closest('.paged-book');
 if(book)updateBook(book,Number(book.dataset.page));
},true);
document.addEventListener('focusin',event=>{
 const sheet=event.target.closest('.sheet');
 if(!sheet)return;
 const bounds=sheet.getBoundingClientRect();
 const target=event.target.getBoundingClientRect();
 if(target.left<bounds.left-1||target.right>bounds.right+1){
  const page=Math.floor((sheet.scrollLeft+target.left-bounds.left+1)/(sheet.clientWidth+24));
  updateBook(sheet.parentElement,page);
 }
});
document.addEventListener('loadedmetadata',event=>{
 const book=event.target.closest?.('.paged-book');
 if(book)updateBook(book,Number(book.dataset.page));
},true);
window.addEventListener('resize',()=>{
 fitScreen();
 document.querySelectorAll('.paged-book').forEach(book=>updateBook(book,Number(book.dataset.page)));
});

const $=id=>document.getElementById(id),main=$('main'),dlg=$('dialog'),db=$('dialogbody');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const action=(a,text,cl='quiet',extra='')=>'<button type="button" class="'+cl+'" data-act="'+a+'" '+extra+'>'+text+'</button>';
const star=n=>'<span class="stars" aria-label="'+n+'星">'+('★'.repeat(n))+('☆'.repeat(3-n))+'</span>';
const art=m=>'style="--art:var(--panel'+m.art+')"';
const fig=n=>'<span class="model model-'+n+'" aria-hidden="true"></span>';
const stageNames=['初探 · 词义辨认','温习一 · 反向辨认','温习二 · 隔日拼写','三星巡防'];
let view='home',realm=0,setup=null,lastFrame=0,lastSave=0,fxTimer=0,preferredMap=null,achFilter='全部';
function render(viewName,html){view=viewName;document.body.dataset.view=viewName;lastFrame=0;main.innerHTML=html;stageScreen();layoutScreen();syncScore();$('savetext').textContent=storageIssue?'临时存档 · 浏览器存储不可用':'本机自动存档'}
function modal(title,content){
 dlg.classList.remove("system");
 const type={'行卷录':'journal','六级归名词谱':'book','修行':'tasks','归名成就与剑阶奖励':'achievements'}[title];
 const entering=!dlg.open||type!==dlg.dataset.folio;
 if(type)dlg.dataset.folio=type;else delete dlg.dataset.folio;
 const heading={journal:'行卷录',book:'六级词谱',tasks:'修行',achievements:'成就'}[type]||title;
 const caption={journal:'壹　／　山河拾遗',book:'贰　／　青简归名',tasks:'叁　／　六印觉醒',achievements:'肆　／　金羽封赏'}[type]||'归名行卷';
 db.innerHTML='<div class="modal-head"><div><div class="kicker">'+caption+'</div><h2>'+heading+'</h2></div><button type="button" class="modal-x" data-act="closemodal" aria-label="关闭弹窗">×</button></div>'+content;if(type)mountFolio(type);if(!dlg.open)dlg.showModal();pageDialog();if(entering)enterIllustration(dlg,type);queueMicrotask(screenFocus);syncCourtFilms();lastFrame=0;syncScore()}
function closeModal(){if(dlg.open){dlg.close();lastFrame=0}}
function up(){window.scrollTo({top:0,behavior:'instant'})}
function pct(a,b){return b?Math.min(100,Math.round(a*100/b)):0}
function mapStatusLabel(m){
 if(!mapOpen(m.id))return '未解锁';
 const p=progress(m.id),st=stageFor(m.id);
 if(p.stars===3)return '已三星';
 if(st===0)return p.stars===0?'待初探':'补探 '+p.rows[0].length+'/'+m.ids.length;
 if(st===1)return '二星温习 '+p.rows[1].length+'/'+m.ids.length;
 return readyFor(m.id).length?'可终试 '+p.rows[2].length+'/'+m.ids.length:'隔日冷却';
}
function attributes(){
 const h=heroStats(),rank=meritRank(),nextTask=nextTaskPreview(),unseen=unseenAchievements().length;
 const rankPct=rank.maxed?100:pct(rank.pts-rank.floor,rank.nextPoints-rank.floor);
 const rows=[
  ['剑击',h.attack,h.attack-BASE.attack,'答对命中'],
  ['阵心',h.hp,h.hp-BASE.hp,'生命上限'],
  ['初始真气',h.energy,h.energy-BASE.energy,'入阵可用'],
  ['阵法',h.ward,h.ward-BASE.ward,'每重每回合'],
  ['护印',h.shield,h.shield-BASE.shield,'单次护盾'],
  ['专招',h.slash,h.slash-BASE.slash,'基础威力']
 ];
 const nextHtml=nextTask
  ?'<div class="next-reward"><div><small>下项修行奖励</small><b>'+nextTask[0]+' · '+nextTask[6]+' +'+nextTask[5]+'</b><span>'+nextTask[1]+'（'+Math.min(nextTask[3],data.counts[nextTask[2]]||0)+'/'+nextTask[3]+'）</span></div><div class="minibar"><i style="width:'+pct(Math.min(nextTask[3],data.counts[nextTask[2]]||0),nextTask[3])+'%"></i></div></div>'
  :'<div class="next-reward done"><div><small>修行圆满</small><b>六项属性加成已全部领悟</b></div></div>';
 return '<article class="character"><div class="identity"><span class="kicker">主角　／　'+esc(data.title||'铸剑弟子')+'</span><h2>沈砚</h2><div class="rankpill">'+'<b>'+rank.name+'</b>'+'<span>功勋 '+rank.pts+(rank.maxed?' · 圆满':' / '+rank.nextPoints)+'</span></div><div class="minibar rankbar"><i style="width:'+rankPct+'%"></i></div></div><div class="attributes">'+rows.map(([k,v,d,effect])=>'<div><small>'+k+'</small><b>'+v+(d?'<sup class="boost">+'+d+'</sup>':'')+'</b><em>'+effect+'</em></div>').join('')+'</div>'+nextHtml+'<div class="char-actions">'+action('tasks','修行任务　'+data.talents.length+' / 6','quiet')+action('achievements','成就勋章　'+(data.achievements||[]).length+' / '+ACHIEVEMENTS.length+(unseen?' <span class="badge-new">+'+unseen+'</span>':''),'quiet')+'</div></article>'
}
function lobbyShortcut(act,label,icon,count=0){
 const badge=count?'<sup>'+count+'</sup>':'';
 return action(act,'<i aria-hidden="true" class="jade-icon icon-'+icon+'"></i><span>'+label+'</span>'+badge,'lobby-shortcut');
}
function home(){
 const live=data.run&&data.run.state!=='end';
 const m=mapInfo(live?data.run.map:data.focus);
 const due=dueIds().length,doneWords=statsForStage(2),stars=starTotal();
 
 const rank=meritRank();
 const profile=action('profile','<i></i><span><strong>沈砚</strong><small>'+esc(data.title||'铸剑弟子')+'</small><em>'+rank.name+'　›</em></span>','hero-profile','aria-label="沈砚 · 查看属性与修行"');
 const shortcuts=[
  lobbyShortcut('atlas','十二界',2),
  lobbyShortcut('journal','行卷录',0),
  lobbyShortcut('book','词谱',1,due),
  lobbyShortcut('tasks','修行','cultivation'),
  lobbyShortcut('achievements','成就',4,unseenAchievements().length)
 ].join('');
 const mission=action(live?'resume':'prep','<span>'+(live?'继续战局':'开始游戏')+'</span><small>'+m.region[0]+' · '+m.title+'</small>','embark','data-map="'+m.id+'"');
 const lobby='<section class="moon-court">'+
  '<video class="lobby-movie" autoplay muted loop playsinline disablepictureinpicture aria-hidden="true"></video>'+
  '<div class="fireflies" aria-hidden="true">'+Array.from({length:13},(_,i)=>'<i style="--spark:'+i+'"></i>').join('')+'</div>'+
  profile+
  '<div class="title-scroll"><h1 aria-label="烬海残卷"><span>烬海</span><span>残卷</span></h1>'+
  '<div class="subtitle"><b>十二界归名录</b></div>'+
  '</div>'+
  '<div class="court-dock"><div class="court-icons">'+shortcuts+'</div><div class="entry-pair">'+mission+foxCompanion()+'</div></div></section>';
 const metrics='<div class="campstrip"><div class="camp-metrics">'+
  '<div class="metric"><span>终试归名</span><b>'+doneWords+' <small>/ '+WORDS.length+' 词</small></b><div class="minibar"><i style="width:'+pct(doneWords,WORDS.length)+'%"></i></div></div>'+
  '<div class="metric"><span>界碑总星</span><b>'+stars+' <small>/ '+MAP_COUNT*3+' ★</small></b><div class="minibar"><i style="width:'+pct(stars,MAP_COUNT*3)+'%"></i></div></div>'+
  '<div class="metric"><span>今日待温习</span><b>'+due+' <small>词到期</small></b></div></div>'+
  '<div class="camp-actions">'+(data.ending?action('finale','读终章','gold'):'')+action('book',due?'立即温习 · '+due:'打开词谱',due?'gold':'quiet')+'</div></div>';
 render('home',lobby+'<div class="court-ledger" hidden><div class="ledger-head"><h2>修行手札</h2>'+action('back-court','返回主卷','return-court')+'</div><section id="profile">' +yanStage()+'<div class="journal-ink">'+attributes()+metrics+'</div></section><section id="atlas"></section></div>');
 const movie=main.querySelector('.lobby-movie');
 movie.muted=true;
 movie.src=LOBBY_MOVIE;
 setupCompanion();
 movie.play().catch(()=>{});
 showAtlas();
}
// Landmarks on the continuous, unlabelled twelve-realms painting.
const worldSites=[[11,88],[24,66],[53,85],[87,86],[13,19],[39,22],[65,19],[88,17],[12,46],[37,47],[64,44],[88,45]];
function realmTrail(maps,current){
 const points=maps.map((m,i)=>{
  const row=Math.floor(i/7),col=row%2?6-i%7:i%7;
  return [8+14*col+1.8*Math.sin(row*2+col),13+24*row+4*Math.sin(col*1.4+realm+row)];
 });
 const path=points.map(([x,y],i)=> (i?'L':'M')+(x*10).toFixed(1)+' '+(y*6).toFixed(1)).join(' ');
 return '<svg aria-hidden="true" viewBox="0 0 1000 600" preserveAspectRatio="none"><path d="'+path+'" stroke="#221602b5" stroke-width="7"/><path d="'+path+'" stroke="#ffe19a" stroke-width="3" stroke-dasharray="8 5"/></svg>'+maps.map((m,i)=>{
  const [x,y]=points[i],active=m.id===current,n=progress(m.id).stars;
  return action('map-site',i+1+(n?'<small>'+('★'.repeat(n))+'</small>':''),'route-node '+(active?'chosen ':'')+(mapOpen(m.id)?'available':'sealed'),'data-map="'+m.id+'" aria-pressed="'+active+'" title="'+esc(m.title)+' · '+mapStatusLabel(m)+'" aria-label="第'+(i+1)+'站 '+esc(m.title)+' '+mapStatusLabel(m)+'" style="left:'+x+'%;top:'+y+'%"');
 }).join('');
}
function showAtlas(selected=null){
 const box=$('atlas');if(!box)return;
 const rs=realmStats(realm),maps=rs.maps,name=REGIONS[realm][0],local=selected!==null;
 const m=local?mapInfo(selected):rs.next,site=placeInfo(m),[x,y]=worldSites[realm];
 const chart=local?realmTrail(maps,m.id):'<div class="map-lens" aria-hidden="true"></div>'+worldSites.map(([px,py],id)=>{
  const active=realm===id;
  return action('realm','<i></i><span>'+REGIONS[id][0]+'</span>','world-pin'+(active?' chosen':''),'data-realm="'+id+'" aria-label="'+REGIONS[id][0]+'" aria-pressed="'+active+'" style="left:'+px+'%;top:'+(py-7)+'%"');
 }).join('');
 const kicker='第 '+String(realm+1).padStart(2,'0')+' 界　／　'+(local?name:'已开 '+rs.open+' / '+maps.length+' 站');
 const label=local?String(m.local+1).padStart(2,'0')+' · '+m.title:name;
 const info=local?site.entry:REGIONS[realm][2];
 const start=action('prep',mapOpen(m.id)?(local?'准备出阵':'出阵 · '+m.title):'前站首通后开启',local?'gold':'quiet','data-map="'+m.id+'" '+(mapOpen(m.id)?'':'disabled'));
 box.innerHTML='<div class="world-map'+(local?' pilgrimage':'')+'" style="--wx:'+x+'%;--wy:'+(y-6)+'%" role="group" aria-label="'+(local?name+'界碑路线':'十二界山河图')+'">'+chart+'</div>'+
  '<aside class="world-notes"><div class="world-print" '+placeStyle(m)+'></div><div class="world-entry"><small>'+kicker+'</small><h2>'+label+'</h2><b>'+(local?mapStatusLabel(m)+'　'+star(progress(m.id).stars):'本界星辰　★ '+rs.stars+' / '+rs.maxStars)+'</b></div>'+
  '<div class="world-story"><p>'+info+'</p><small>♫　'+esc(TRACKS[CHAPTER_MUSIC[realm]][1])+'</small></div>'+
  '<div class="world-actions">'+(local?action('world','返回十二界','quiet'):action('atlasmission','展开界碑路线','gold'))+start+'</div></aside>';
 if(!local)bindAtlasLens(box);
 syncCourtFilms();
}
function tasks(){
 const total=data.talents.length;
 const levels=cultivationRanks;
 const path='<div class="seals"><b>'+levels[total]+'</b><div>'+TASKS.map(([name])=>'<span class="'+(data.talents.includes(name)?'lit':'')+'">'+name[1]+'</span>').join('')+'</div><small>已悟 '+total+' / 6</small></div>';
 const quests=TASKS.map(([name,desc,key,target,stat,delta,label],i)=>{
  const n=Math.min(target,data.counts[key]||0),done=data.talents.includes(name);
  return '<article class="sigil-task '+(done?'lit':'')+'"><div class="sigil-head"><b>'+name+'</b><strong>'+label+' +'+delta+'</strong></div><div>'+desc+'　'+(done?'已领悟':n+' / '+target)+'</div><progress aria-label="'+name+'" value="'+n+'" max="'+target+'"></progress><div class="task-base">'+BASE[stat]+' → '+(BASE[stat]+delta)+'　'+(stat==='energy'?'下局生效':'即时生效')+action('show-sigil',done?'回放':'预演','replay-sigil','data-index="'+i+'" aria-label="'+name+(done?'回放':'预演')+'"')+'</div></article>';
 }).join('');
 modal('修行',path+'<p class="quest-guide">每悟一印，境界升一重。完成任意一项即可永久提升对应属性。</p><div class="sigil-grid">'+quests+'</div>');
}
function achievements(cat=achFilter){
 achFilter=cat;
 data.seenAchievements=[...(data.achievements||[])];save();
 const rank=meritRank(),unlocked=(data.achievements||[]).length,cats=['全部','战阵','星途','词谱','拾遗'];
 const list=cat==='全部'?ACHIEVEMENTS:ACHIEVEMENTS.filter(a=>a[2]===cat);
 const rankPct=rank.maxed?100:pct(rank.pts-rank.floor,rank.nextPoints-rank.floor);
 modal('归名成就与剑阶奖励','<div class="ach-banner"><div><small>当前剑阶 · 称号「'+esc(data.title||'铸剑弟子')+'」</small><h3>'+rank.name+'</h3><p>已解锁成就 <b>'+unlocked+' / '+ACHIEVEMENTS.length+'</b>　·　累计功勋 <b>'+rank.pts+'</b>'+(rank.maxed?'（已臻最高剑阶）':'（距 '+rank.nextName+' 还差 '+(rank.nextPoints-rank.pts)+' 功勋）')+'</p><div class="minibar"><i style="width:'+rankPct+'%"></i></div></div></div><div class="ach-tabs">'+cats.map(c=>action('achcat',c,cat===c?'active':'','data-cat="'+c+'"')).join('')+'</div><div class="ach-grid">'+list.map(a=>{
  const [id,name,group,glyph,desc,goal,pts,title]=a,done=hasAchievement(id),cur=Math.min(goal,achievementValue(id)),equipped=title&&data.title===title;
  return '<article class="ach-card '+(done?'unlocked':'')+'"><i class="ach-seal" aria-hidden="true">'+glyph+'</i><div class="ach-body"><div class="ach-top"><b>'+name+'</b><span class="ach-tag">'+group+' · 功勋 +'+pts+'</span></div><p>'+desc+'</p><div class="ach-foot"><div class="minibar"><i style="width:'+pct(cur,goal)+'%"></i></div><small>'+cur+' / '+goal+(done?' · 已达成':'')+'</small></div>'+(title?'<div class="ach-title-row"><span>称号奖励：<b>「'+title+'」</b></span>'+(done?action('equiptitle',equipped?'当前佩戴':'佩戴称号',equipped?'gold':'quiet','data-title="'+esc(title)+'"'):'<small class="muted">解锁后可佩戴</small>')+'</div>':'')+'</div></article>';
 }).join('')+'</div>');
}
function openPrep(id,kind='campaign'){
 if(!mapOpen(id))return;const live=data.run&&data.run.state!=='end';
 if(live){preferredMap={id,kind};modal('另起一局？','<p>当前战局将结束。已记录的作答与任务进度会保留，本局尚未结算的星级进度将舍弃。</p><div class="modal-actions">'+action('confirmprep','进入整备','ink')+action('resume','继续当前战斗','gold')+'</div>');return}
 prep(id,kind);
}
function prep(id,kind){
 closeModal();const m=mapInfo(id),p=progress(id);if(kind==='campaign'&&p.stars===3)kind='custom';
 const pool=kind==='campaign'?readyFor(id):kind==='due'?dueIds():m.ids;
 setup={id,kind,amount:Math.min(data.quantity||16,Math.max(1,pool.length),40),picked:new Set(),query:'',offset:0};
 renderPrep();up();
}
function starTrackHtml(m,p){
 const st=stageFor(m.id);
 const steps=[
  ['★ 一星初探',p.rows[0].length+'/'+m.ids.length+' 词',p.stars>=1,st===0],
  ['★★ 二星反向',p.rows[1].length+'/'+m.ids.length+' 词',p.stars>=2,st===1],
  ['★★★ 三星拼写',p.rows[2].length+'/'+m.ids.length+' 词',p.stars>=3,st===2]
 ];
 return '<div class="star-track">'+steps.map(([label,count,done,active])=>'<div class="star-step '+(done?'done':active?'active':'')+'"><b>'+label+'</b><small>'+count+(done?' · 已达成':active?' · 进行中':'')+'</small></div>').join('')+'</div>';
}
function renderPrep(){
 const s=setup,m=mapInfo(s.id),p=progress(m.id),stage=stageFor(m.id),row=p.rows[Math.min(2,stage)],mission=MISSIONS[m.mission];
 const pool=selectable(),maxAmt=Math.min(40,Math.max(1,pool.length));
 const presets=[...new Set([8,16,24,maxAmt].filter(n=>n>=1&&n<=maxAmt))];
 render('prep','<div class="topline"><div><span class="kicker">'+m.region[0]+'　／　出阵整备</span><h1>'+m.title+'</h1></div><div class="topline-right">'+star(p.stars)+action('home','回主卷','quiet')+'</div></div>'+starTrackHtml(m,p)+'<div class="prepgrid"><section class="prepart" style="--ground:'+placeArt(m)+'">'+robe(m.realm,'chapter-skin')+'<div><small>'+mission[0]+'副本 · '+mission[3]+'</small><h2>'+m.title+'</h2><p>'+placeInfo(m).entry+'</p><b>'+mission[3]+' · '+mission[4]+'</b>'+chapterLink(m.realm)+'</div></section><section class="paper"><div class="kicker">出阵整备</div><div class="modetabs">'+[['campaign','地图修行 ('+readyFor(m.id).length+')'],['custom','全库自选'],['due','到期词 ('+dueIds().length+')']].map(([key,t])=>action('pickmode',t,s.kind===key?'active':'','data-kind="'+key+'" '+(key==='campaign'&&p.stars===3?'disabled':''))).join('')+'</div><strong>'+(s.kind==='campaign'?(stage===0&&p.stars===1?'一星补探 · 尚余新词':stageNames[stage])+'　'+row.length+'/'+m.ids.length:s.kind==='due'?'到期词拼写 · 练习局':'5,278 词自由练习')+'</strong><p class="muted">'+(s.kind==='campaign'?'首次守住本图即得一星。补齐本图词组后，完整反向辨认与隔日拼写各加一星。短局累计进度。':'练习会更新词谱、修行任务与成就，地图星级由地图修行结算。')+'</p><div class="amount-row"><label>本局题量 <input id="amount" type="number" min="1" max="40" value="'+s.amount+'"></label><div class="amount-pills">'+presets.map(n=>action('setamount',n===maxAmt&&n===pool.length?'全选 '+n:n+' 词',s.amount===n?'active':'quiet','data-amount="'+n+'"')).join('')+'</div></div><small class="muted">每局 1–40 词，上限取决于当前候选词数。指定词必出，空余题位自动补齐。</small><div id="pickstatus"></div>'+action('choose-words','指定单词','quiet')+action('start','出　阵','gold')+'<div id="preperror" role="status"></div></section></div><section class="picker" hidden><div class="between"><h2>指定本局单词</h2>'+action('clearwords','清空勾选','linkbtn')+'</div><input class="spellinput" id="query" placeholder="搜索英文或中文" autocomplete="off" value="'+esc(s.query)+'"><div id="wordchoices"></div>'+action('confirm-words','确定选词','ink')+'</section>');
 displayPicker();
}
function selectable(){return setup.kind==='campaign'?readyFor(setup.id):setup.kind==='due'?dueIds():ALL_IDS}
const WORD_PAGE=8;
function displayPicker(){
 const s=setup,pool=selectable(),q=norm(s.query),list=q?pool.filter(i=>norm(WORDS[i][0]).includes(q)||WORDS[i][1].includes(q)):pool;
 const hide=s.kind==='due'||s.kind==='campaign'&&stageFor(s.id)>0;
 if(!hide&&main.classList.contains('picking')){
  let exposed=false;
  for(const i of list.slice(s.offset,s.offset+WORD_PAGE)){if(data.book[i]){data.book[i].last=Date.now();exposed=true}}
  if(exposed)save();
 }
 $('wordchoices').innerHTML='<div class="wordchecks">'+list.slice(s.offset,s.offset+WORD_PAGE).map(i=>'<label><input type="checkbox" data-wordcheck="'+i+'" '+(s.picked.has(i)?'checked':'')+'><span>'+esc(hide?WORDS[i][1]:WORDS[i][0])+'</span></label>').join('')+'</div><div class="between"><small>'+list.length+' 个匹配词　·　第 '+(list.length?Math.floor(s.offset/WORD_PAGE)+1:0)+' / '+Math.ceil(list.length/WORD_PAGE)+' 页</small><div class="pager-btns">'+action('wordprev','上一页','quiet',s.offset?'':'disabled')+action('wordnext','下一页','quiet',s.offset+WORD_PAGE<list.length?'':'disabled')+'</div></div>';
 $('pickstatus').textContent='候选 '+pool.length+' 词 · 已指定 '+s.picked.size+' 词';
 if(!pool.length){
  if(s.kind==='campaign'&&stageFor(s.id)===2){
   const times=remainingFor(s.id).map(i=>{const t=data.book[i].last,midnight=new Date(t);midnight.setHours(24,0,0,0);return Math.max(t+6*3600000,midnight.getTime())});
   const first=new Date(Math.min(...times));$('preperror').textContent='终试须跨日且距上次见词满 6 小时。最早可于 '+first.toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+' 回来。';
  }else $('preperror').textContent='当前没有到期词。';
 }
 fitScreen();
}
function startSelected(){
 const s=setup,pool=selectable(),n=Number($('amount').value),picked=[...s.picked],error=$('preperror');
 if(!pool.length){error.textContent='此模式当前没有可出战的词，可先切换模式或选择其他地图。';return}
 if(!Number.isInteger(n)||n<1||n>40||n>pool.length){error.textContent='请把题量设为 1 至 '+Math.min(40,pool.length)+'；候选词为空时可切换模式。';return}
 if(picked.length>n){error.textContent='已勾选 '+picked.length+' 个词，请增加题量或取消部分勾选。';return}
 const rest=pool.filter(i=>!s.picked.has(i)),ids=picked.concat((s.kind==='due'?rest:shuffled(rest)).slice(0,n-picked.length));
 if(!beginRun(s.id,ids,s.kind)){error.textContent='候选词的复习条件已变化，请重新选择。';return}
 data.quantity=n;save();intro();up();
}
function intro(){
 const r=data.run,m=mapInfo(r.map),j=r.chapterPage;
 const shots=storyPanels(m,r.ids.length);
 const part=shots[j];
 const dots='<div class="story-dots" aria-hidden="true">'+shots.map((_,k)=>'<i class="'+(k===j?'on':k<j?'done':'')+'"></i>').join('')+'</div>';
 render('intro','<section class="storyshot" '+(j===1?art(m):placeStyle(m))+'><div><span class="kicker">副本卷首　／　第 '+(j+1)+' / '+shots.length+' 幕</span><h1>'+m.title+'</h1><b>'+part[0]+'</b>'+dots+'</div></section><section class="narrative"><div><div class="speaker-row">'+speakerPortrait(j===1?11:m.realm)+'<div><span class="kicker">'+part[1]+'</span><small class="muted">'+m.region[0]+' · '+MISSIONS[m.mission][0]+'副本</small></div></div><blockquote>'+part[2]+'</blockquote><div class="storymobs"><small class="mobs-label">本关出没：</small>'+encounterRoster(m).map(i=>'<span>'+fig(i)+SPECIES[i][0]+'</span>').join('')+(m.boss?'<span class="boss-chip">'+fig(84+m.realm)+LORDS[m.realm]+'</span>':'')+'</div></div><div class="options"><div class="run-brief"><b>本局 '+r.ids.length+' 词</b><span>'+(r.kind==='campaign'?stageNames[r.stage]:r.kind==='due'?'到期词拼写':'自修练习')+'</span></div>'+(j<shots.length-1?action('storynext','下一幕','gold'):'')+action('enter',j===shots.length-1?'执剑入阵':'跳过剧情',j===shots.length-1?'gold':'quiet')+'</div></section>');
}
function book(){
 const ids=seenIds(),due=dueIds(),core=ids.filter(i=>WORDS[i][3]).length,doneWords=statsForStage(2);
 modal('六级归名词谱','<div class="studycounts"><div><b>'+due.length+'</b><span>今日到期词</span></div><div><b>'+ids.length+'</b><span>已见 / '+WORDS.length+'</span></div><div><b>'+doneWords+'</b><span>通过终试</span></div></div><div class="vocab-meter"><div><span>六级核心标记词</span><b>'+core+' / 1,253</b></div><div class="minibar"><i style="width:'+pct(core,1253)+'%"></i></div></div><div class="interval-strip"><span>复习间隔：</span><b>错词 10 分钟</b><i>→</i><b>3 天</b><i>→</i><b>7 天</b><i>→</i><b>14 天</b><i>→</i><b>30 天</b></div><div class="studyactions">'+action('dueprep','以到期词出战 ('+due.length+')','ink',due.length?'':'disabled')+action('customprep','全词库自选出战','quiet')+'</div><h3>最近待巩固</h3><div class="reviewlist">'+(studyOrder(ids.filter(i=>data.book[i].lastOutcome!=='hit')).slice(0,20).map(i=>'<span>'+esc(WORDS[i][1])+'</span>').join('')||'<small class="muted">暂无错词，保持得很好</small>')+'</div><p class="muted">全卷终章要求每张图获得三星，所有词都曾在跨日无选项终试中独立拼对。</p>');
}
function bestiary(){
 const r=data.run,m=r&&mapInfo(r.map),local=m?encounterRoster(m):[];
 const card=(s,i)=>'<article class="gait-'+s[1]+'">'+fig(i)+'<div><small>'+s[1]+' · '+s[3].toFixed(3)+' 格 / 秒</small><h3>'+s[0]+'</h3><p>基础生命 '+s[2]+'。'+(s[4]?s[5]+' '+TRAITS[s[4]]+'。':'破阵 '+(s[1]==='重甲'?3:2)+' 伤。')+'</p></div></article>';
 modal('十二界异兽志',(local.length?'<h3>本关出没 · '+m.title+'</h3><div class="bestiary">'+local.map(i=>card(SPECIES[i],i)).join('')+'</div>':'')+REGIONS.map((g,i)=>'<details class="shelf"><summary>'+g[0]+' · '+g[6].length+' 种小怪与镇关领主</summary><div class="bestiary">'+g[6].map(id=>card(SPECIES[id],id)).join('')+'<article class="beast-resting">'+fig(84+i)+'<div><small>镇关领主</small><h3>'+LORDS[i]+'</h3><p>'+LORD_SKILLS[i%4]+'</p></div></article></div></details>').join(''));
}
function journal(){
 const lessonName=data.lessonDone?'重温教学':data.lesson?.page?'继续教学':'新手教学';
 modal('行卷录','<div class="travel-entry"><small>当前足迹　／　'+mapInfo(data.focus).region[0]+'</small><h3>'+mapInfo(data.focus).title+'</h3><p>'+placeInfo(mapInfo(data.focus)).entry+'</p></div><div class="journal-links">'+action('lesson',lessonName,'quiet')+action('opening','卷首故事','quiet')+'</div>'+keepsakeShelf()+'<div class="dialog-summary"><span>累计星级 <b>★ '+starTotal()+' / '+(MAP_COUNT*3)+'</b></span><span>成就 <b>'+(data.achievements||[]).length+' / '+ACHIEVEMENTS.length+'</b></span><span>功勋 <b>'+meritScore()+'</b></span></div><p class="muted">十二界各自记录界碑的初探、反向辨认与隔日拼写。</p>'+(data.history.slice(0,12).map(x=>'<div class="entry"><b>'+mapInfo(x.map).title+'</b>　'+(x.win?'<span class="win-tag">守阵胜利</span>':'<span class="lose-tag">失守</span>')+'　'+x.hits+'/'+x.n+' 题　'+(x.award?star(x.award):'')+recordedDecision(mapInfo(x.map),x.decision,x.win)+'</div>').join('')||'<p class="muted">尚无战局记录。</p>')+'<div class="modal-actions">'+action('achievements','查看成就勋章','quiet')+action('source','词库来源与设定','quiet')+'<a href="#prologue" id="oldlink">重访五折序章</a></div>');
}
function source(){modal('词库与战役设定','<p><a href="CREDITS.md" target="_blank" rel="noopener">配乐、音效和词库来源</a></p><p>六级备考使用 2016 修订版四六级大纲整理库。5,278 条保留原始词目，含 1,253 个六级标记词。按六级标记优先分组，抽取词形、中文释义、音标、分类，附常用英美拼写。词表改编部分沿用 CC BY-NC-SA 4.0。</p><p><a href="https://github.com/exam-data/CETVocabulary" target="_blank" rel="noopener">exam-data / CETVocabulary</a>　<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">词库许可</a></p><p>十二界共有 '+MAP_COUNT+' 座命名界碑，各有一幅依地名、任务与章节绘制的地图。每座界碑固定词组、阵线起点与任务；首领、伏兵、灵泉、坚甲、缓流和共鸣会改变实际战斗规则。</p><p>音效、敌人行进和特效在打开面板时暂停。游戏自动保存作答、战斗进度与成就记录。</p>'+action('audio',data.muted?'开启音效':'关闭音效','quiet')+'<details class="credits"><summary>原画制作记录</summary><p>内置 ImageGen 原画随游戏资源一同提供。</p>'+PROMPTS.map(p=>'<p>'+esc(p)+'</p>').join('')+'</details>')}


function finale(){
 if(!data.ending)return;cue('finale');
 render('finale','<section class="scene" style="--art:var(--panel4)"><div><span class="kicker">终章　／　十二界归名录</span><h1>万名归还</h1></div></section><section class="narrative"><div>'+EPILOGUE.map(([t,p])=>'<h3>'+t+'</h3><p>'+p+'</p>').join('')+endingFilm()+'</div><div class="options"><b>十二界全卷三星　·　990 / 990</b><p>5,278 个词条均已通过跨日无选项拼写终试。词谱继续保留到期复习安排。</p>'+action('book','打开归名词谱','ink')+action('home','回主卷')+'</div></section>');up();
}

function cue(id){if(!data.muted)playCue(id)}
function soundLabel(){const b=document.getElementById('soundToggle');if(b){b.textContent=data.muted?'音效 · 关':'音效 · 开';b.setAttribute('aria-pressed',String(!data.muted))}}
function eggReady(r,slot){return slot===0?r.correct>0:!!r.usedSpell}
function collected(realm,slot){return (data.keepsakes||[]).includes(realm*2+slot)}
function findEgg(r,slot){
 if(!r||r.state==='end'||![0,1].includes(slot)||!eggReady(r,slot))return;
 const realm=mapInfo(r.map).realm;if(collected(realm,slot))return;
 (data.keepsakes??=[]).push(realm*2+slot);r.qi+=2;checkAchievements(r);save();cue('egg');drawFight();
 const [name,story]=CHAPTERS[realm][7+slot];modal('拾得 · '+name,'<blockquote>'+story+'</blockquote><p>真气 +2 · 已收入行卷录。</p>');
}
function keepsakeButtons(r,m){return [0,1].filter(s=>eggReady(r,s)&&!collected(m.realm,s)).map(s=>action('egg','✧ '+CHAPTERS[m.realm][s+7][0],'relicshine','data-slot="'+s+'"')).join('')}
function memoryStrip(r,m){
 const idx=memoryIndex(r),c=CHAPTERS[m.realm];
 if(r.correct+r.mistakes.length===0)return '';
 return '<aside class="battle-memory" aria-label="战中插叙"><div class="memory-art" style="--ground:'+placeArt(m)+'"></div><div><small>战中插叙　／　'+c[1]+'　·　'+(idx?'下篇':'上篇')+'</small><p>'+(idx?c[4]:placeInfo(m).memory)+'</p></div></aside>';
}
function keepsakeShelf(){
 const total=(data.keepsakes||[]).length;
 return '<details class="shelf"><summary>十二界拾遗　'+(total+(data.landRelics||[]).length+(data.letterSeals||[]).length)+' / 48</summary>'+CHAPTERS.map((c,i)=>'<h4>'+REGIONS[i][0]+'</h4>'+[0,1].map(s=>'<p>'+(collected(i,s)?'<b>'+c[7+s][0]+'</b>　'+c[7+s][1]:'未发现　·　'+eggCondition[s])+'</p>').join('')+'<p>'+(fieldRelicFound(i)?'<b>'+LOCAL_TREASURE[i][1]+'</b>　'+LOCAL_TREASURE[i][2]:fieldRelicHint(i))+'</p><p>'+((data.letterSeals||[]).includes(i)?'<b>'+LETTERS[i][0]+'</b>　'+LETTERS[i][1]:sealHint(i))+'</p>').join('')+'</details>';
}
function surfaceMemory(r){
 if(r.state!=='deploy')return;
 const m=mapInfo(r.map),c=CHAPTERS[m.realm],part=memoryIndex(r),seen=data.seenMemories??=[];
 const slot=r.ids.length===1&&seen.includes(2*m.realm)?1:part,key=2*m.realm+slot;
 const localSeen=data.placeMemories??=[];
 const readLetters=data.readLetters??=[];const newLetter=(part===1||r.ids.length===1)&&!readLetters.includes(m.realm);
 if(seen.includes(key)&&localSeen.includes(m.id)&&!newLetter)return;
 if(newLetter)readLetters.push(m.realm);
 const newPlace=!localSeen.includes(m.id);if(newPlace)localSeen.push(m.id);
 const newChapterMemory=!seen.includes(key);if(newChapterMemory)seen.push(key);save();
}
function inspectPlace(r){
 if(!r||!['ask','deploy'].includes(r.state))return;
 const m=mapInfo(r.map),p=placeInfo(m),treasure=LOCAL_TREASURE[m.realm];
 const discovery=m.local%8===treasure[0]&&!fieldRelicFound(m.realm);
 if(discovery){(data.landRelics??=[]).push(m.realm);r.qi+=2;checkAchievements(r);save();drawFight()}
 cue(discovery?'egg':'land'+m.realm);
 modal('勘察 · '+p.landmark,'<div class="site-detail" style="--bg:'+placeArt(m)+'"></div><blockquote>'+p.memory+'</blockquote>'+(discovery?'<h3>拾得 · '+treasure[1]+'</h3><p>'+treasure[2]+'</p><p>真气 +2 · 已收入行卷录。</p>':'<p>'+p.district+'</p>'));
}




function decisionOptions(r,m){
 const event=encounterText(m);
 return '<div class="decision-options">'+event.choices.map(([label,type],i)=>{
  const benefit=type==='ward'?'第'+lanes[landRoute(m,0)]+'路'+(r.wards[landRoute(m,0)]>=2?'阵满 · 护盾 +2':'剑阵 +1 重'):INCIDENT_BONUS[type];
  return action('decide','<b>'+label+'</b><small>'+benefit+'</small>','decision-option','data-choice="'+i+'" data-turn="'+r.turn+'" data-map="'+m.id+'"');
 }).join('')+'</div>';
}
function decisionPanel(r,m){
 if(r.state!=='deploy'||r.echo)return '';
 const e=encounterText(m);
 if(r.decision!==undefined){
  if(r.turn!==r.decisionTurn)return '';
  const [label,,act]=e.choices[r.decision];
  return '<div class="decision-done"><b>'+label+'</b><span>'+act+'</span></div>';
 }
 return '<section class="decision-panel"><div class="speaker-row">'+speakerPortrait(m.realm)+'<div><small>'+CHAPTERS[m.realm][1]+'　／　临阵抉择</small><h3>'+e.title+'</h3></div></div><p>'+e.situation+'</p><blockquote>“'+e.line+'”</blockquote>'+oldVoice(m,r)+decisionOptions(r,m)+'</section>';
}
function takeDecision(r,b){
 if(!r||view!=='fight'||r.state!=='deploy'||r.echo||r.decision!==undefined||r.map!==Number(b.dataset.map)||r.turn!==Number(b.dataset.turn))return;
 const choice=Number(b.dataset.choice);
 if(choice!==0&&choice!==1)return;
 const m=mapInfo(r.map),[label,type]=encounterText(m).choices[choice];
 const lane=landRoute(m,0);
 let effect=type;
 if(effect==='ward'&&r.wards[lane]>=2)effect='shield';
 if(effect==='ward')r.wards[lane]++;
 else r[effect]+=2;
 r.decision=choice;r.decisionTurn=r.turn;
 r.decisionBenefit=effect==='ward'?'第'+lanes[lane]+'路剑阵 +1 重':INCIDENT_BONUS[effect];
 r.notice=label+' · '+r.decisionBenefit;
 data.counts.decisions=(data.counts.decisions||0)+1;checkAchievements(r);
 save();closeModal();drawFight();warFX.choice(effect,lane);cue(effect==='ward'?'ward':effect==='shield'?'shield':'egg');
}
function choiceAftermath(m,choice,won){
 const picked=encounterText(m).choices[choice];
 if(!picked)return '';
 return won?picked[3]:picked[2]+' 撤退时，'+CHAPTERS[m.realm][1]+'把这件事记在了界碑背面。';
}
function recordedDecision(m,choice,won){
 if(choice!==0&&choice!==1)return '';
 const e=encounterText(m);
 return '<div class="recorded-choice"><h3>'+e.title+' · '+e.choices[choice][0]+'</h3><p>'+choiceAftermath(m,choice,won)+'</p></div>';
}

const scorePlayers=new Map();
let scorePlayer,scoreTheme='',musicGesture=false,mixFrame=0,targetLevel=0;
let scoreBlocked=false;
let atlasMusicRealm=null;
function pauseScore(){
 cancelAnimationFrame(mixFrame);mixFrame=0;
 for(const player of scorePlayers.values()){player.pause();player.volume=0}
}
function blendScore(){
 if(mixFrame)return;
 let last=performance.now();
 function move(now){
  const amount=1-Math.exp(-Math.max(1,now-last)/75);last=now;
  let moving=false;
  for(const player of scorePlayers.values()){
   const target=player===scorePlayer?targetLevel:0;
   if(Math.abs(player.volume-target)<.002){player.volume=target;if(!target&&!player.paused)player.pause();continue}
   player.volume+=(target-player.volume)*amount;moving=true;
  }
  mixFrame=moving?requestAnimationFrame(move):0;
 }
 mixFrame=requestAnimationFrame(move);
}
function chooseScore(key,volume){
 if(key!==scoreTheme){
  scoreTheme=key;
  if(!scorePlayers.has(key)){
   const player=new Audio();attachScoreSources(player,key,MUSIC[key]);player.loop=true;player.volume=0;scorePlayers.set(key,player);
  }
  scorePlayer=scorePlayers.get(key);
 }
 targetLevel=volume;blendScore();
 if(scorePlayer.paused&&!scoreBlocked){
  const player=scorePlayer;
  player.play().catch(error=>{
   if(error.name==='AbortError'||player!==scorePlayer||data.musicOn===false||document.hidden)return;
   scoreBlocked=true;reflectMusic();const button=$('musicToggle');if(button)button.textContent='重试播放配乐';
  });
 }
}
function toggleMusic(){
 if(scoreBlocked){musicGesture=true;scoreBlocked=false;data.musicOn=true}else if(!musicGesture){musicGesture=true;data.musicOn=data.musicOn===false}
 else data.musicOn=data.musicOn===false;
 save();syncScore();
}
function updateBattleMusic(){
 if(view!=='fight'||!data.run||data.musicOn===false||!musicGesture||document.hidden)return;
 const run=data.run,reading=dlg.open||Boolean(run.echo),recall=run.mode==='spell'||run.stage===1;
 const danger=!reading&&run.foes.some(e=>e.boss||e.pos<=1.65);
 const chapter=CHAPTER_MUSIC[mapInfo(run.map).realm];
 const key=danger&&chapter==='watch'?'fight':chapter;
 const level=reading?.19:recall?.24:danger?.39:.34;
 if(scoreTheme!==key||targetLevel!==level||scorePlayer?.paused)chooseScore(key,level);
}
function syncScore(){reflectMusic();
 const enabled=data.musicOn!==false;
 const button=$('musicToggle');if(button){button.textContent=scoreBlocked?'重试播放配乐':!musicGesture||!enabled?'开启配乐':'配乐 · 开';button.setAttribute('aria-pressed',String(enabled&&musicGesture&&!scoreBlocked))}
 if(!enabled||!musicGesture||document.hidden||view==='finale'||[...document.querySelectorAll('video:not(.lobby-movie)')].some(v=>!v.paused&&!v.ended)){pauseScore();return}
 if(view==='fight'){updateBattleMusic();return}
 let key='home';
 if(view==='prep')key=CHAPTER_MUSIC[mapInfo(setup.id).realm];
 else if((view==='intro'||view==='result')&&data.run)key=CHAPTER_MUSIC[mapInfo(data.run.map).realm];
 else if(view==='lesson')key='lesson';
 else if(view==='home'&&atlasMusicRealm===realm)key=CHAPTER_MUSIC[realm];
 chooseScore(key,dlg.open||view==='intro'?.21:.34);
}
document.addEventListener('click',e=>{if(!musicGesture&&!e.target.closest?.('[data-act="music"]')){musicGesture=true;syncScore()}},{capture:true});
document.addEventListener('visibilitychange',syncScore);
dlg.addEventListener('close',syncScore);
for(const event of ['play','pause','ended'])document.addEventListener(event,e=>{if(e.target.tagName==='VIDEO'&&!e.target.classList.contains('lobby-movie'))syncScore()},true);
window.addEventListener('pagehide',pauseScore);
window.addEventListener('pageshow',syncScore);
function letterSeal(r,skill){
 const m=mapInfo(r.map),[name,story,,site,spell]=LETTERS[m.realm];
 if(m.local%8!==site||skill!==spell||r.lane!==landRoute(m,0)||(data.letterSeals||[]).includes(m.realm))return;
 (data.letterSeals??=[]).push(m.realm);r.shield+=2;checkAchievements(r);save();drawFight();cue('egg');
 modal('藏印 · '+name,'<div class="speaker-row">'+speakerPortrait(m.realm)+'<b>'+CHAPTERS[m.realm][1]+'</b></div><blockquote>'+story+'</blockquote><p>发现章节彩蛋 · 护盾 +2。已收入行卷录。</p>');
}

// Each region has a fixed hit area. Only the painted layer magnifies.
function bindAtlasLens(box){
 const map=box.querySelector('.world-map'),pins=[...map.querySelectorAll('.world-pin')];
 let current=null;
 function focusSite(node){
  if(current===node)return;
  current?.classList.remove('near');
  current=node;
  map.classList.toggle('magnifying',!!node);
  if(!node)return;
  node.classList.add('near');
  map.style.setProperty('--lx',node.style.left);
  map.style.setProperty('--ly',node.style.top);
 }
 function nearest(e){
  const r=map.getBoundingClientRect();
  const x=(e.clientX-r.x)*100/r.width,y=(e.clientY-r.y)*100/r.height;
  let closest=null,dist=1;
  pins.forEach((p,i)=>{
   const [px,py]=worldSites[i];
   const d=((px-x)/13)**2+((py-7-y)/15)**2;
   if(d<dist){closest=p;dist=d}
  });
  return closest;
 }
 map.onpointermove=e=>{if(e.pointerType==='mouse')focusSite(e.target.closest('.world-pin')||nearest(e))};
 map.onpointerleave=()=>focusSite(null);
 map.onfocusin=e=>focusSite(e.target.closest('.world-pin'));
 map.onfocusout=()=>focusSite(null);
 map.onclick=e=>{
  const node=e.target.closest('.world-pin')||nearest(e);
  if(!node){focusSite(null);return}
  // Keep focus even after the information panel redraws.
  const index=node.dataset.realm;
  if(!e.target.closest('.world-pin'))node.click();
  queueMicrotask(()=>{
   const next=box.querySelector('.world-pin[data-realm="'+index+'"]');
   next?.focus({preventScroll:true});
  });
 };
}
const cultivationRanks=['入门','初悟','凝气','聚元','通脉','化境','圆满'];
const awakenQueue=[];
let awakeningNow=false;
function showAwakening(name,preview=false){
 if(preview&&awakeningNow)return;
 awakenQueue.push({name,preview,level:data.talents.length});
 if(!awakeningNow)queueMicrotask(playAwakening);
}
function playAwakening(){
 if(awakeningNow||!awakenQueue.length)return;
 const {name,preview,level}=awakenQueue.shift();
 const [,,,,stat,delta,label]=TASKS.find(t=>t[0]===name);
 const head=preview?(data.talents.includes(name)?'觉醒回放':'觉醒预演'):'突破 · '+cultivationRanks[level];
 awakeningNow=true;
 const fx=inkLayer('awakening');
 fx.setAttribute('role','status');
 fx.innerHTML='<div class="aura-wheel">'+sparkRays(22)+'</div><small>'+head+'</small><strong>'+name+'</strong><b>'+label+' +'+delta+'　'+(preview?BASE[stat]+' → '+(BASE[stat]+delta):stat==='energy'?'下一局生效':'已生效')+'</b>';
 if(!preview)cue('egg');
 setTimeout(()=>{fx.remove();awakeningNow=false;playAwakening()},2100);
}

// Render the icon plate once, with the black matte keyed out before
// hover filters or transitions form a new compositing group.
async function prepareCourtIcons(){
 const uri=getComputedStyle(document.documentElement).getPropertyValue('--jade-icons').trim();
 const src=new Image();
 src.src=uri.slice(uri.indexOf('(')+1,uri.lastIndexOf(')')).trim().replace(/["']/g,'');
 await src.decode();
 const sheet=document.createElement('canvas');
 sheet.width=sheet.height=768;
 const c=sheet.getContext('2d');
 c.drawImage(src,0,0,768,768);
 const pix=c.getImageData(0,0,768,768),rgba=pix.data;
 for(let p=0;p<rgba.length;p+=4){
  const peak=Math.max(rgba[p],rgba[p+1],rgba[p+2]);
  const a=Math.max(0,Math.min(1,(peak-9)/75));
  rgba[p+3]*=a;
  if(a>0&&a<1)for(let k=0;k<3;k++)rgba[p+k]/=Math.max(a,.25);
 }
 c.putImageData(pix,0,0);
 const root=document.documentElement;
 root.style.setProperty('--court-icons','url("'+sheet.toDataURL('image/png')+'")');
 root.classList.add('has-keyed-icons');
}
prepareCourtIcons().catch(()=>{}); // Blend on the original layer if canvas is unavailable.

function placeFilm(parent,key){
 const player=document.createElement('video');
 player.className='court-film '+(key==='atlas'?'atlas-film':'cover-film');
 player.dataset.film=key;
 player.setAttribute('aria-hidden','true');
 player.loop=player.muted=player.playsInline=player.disablePictureInPicture=true;
 player.addEventListener('playing',()=>player.classList.add('playing'));
 player.addEventListener('error',()=>player.classList.remove('playing'));
 parent.prepend(player);
 if(!reduceInkMotion.matches)player.src=COURT_FILMS[key];
 return player
}
function syncCourtFilms(){
 const map=main.querySelector('#atlas:not([hidden]) .world-map:not(.pilgrimage)');
 if(map&&document.body.classList.contains('in-ledger')&&!map.querySelector('.atlas-film'))placeFilm(map,'atlas');
 document.querySelectorAll('.court-film,.lobby-movie').forEach(v=>{
  const cover=v.classList.contains('cover-film');
  const active=!document.hidden&&(cover?dlg.open:!dlg.open&&!v.closest('[hidden]'))&&(!v.dataset.film||!reduceInkMotion.matches);
  if(active){
   if(v.dataset.film&&!v.hasAttribute('src'))v.src=COURT_FILMS[v.dataset.film];
   if(v.paused)v.play().catch(()=>{});
  }else v.pause();
 });
}
dlg.addEventListener('close',syncCourtFilms);
document.addEventListener('visibilitychange',syncCourtFilms);
reduceInkMotion.addEventListener('change',syncCourtFilms);


// Both the gear and the button rim use the origin of this viewBox.
function fitSettingsDial(){
 
 const teeth=Array.from({length:8},(_,i)=>'<path transform="rotate('+45*i+')" d="M-3 -11 L-2.5 -15.5 H2.5 L3 -11Z"/>').join('');
 return '<svg class="settings-dial" aria-hidden="true" viewBox="-22 -22 44 44">'+
 '<defs><linearGradient id="dialGold" x2="0" y2="1"><stop stop-color="#fff5b2"/><stop offset=".5" stop-color="#efba60"/><stop offset="1" stop-color="#b46d2b"/></linearGradient></defs>'+
 '<circle r="21" fill="#321e14" fill-opacity=".94" stroke="#eac780" stroke-width="1.3"/>'+
 '<g class="dial-rotor" fill="url(#dialGold)" stroke="#ffdf96" stroke-width=".65" stroke-linejoin="round">'+teeth+
 '<circle r="12.5"/><circle r="8.4" stroke="#975528" stroke-width="1.5" fill="#613522"/><circle r="5.8" fill="#43b598" stroke="#ffe3a0" stroke-width="1.6"/><path d="M-3 -1 L0 -4 L2 -2 Z" fill="#fff9c3" stroke="none"/></g></svg>'
}
function clearArrival(surface){
 surface.querySelector(':scope > .arrival')?.remove();
 surface.removeAttribute('data-arrival');
 if(surface===dlg)db.inert=false;
}
function enterIllustration(surface,theme){
 clearArrival(surface);
 if(!theme||reduceInkMotion.matches)return;
 const fx=document.createElement('div');
 fx.setAttribute('aria-hidden','true');
 fx.className='arrival';
 const series=(n,html)=>Array.from({length:n},(_,i)=>html(i)).join('');
 const light=series(18,i=>'<i class="entry-dust" style="--x:'+(i*37%100)+'%;--y:'+(8+i*41%90)+'%;--wait:'+(i*23)+'ms"></i>');
 const rolls='<b class="roller"></b><b class="roller right-roll"></b>';
 const clouds='<svg viewBox="0 0 640 360" preserveAspectRatio="none"><path fill="#fff4d7" d="M0 0H530Q635 38 560 103Q473 139 572 185T534 308Q478 322 530 360H0Z"/><path fill="#f1dca8" d="M0 0H380Q530 57 435 109Q346 164 473 216Q539 254 417 299Q370 321 427 360H0Z"/><path fill="none" stroke="#b67e2b" stroke-width="2" d="M0 220H269C394 220 421 140 364 134C323 127 315 176 356 163M100 88H250C350 90 359 35 328 27Q289 21 298 49M0 288H382C440 288 418 240 386 253Q374 257 387 265"/></svg>';
 if(theme==='atlas'){
  fx.innerHTML='<div class="mist">'+clouds+'</div><div class="mist east">'+clouds+'</div><div class="arrival-seal">界</div>'+light;
 }else if(theme==='book'||theme==='journal'){
  fx.innerHTML=rolls+(theme==='book'?'<div class="leaf-turn"><i></i><i></i><i></i></div>':'')+light;
 }else{
  const award=theme==='achievements';
  fx.innerHTML='<div class="seal-halo"></div><div class="arrival-seal">'+(award?'勋':'悟')+'</div>'+
   (award?series(14,i=>'<i class="gold-plume" style="--phi:'+(i*360/14-17)+'deg;--wait:'+(i%4*27)+'ms"></i>'):'')+light;
 }
 if(surface===dlg){
  db.inert=true;
  fx.insertAdjacentHTML('afterbegin','<div class="ink-hills"></div>');
  if(theme==='journal'||theme==='book')fx.insertAdjacentHTML('beforeend','<div class="arrival-seal">'+(theme==='book'?'谱':'卷')+'</div>');
 }
 surface.dataset.arrival=theme;
 surface.append(fx);
 // Wait for all finite effects, including the final delayed feather or page.
 const animations=fx.getAnimations({subtree:true}).concat(surface.getAnimations());
 animations.forEach(a=>a.playbackRate=1.6);Promise.allSettled(animations.map(a=>a.finished)).then(()=>{
  if(fx.parentNode!==surface)return;
  clearArrival(surface);
  if(surface===dlg&&dlg.open){
   if(!reduceInkMotion.matches)db.animate([{opacity:0},{opacity:1}],{duration:155,easing:'ease-out'});
   screenFocus();
  }
 });
}
dlg.addEventListener('close',()=>{if(!dlg.open)clearArrival(dlg)});


// Screen-space articulated fox. Pose channels are evaluated in seconds, independent
// of refresh rate. The canvas includes the full arc of a jump, outside the hit box.
function foxCompanion(){
 return '<button type="button" class="fox-companion" aria-label="逗逗小灵狐"><canvas aria-hidden="true" width="540" height="480"></canvas></button>';
}
function setupCompanion(){
 const pet=main.querySelector('.fox-companion'),gate=main.querySelector('.embark');
 const c=pet.firstElementChild.getContext('2d');
 const {sin,cos,PI,abs,max,min}=Math,clamp=n=>min(1,max(0,n));
 const ease=n=>(n=clamp(n),n*n*(3-2*n));
 const bell=(x,a,b,d,e)=>ease((x-a)/(b-a))*ease((e-x)/(e-d));
 const ink='#9b4c32',cream='#fffaf0',orange='#f6541e';
 const cache=new Map();
 function shape(d,color,line,width=1.35){
  if(!cache.has(d))cache.set(d,new Path2D(d));
  const p=cache.get(d);
  if(color){c.fillStyle=color;c.fill(p)}
  if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke(p)}
 }
 function oval(x,y,w,h,color,line,tilt=0){
  c.beginPath();c.ellipse(x,y,w,h,tilt,0,PI*2);
  c.fillStyle=color;c.fill();
  if(line){c.lineWidth=1.2;c.strokeStyle=line;c.stroke()}
 }
 function wash(y,y2,...colors){
  const g=c.createLinearGradient(0,y,0,y2);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
 }
 function at(x,y,tilt=0){c.save();c.translate(x,y);c.rotate(tilt)}
 function ear(sign,twitch){
  at(sign*22,-16,sign*(.33+twitch));c.scale(sign,1);
  shape('M-15 1 Q-10 -16 10 -33 Q13 -36 15 -31 Q21 -2 11 12 Z',wash(-33,-1,'#ef591e','#ffbc71',cream),ink);
  shape('M-8 1 Q-3 -16 10 -26 Q14 -7 9 6 Z',wash(-24,5,'#d46a50','#ffbeae','#fff'));
  shape('M-7 0 L1 -12 L0 -4 L8 -14 L6 -2 L12 -7 L9 4Z',cream);
  c.restore()
 }
 function eye(sign,open,look,dy){
  at(sign*16,2,-sign*.09);
  oval(1,12,8,3,'#ff9d857f');
  c.scale(sign,1);
  const lift=(1-open)*6;
  c.translate(0,lift);
  if(open>.06){
   c.save();c.scale(1,open);
   oval(0,0,10,12,'#fff1c6','#973b21');
   c.clip();c.translate(sign*look,dy);
   oval(0,0,9.5,12, wash(-10,11,'#421826','#94411e','#ff991e','#fff893'));
   oval(0,-1,4.7,7,'#59211b');
   oval(2,-6,3.6,3.4,'white');oval(-5,1,1.7,1.7,'white');
   oval(3,6,1.8,2.6,'#fff3af');c.restore();
  }
  c.beginPath();c.moveTo(-9,0);c.quadraticCurveTo(-5,6-23*open,10,-6*open);
  c.lineTo(13,-3-5*open);c.strokeStyle='#57201c';c.lineWidth=2.8;c.stroke();
  c.restore()
 }
 function head(x,y,angle,turn,dy,open,joy,twitch){
  at(x,y,angle);
  ear(-1,twitch);ear(1,-twitch*.6);
  shape('M-35 -2 Q-34 -24 -12 -28 L-17 -31 L-4 -30 L4 -35 L4 -31 L15 -33 L11 -29 Q32 -25 36 -3 L42 -6 L39 4 L44 5 Q42 12 35 15 L38 17 Q23 26 3 27 Q-19 27 -37 18 L-34 15 Q-41 13 -44 5 L-39 5 L-42 -4 Z',wash(-28,27,'#fffdf6','#fff7ec','#f7d0c6'),ink,1.65);
  shape('M-39 7 Q-26 13 -19 10 Q-6 7 0 1 Q10 14 38 8 Q31 23 0 26 Q-32 24 -39 7',cream);
  c.translate(turn*7,dy);
  for(const sign of [-1,1]){
   c.save();c.scale(sign,1);
   shape('M8 -14 Q13 -23 23 -16 Q16 -18 8 -14 M26 2 L35 -2 L28 6 M27 8 L35 5 L28 11',orange);
   shape('M0 -8 Q1 -14 0 -24 Q10 -13 0 -8 M5 -13 L11 -21 L9 -14 L4 -10','#e64217');
   c.restore()
   eye(sign,open,turn*1.9,dy*.36);
  }
  shape('M-4 10 Q0 8 4 10 Q1 15 0 14 Q-2 14 -4 10','#602b26');
  if(joy>.04){
   at(0,16);c.scale(1,joy);
   shape('M-5 0 Q0 2 5 0 Q3 12 0 10 Q-4 10 -5 0','#a63932');
   oval(0,6,2.8,2.9,'#ff947d');c.restore();
  }
  shape('M-6 16 Q-3 19 0 14 Q3 19 6 16',null,'#833721',1.35);
  c.restore()
 }
 function tail(x,y,swing,tip){
  at(x,y,swing);
  shape('M-8 0 Q4 -6 5 -23 Q4 -18 1 -17 Q-2 -35 14 -44 Q10 -44 9 -42 Q19 -54 23 -66 Q33 -57 34 -50 L35 -55 Q52 -34 45 -21 L50 -25 Q46 1 27 7 Q10 13 -8 6Z',wash(-50,11,'#fff7df','#fffefa','#f9dccc','#d69477'),ink,1.65);
  shape('M5 -25 Q2 -35 17 -45 L10 -42 Q21 -54 23 -66 Q30 -61 34 -48 L35 -53 Q46 -41 46 -30 L41 -35 L39 -24 L33 -32 Q34 -27 28 -20 L25 -29 L11 -21 L14 -29Z',wash(-65,-23,'#ffdc77','#eb4518','#ff9756'));
  shape('M39 -10 Q19 5 9 -5 Q29 -2 44 -19 M24 -60 Q27 -45 14 -39 Q22 -48 24 -60','#fff6ce');
  at(22,-58,tip);
  shape('M-7 2 Q4 -6 -2 -16 Q8 -7 8 6Z','#ff8c39');c.restore();c.restore()
 }
 function paw(x,y,ax,ay,raise){
  const dx=ax-x,dy=ay-y;
  at(x,y,Math.atan2(-dx,dy));
  const length=Math.hypot(dx,dy);
  c.scale(1,length/25);
  shape('M-7 0 Q-10 10 -7 24 Q-4 29 6 25 Q10 10 7 0',wash(0,24,'#e8b5a2','#fff3e1',cream),ink);
  c.restore();
  at(ax,ay,-.3*raise);
  oval(0,0,9,6+3*raise,cream,ink);
  if(raise>.12){
   c.globalAlpha=raise;
   oval(0,2,4,3,'#fc8a6c');
   for(let i=-1;i<=1;i++)oval(i*4,-3+i*i,1.55,2,'#fa8668')
  }else shape('M-4 5 L-4 2 M0 5 L0 3',null,'#da9d88',1);
  c.restore()
 }
 function moth(x,y,t){
  at(x,y,sin(t*3)*.4+.25);
  c.shadowBlur=10;c.shadowColor='#ffb414';
  for(const s of [-1,1]){
   c.save();c.scale(s*(.28+.72*abs(cos(t*13))),1);
   shape('M0 0 Q2 -12 13 -10 Q14 -1 6 0 Q11 1 7 7 Q3 9 0 0',wash(-9,7,'#fffdbc','#ffaf16','#fff19d'),'#fff3b1',.9);
   c.restore()
  }
  oval(0,0,.9,5,'#fff9ce');c.restore();
 }
 function draw(t,action,u,look,lookY,rest){
  c.setTransform(2,0,0,2,220,204);c.clearRect(-110,-102,270,240);
  c.lineJoin=c.lineCap='round';
  const jump=action==='leap',wave=action==='wave',love=action==='nuzzle';
  const pose=(name,a,b,d,e)=>action===name?bell(u,a,b,d,e):0;
  const lift=jump?clamp((u-.36)/.77):0;
  const arc=4*lift*(1-lift);
  const touch=pose('leap',.54,.75,1.21,1.72);
  const turn=pose('leap',1.73,2.19,3.57,4.05);
  const back=jump?ease((u-2.15)/1.47):0;
  const walk=pose('leap',2.1,2.42,3.36,3.73);
  // Only height follows a parabola. The paws land on the left, then take
  // six alternating steps back. Keep the button hit target under the fox.
  const distance=101;
  const dx=-distance*(lift-back);
  pet.style.transform='translateX('+(dx/120*100)+'%)';
  const stride=back*6*PI;
  const step=walk*sin(stride),toeA=walk*max(0,cos(stride)),toeB=walk*max(0,-cos(stride));
  const trot=walk*(1-cos(2*stride))*1.8;
  const crouch=pose('leap',0,.25,.31,.44)+.74*pose('leap',1.04,1.17,1.21,1.44);
  const rise=pose('leap',.32,.64,.87,1.1),settle=pose('leap',1.17,1.48,1.68,1.96);
  const pat=wave?bell(u,0,.41,1.36,1.88):0;
  const soft=love?bell(u,0,.43,1.2,1.8):0;
  const bow=pose('stretch',0,.58,1.39,2.16);
  const side=pose('look',0,.62,1.4,2.07);
  const washPaw=pose('groom',0,.48,1.84,2.35);
  const lick=(.5+.5*cos(u*11))*washPaw;
  const sleepy=pose('yawn',0,.7,1.52,2.4);
  const sniff=pose('sniff',0,.44,1.66,2.1);
  const sneeze=pose('sneeze',.61,.78,.83,1.08);
  const inhale=pose('sneeze',0,.5,.56,.77);
  const curious=pose('listen',0,.4,1.52,2.03);
  const play=pose('bow',0,.4,1.8,2.34)*(.64+.36*sin(7*u));
  const breath=sin(t*2.8)*1.35;
  const track=pose('leap',0,.33,1.6,2.03);
  const yaw=(look*.58-.4)*(1-side)*(1-turn)*(1-track)+side*.98+turn*.96-.87*track;
  const low=rest*24+crouch*13+bow*15+play*14+sniff*9+sneeze*15-inhale*7+settle*4;
  const gaze=lookY*2-1+sniff*2+washPaw*2-2*rise;
  const nod=sin(3*t)*.04+soft*.24*sin(u*7)+.12*pat+.1*rise-.29*bow-.2*side-.24*lick+.25*sleepy
   +.31*curious*cos(4*u)+.23*inhale-.37*sneeze-.2*sniff+.06*step-.11*turn-.18*play;
  const doze=1-max(rest,bow*.86,soft,sleepy,sneeze,lick*.87);
  const blink=1-bell(t%4.37,2,2.084,2.12,2.215);
  const flick=bell(t%3.8,.08,.16,.17,.42)*.33+.25*curious*sin(15*u)+sniff*.17;
  const sway=sin(t*3.25)*.125+.13+rest*.32+.31*rise+.2*pat*sin(u*12)-.14*side+.15*step
   +.26*play*sin(u*12)+.15*soft*sin(u*9)+.16*sniff*sin(u*13);
  const pawUp=rise+pat+washPaw;
  const dy=-48*arc-3*turn-1.4*play;
  const bx=57-4*bow-4*turn,by=88+low*.51+breath*.34-trot;
  c.save();c.translate(0,dy);
  c.save();c.translate(68-28*turn,97+low*.22-14*bow-9*play-trot);
  c.scale(1-2*turn,1);
  tail(0,0,sway,.42*sin(t*3.25-.8));
  c.restore();
  at(bx,by,-.08-.27*bow-.13*play+.13*turn);
  oval(6-10*turn,1,25,26-low*.31,wash(-26,22,'#e09678','#fffaf1','#f5cfb5'),ink);
  oval(18-31*turn+step*4,7,13,14-low*.19,'#ffe8d6',ink);
  oval(15-37*turn+step*8,19-low*.42+trot-7*toeA,12,6,cream,ink);
  shape('M-24 -16 Q-32 -4 -24 6 L-24 1 L-15 13 L-14 6 L-6 12 L-7 6 L3 8 Q9 3 7 -20',cream);
  c.restore();
  const ax=31-18*bow-14*rest-22*rise+27*turn+step*8-9*play,ay=106-30*rise-10*toeA;
  paw(bx-17+22*turn,by-3,ax,ay,rise);
  at(45+21*turn,74+low*.75+breath*.4-trot,nod*.45);
  shape('M-19 0 Q0 8 19 -2 L18 5 Q-4 14 -20 6Z','#cf2514','#8f2417');
  oval(-2,10,5.4,5.6,wash(4,15,'#ffe484','#f49a00','#fffac1'),'#8c4c18');
  oval(-3,8,1.7,1.6,'white');c.restore();
  head(44-9*bow+4*side+3*soft*sin(9*u)+23*turn-8*rise-7*sniff-6*sneeze,
   53+low+breath-4*rise+3*soft-trot+sniff*3*sin(14*u)+lick*3,
   .105+nod+lookY*.08-.24*rest,yaw,gaze,doze*blink,max(rise,pat,soft*.65,lick,sleepy,sneeze),flick+.21*crouch+.46*rest);
  paw(bx+1+17*turn,by,51-18*bow-10*rest-19*pawUp+pat*9*sin(13*u)+turn*26-step*8+lick*8-8*play,
    106-33*rise-27*pat+pat*4*cos(13*u)-33*washPaw-12*lick-11*toeB,pawUp);
  c.restore();
  if(action==='sneeze'){
   const f=clamp((u-.78)/.57);
   for(let i=-1;i<=1;i++){
    at(30-48*f,75+i*(5+f*17),i*.4);c.globalAlpha=sin(f*PI);
    oval(0,0,5,1.8,'#fffbe5');c.restore();
   }
  }
  if(rest>.1){
   for(let i=0;i<2;i++){
    const a=(t*.72+i*.5)%1;
    at(77+17*a,45-28*a,-.16+.22*sin(t));c.globalAlpha=rest*sin(a*PI);
    shape('M-4 -4 L3 -4 L-4 4 L4 4',null,'#fdf4b3',2);c.restore();
   }
  }
  if(soft>0){
   for(let i=0;i<3;i++){
    const a=clamp((u-i*.18)/1.1);at(38+i*14,-33*a+12,(-1+i)*.22);
    c.globalAlpha=sin(PI*a);c.scale(.5+a*.53,.5+a*.53);
    shape('M0 6 Q-14 -4 -7 -8 Q-2 -10 0 -5 Q4 -12 9 -6 Q13 -1 0 6','#ff4939','#ffebac');c.restore()
   }
  }
  // The moth meets the leading paw near the apex, rests on the left,
  // then leads the fox home. Blended paths preserve motion at both ends.
  const lure=pose('leap',1.35,2.27,3.48,4.06);
  const mx=(-12+sin(2.5*t)*10+99*side)*(1-touch-lure)+touch*(10+5*settle)+lure*(117+sin(t*4)*9);
  const my=(20+13*cos(t*3.5)-10*side)*(1-touch)+touch*(dy+74+settle*5)-lure*6;
  if(touch>.5){
   const p=clamp((u-.7)/.58);
   for(let i=0;i<7;i++){
    const phi=i*2*PI/7;
    c.globalAlpha=sin(p*PI);oval(mx+cos(phi)*p*32,my+sin(phi)*p*32,1.4,3.2,'#fff0a5',phi)
   }
  }
  c.globalAlpha=1-.78*rest;
  moth(mx,my,t);
  for(let i=0;i<4;i++){
   const a=(t*1.5+i*.25)%1;c.globalAlpha=(1-a)*.85;
   oval(mx+8*sin(i*5+a),my+23*a,1.3,1.3,'#ffe880');
  }
  c.globalAlpha=1;
 }
 const lengths={leap:4.17,wave:1.95,nuzzle:1.91,stretch:2.27,look:2.2,groom:2.46,yawn:2.52,sniff:2.22,sneeze:1.55,listen:2.16,bow:2.47};
 const games=['wave','groom','nuzzle','sneeze','leap','bow','listen','sniff','stretch','look','yawn'];
 const autoMoves=['listen','sniff','leap','groom','stretch','yawn','wave','bow','look','sneeze','nuzzle'];
 let tick=0,last=0,start=-5,mode='',choice=0,rest=0,next=3.7,idle=0;
 let focusX=0,focusY=0,x=0,y=0,queued=null;
 function begin(key,manual=false){
  if(reduceInkMotion.matches)return;
  
  if(mode&&tick-start<lengths[mode]){
   if(manual||(!queued&&key==='leap'&&mode!=='leap'))queued=key;
   return
  }
  mode=key;start=tick;next=tick+lengths[key]+3.8;pet.dataset.pose=key
 }
 function animate(now){
  if(!pet.isConnected)return;
  requestAnimationFrame(animate);
  if(dlg.open||pet.closest('[hidden]')||document.hidden){last=now;return}
  if(reduceInkMotion.matches){if(last!==-1)draw(0,'',0,0,0,0);last=-1;return}
  const dt=last>0?min(.1,(now-last)/1000):0;last=now;tick+=dt;
  if(mode&&tick-start>lengths[mode]){
   pet.dataset.pose=mode==='yawn'?'sleep':'sit';mode='';
   if(queued){const q=queued;queued=null;begin(q)}
  }
  if(!mode&&tick>next)begin(autoMoves[idle++%autoMoves.length]);
  const sleeping=pet.dataset.pose==='sleep'&&tick<next-.85&&!mode;
  rest+=((sleeping?1:0)-rest)*(1-Math.exp(-dt*(sleeping?3:6)));
  x+=(focusX-x)*(1-Math.exp(-dt*6));y+=(focusY-y)*(1-Math.exp(-dt*6));
  draw(tick,mode,tick-start,x,y,rest);
 }
 main.querySelector('.moon-court').addEventListener('pointermove',e=>{
  const box=pet.getBoundingClientRect();
  focusX=Math.tanh((e.clientX-box.x-box.width*.46)/box.width);
  focusY=Math.tanh((e.clientY-box.y-box.height*.47)/box.height)
 });
 gate.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')begin('leap')});
 gate.addEventListener('focus',()=>{if(gate.matches(':focus-visible'))begin('leap')});
 pet.addEventListener('click',()=>begin(games[choice++%games.length],true));
 requestAnimationFrame(animate)
}

const lanes=['一','二','三','四','五'];
function laneHtml(r,l){
 const enemies=r.foes.filter(e=>e.lane===l);
 return '<button data-act="lane" data-lane="'+l+'" aria-label="第'+lanes[l]+'路 '+routeName(mapInfo(r.map),l)+'，'+enemies.length+'名敌人" aria-pressed="'+(l===r.lane)+'" class="lane '+(l===r.lane?'picked':'')+'"><strong>'+lanes[l]+'<small>'+routeName(mapInfo(r.map),l)+'</small></strong><span class="track">'+(r.wards[l]?'<span class="ward raised">'+fig(7)+'<sup>'+r.wards[l]+'重</sup></span>':'')+enemies.map((e,i)=>'<span id="enemy'+e.id+'" class="enemy gait-'+SPECIES[e.type][1]+' '+(e.boss?'boss':'')+(e.pos<=1.65?' danger':'')+(e.frost>0?' iced':'')+'" style="left:'+posPct(e)+'%;--lift:'+(i%2*4)+'px;--hp:'+Math.max(0,100*e.hp/e.max)+'%;--phase:'+(-.13*(e.id%7))+'s" title="'+e.name+' · '+e.hp+' 生命">'+fig(e.boss?84+mapInfo(r.map).realm:e.type)+'<b class="enemyhp">'+(e.boss?'魁 ':'')+e.hp+'</b><i></i></span>').join('')+'</span></button>'
}
function posPct(e){return Math.max(3,Math.min(94,14+14.3*e.pos))}
function hud(r){
 return '<div class="heart '+(r.hp<=3?'critical':'')+'"><span>阵心　<b>'+r.hp+'</b> / '+r.max+'</span><i style="--life:'+pct(r.hp,r.max)+'%"></i></div>'+[['真气',r.qi,'qi'],['护盾',r.shield,'guard'],['连击',r.streak,'chain']].map(([t,n,c])=>'<div class="counter '+c+'">'+t+' <b>'+n+'</b></div>').join('');
}

function lineDesc(r){
 const e=r.foes.filter(e=>e.lane===r.lane).sort((a,b)=>a.pos-b.pos)[0];
 return e?'<b class="range-tag '+(e.pos<=1.65?'urgent':'')+'">'+(e.pos<=1.65?'临阵':'锁敌')+'</b> <strong>'+e.name+'</strong>　生命 '+e.hp+'/'+e.max+'　·　距阵心 '+e.pos.toFixed(1)+' 格　·　'+(e.boss?LORD_SKILLS[e.trait]:SPECIES[e.type][4]?TRAITS[SPECIES[e.type][4]]:SPECIES[e.type][1]):'第'+lanes[r.lane]+'路暂无敌影';
}
function card(id){const w=WORDS[id],ex=EXAMPLE_BY_WORD[w[0]];return '<div class="lexcard"><b>'+esc(w[0])+'</b> <span>'+esc(w[2])+'</span><p>'+esc(w[1])+'</p><small>'+esc(w[5])+(w[3]?' · 六级标记词':' · 大纲基础词')+'</small>'+(ex?'<div class="usage">'+esc(ex[0])+'<small>'+esc(ex[1])+'</small></div>':'')+'</div>'}
function typeForm(id,label){return '<form id="'+id+'" class="options"><input class="spellinput" name="answer" aria-label="英文拼写" placeholder="输入英文拼写" required autocomplete="off" autocapitalize="off" spellcheck="false"><button class="ink">'+label+'</button></form>'}
function quiz(r){
 const id=r.ids[r.turn],w=WORDS[id],e=r.echo;
 if(e)return '<div class="echohead"><b>阵间回想</b><span>敌阵暂停</span></div><p class="prompt">回想两题前的词，写出它的英文。</p><h2 class="word">'+esc(WORDS[e.id][1])+'</h2>'+(e.result?'<b>'+(e.result==='hit'?'拼写正确':'记住这个写法')+'</b>'+card(e.id)+action('echoend','回到战斗','ink'):typeForm('echoform','核对')+action('echohint','再看释义','linkbtn'));
 if(r.state==='deploy')return '<div class="feedback '+(r.result.outcome==='miss'?'bad':'')+'"><b>'+r.result.text+'</b></div>'+card(id)+(r.gifts.length?'<div class="unlock">'+r.gifts.map(esc).join('<br>')+'</div>':'')+'<small class="muted">'+(r.fired?'术法已施放。':r.result.outcome==='hit'?'可选择一路施术，也可留存真气。':'本词将进入回想队列，可继续布阵。')+'</small>'+action('round-info',r.decision===undefined?'临阵抉择 · 战局回顾':'词义与战局回顾','quiet')+action('march',r.turn+1===r.ids.length?'推进并结算':'推进 · 下一回合','ink');
 const field=r.mode==='read'?0:1;
 return '<p class="prompt">'+(r.mode==='read'?'选出词义':r.mode==='reverse'?'根据释义选出英文':'凭记忆写出英文')+'</p><h2 class="word '+(field?'zhword':'')+'">'+esc(w[field])+'</h2>'+(r.mode==='spell'?typeForm('spellform','出剑'):'<div class="choices">'+r.options.map((i,j)=>action('answer','<b>0'+(j+1)+'</b> '+esc(WORDS[i][1-field]),'choice','data-id="'+i+'"')).join('')+'</div>')+action('hint','借灯看释义 · 计入重温','linkbtn')+'<div class="rules">答对 · 剑击 '+heroStats().attack+' 伤，真气 +2。<br>答错 · 敌影额外逼近，连击归零。<br>三连答对 · 触发全场追击。</div>';
}
function drawFight(){
 const r=data.run,m=mapInfo(r.map),h=heroStats(),a=MISSIONS[m.mission],idle=r.state!=='deploy'||r.fired;
 const modeTag=r.echo?'阵间回想':r.mode==='read'?'词义辨认':r.mode==='reverse'?'反向辨认':'独立拼写';
 const turnPct=pct(r.turn+(r.state==='deploy'?1:0),r.ids.length);
 const wordPanel='<aside class="paper word-panel" data-realm="'+m.realm+'" '+placeStyle(m)+'>'+
  '<div class="quiz-head"><i class="realm-crest" aria-hidden="true"></i>'+
  '<b class="realm-name">'+m.region[0]+'</b>'+
  '<span class="turn-count">'+(r.turn+1)+' / '+r.ids.length+'</span>'+
  '<span class="mode-pill">'+modeTag+'</span></div>'+
  '<div class="minibar quizbar"><i style="width:'+turnPct+'%"></i></div>'+quiz(r)+'</aside>';
 render('fight','<div class="topline battle-heading"><div><span class="kicker">'+m.region[0]+'　／　'+(r.kind==='campaign'?stageNames[r.stage]:'自修战斗')+'</span><h1>'+m.title+'</h1></div><div class="statset" id="hud">'+hud(r)+'</div></div><div class="fightgrid"><section class="front" ' +placeStyle(m)+'><div class="cut map-cut" '+placeStyle(m)+'><button class="scene-art" data-act="survey" aria-label="放大勘察本关全景"></button><span class="kicker">'+a[0]+'　／　'+a[3]+'</span><small>'+placeInfo(m).target+'</small>'+action('survey','勘察 · '+placeInfo(m).landmark,'survey-button')+'</div><div class="field '+(r.echo||r.state!=='ask'?'field-paused':'')+'" id="field" style="--ground:'+placeArt(m)+'"><div class="boardhead"><b>阵心　／　'+(r.echo?'回想暂停':r.state==='ask'?'敌影徐行':'布阵暂停')+'</b><span class="keepsake-tools">'+keepsakeButtons(r,m)+'</span>'+action('beasts','异兽志','linkbtn')+'</div><div class="range-axis" aria-hidden="true"><span>阵心</span><i></i><span>敌方来路</span></div><div class="lane-stack"><div id="lanes">'+lanes.map((_,l)=>laneHtml(r,l)).join('')+'</div><div id="fxlayer"></div></div></div><div id="foeline" class="foeline">'+lineDesc(r)+'</div><div class="boardfoot" id="notice">'+(r.notice||'<span class="lane-tip">点选一路锁敌。思考时敌影缓慢行进，作答后可施术一次。</span>')+'</div></section>'+wordPanel+'</div><section class="spellbar"><div class="between">'+action('roster',guises[m.realm][0]+' · 同行缘起 ›','see-heroes')+''+(r.turn||r.state==='deploy'?action('read-memory','战中插叙','linkbtn'):'')+'<small>施术目标 · 第'+lanes[r.lane]+'路</small></div><div class="spells">'+SPELLS.map(([id,name,cost],i)=>action('cast','<i aria-hidden="true" class="jade-icon icon-'+(i+6)+'">'+(i===1?guises[m.realm][1][0]:'')+'</i><span><b>'+(i===1?guises[m.realm][1]:name)+'</b><small>'+['每回合每重 '+(h.ward+(m.mission===4?1:0))+' 伤，最多两重',shortMove(m.realm,h.slash),'吸收 '+h.shield+' 点伤害'][i]+'</small></span><em>'+cost+' 真气</em>','spell','style="--a:'+guises[m.realm][2]+'" title="'+(i===1?moveDetail(m.realm,h.slash):name)+'" data-id="'+id+'" '+(idle||r.qi<cost?'disabled':''))).join('')+'</div></section>');
}
function result(){
 const r=data.run,m=mapInfo(r.map),p=progress(r.map),success=r.win,totalQ=r.turn+1,acc=pct(r.correct,totalQ);
 let title=data.ending?'终章 · 万名归还':r.award?['','一星 · 初探告捷','二星 · 旧名重现','三星 · 界碑归位'][r.award]:success?'守阵胜利':'阵线失守';
 let desc=r.award===3?'碑上的每个名字，都被你隔日独立唤回。':r.award===2?'词义和英文已经对应起来。下次跨日且间隔六小时后，可进行最后一轮无选项拼写。':r.award===1?(stageFor(m.id)===0?'首胜得一星！初探已覆盖 '+p.rows[0].length+'/'+m.ids.length+' 词。可先补探，也可前往下一站。':'界碑初次点亮。带上原词再来，两次温习各能点亮一颗星。'):r.kind==='campaign'&&success?'本轮新增 '+r.added+' 词。已通过的词会保留，尚缺的词可另开短局补齐。':success?'自修结果已写入词谱。':r.bossEscaped||r.foes.some(e=>e.boss)?'领主仍在阵前。下次集中剑击与本章专招对付它。':'阵心被突破。下次在敌影聚集的路上提前立阵。';
 const badges=[];
 if(success&&r.hp>=r.max)badges.push('无伤守阵');
 if(success&&r.ids.length>=4&&r.correct===r.ids.length&&!r.mistakes.length)badges.push('全对通关');
 if(r.award)badges.push(['','首通一星','二星升阶','三星归位'][r.award]);
 const earned=skillLedger(r),rewardHtml=earned.length
  ?'<div class="reward-box"><div class="kicker">本局领悟与成就奖励</div><ul>'+earned.map(g=>'<li>'+esc(g)+'</li>').join('')+'</ul>'+((r.unlockedAchievements&&r.unlockedAchievements.length)?action('achievements','查看成就与佩戴称号','quiet'):'')+'</div>':'';
 render('result','<section class="scene" '+placeStyle(m)+'>'+(showEnding(m,r))+'<div><span class="kicker">'+m.region[0]+'　／　'+m.title+'</span><h1>'+title+'</h1>'+(badges.length?'<div class="result-badges">'+badges.map(b=>'<span>'+b+'</span>').join('')+'</div>':'')+'</div></section><section class="narrative"><div>'+star(p.stars)+starTrackHtml(m,p)+'<h2>'+CHAPTERS[m.realm][0]+'</h2><blockquote>'+(success&&r.kind!=='campaign'?'沈砚把这次练习记在卷边，留到下次过关时再读。':endingLine(m,success))+'</blockquote>'+((r.kind==='campaign'&&success&&(m.id===MAP_COUNT-1||data.ending))?endingFilm():'')+recordedDecision(m,r.decision,success)+(success&&r.kind==='campaign'&&chapterLast(m)?'<p>'+FAREWELLS[m.realm]+'</p><p>'+CHAPTER_FRAMES[m.realm][1]+'</p>':'')+'<p>'+desc+'</p><div class="result-stats"><div><small>答对</small><b>'+r.correct+'/'+totalQ+'</b><em>'+acc+'%</em></div><div><small>击散异兽</small><b>'+r.kills+'</b><em>本局战果</em></div><div><small>剩余阵心</small><b>'+r.hp+'/'+r.max+'</b><em>'+(r.hp>=r.max?'无伤':'守阵')+'</em></div><div><small>当前功勋</small><b>'+meritScore()+'</b><em>'+meritRank().name.split(' · ')[0]+'</em></div></div>'+rewardHtml+(r.mistakes.length?'<div class="mistake-strip"><b>本局待重温：</b>'+[...new Set(r.mistakes)].map(i=>'<span>'+esc(WORDS[i][1])+'</span>').join('')+'</div>':'')+'</div><div class="options">'+memoryOfStudy(r)+(data.ending?action('finale','翻开终章 · 万名归还','gold'):'')+(p.stars<3?action('prep',p.stars===2&&!readyFor(m.id).length?'查看隔日终试安排':stageFor(m.id)===0?'继续本图初探':'回本图继续温习','gold','data-map="'+m.id+'"'):'')+(m.id+1<MAP_COUNT&&mapOpen(m.id+1)?action('prep','前往 '+mapInfo(m.id+1).title,'ink','data-map="'+(m.id+1)+'"'):'')+action('home','回主卷','quiet')+'</div></section>');up();
}
function resume(){closeModal();const r=data.run;if(!r)return home();if(r.state==='intro')intro();else if(r.state==='end')result();else drawFight()}
function resolve(outcome){
 const r=data.run,before=freezeBattle(r);if(!answer(r,outcome))return;resume();feedback(before,r,outcome);if(view==='fight'&&motionOn())fx(outcome==='hit'?r.streak%3===0?'combo':'hit':outcome==='miss'?'miss':'shield',r.lane);cue(r.state==='end'?'lose':outcome==='hint'?'hint':outcome==='miss'?'miss':r.streak%3===0?'combo':'hit');surfaceMemory(r);
}
function tick(t){
 const dt=lastFrame?Math.max(0,(t-lastFrame)/1000):0;lastFrame=t;
 const r=data.run;
 if(view==='lesson'&&!dlg.open&&!document.hidden){
  const beast=$('lesson-beast'),lesson=data.lesson;
  if(beast&&lesson.page>=2&&lesson.page<=3){
   lesson.approach=Math.max(0,(lesson.approach??100)-dt*2.8);
   beast.style.left=lesson.approach+'%';
  }
 }
 if(view==='fight'&&r&&r.state==='ask'&&!r.echo&&!dlg.open&&!document.hidden){
  allyClock(r,dt);const movingFoes=r.foes;
  const breached=advanceTime(r,dt);
  if(r.state==='end'){cue('lose');result()}
  else if(breached){respond({foes:[],hp:r.hp+1,shield:r.shield,lane:r.lane},r,'breach');
   $('lanes').innerHTML=lanes.map((_,i)=>laneHtml(r,i)).join('');
   $('hud').innerHTML=hud(r);if(motionOn())$('hud').querySelector('.heart')?.animate([{filter:'brightness(1.85)'},{filter:'brightness(1)'}],{duration:350});
   $('notice').textContent=r.notice;
   const breachedLanes=new Set(movingFoes.filter(e=>e.pos<=0).map(e=>e.lane));
   for(const lane of breachedLanes)fx('breach',lane);
   cue('breach');save();
  }
  else for(const e of r.foes){const el=$('enemy'+e.id);if(el){el.style.left=posPct(e)+'%';el.classList.toggle('danger',e.pos<=1.65);el.classList.toggle('iced',e.frost>0)}}
  if(Math.floor(t/220)!==Math.floor((t-dt*1000)/220)){
   if($('foeline'))$('foeline').innerHTML=lineDesc(r);
   updateBattleMusic();
  }
  if(t-lastSave>10000){save();lastSave=t}
 }requestAnimationFrame(tick);
}
function handle(b){
 const a=b.dataset.act,r=data.run,id=Number(b.dataset.map??data.focus);if(consoleAction(a,b))return;
 if(a==='show-sigil'){showAwakening(TASKS[Number(b.dataset.index)][0],true);return}
 if(a==='menu'){
  const expanded=b.getAttribute('aria-expanded')==='true';
  b.setAttribute('aria-expanded',String(!expanded));
  return;
 }
 document.querySelector('.menu-toggle')?.setAttribute('aria-expanded','false');
 if(['profile','atlas','back-court'].includes(a)){openCourtPanel(a);return}
 if(a==='choose-words'||a==='confirm-words'){
  const picking=a==='choose-words';
  main.classList.toggle('picking',picking);
  main.querySelector('.picker').hidden=!picking;
  if(picking){displayPicker();$('query').focus({preventScroll:true})}
  else fitScreen();
  return;
 }
 if(a==='round-info'){
  const word=r.echo?r.echo.id:r.ids[r.turn];
  modal('战局回顾',card(word)+decisionPanel(r,mapInfo(r.map))+memoryStrip(r,mapInfo(r.map)));
  return;
 }
 if(a==='read-memory'){showPassage(r);return}
 if(a==='turn-page'){turnPage(b,Number(b.dataset.delta));return}
 if(a==='music'){toggleMusic()}else if(a==='closemodal'){closeModal()}else if(a==='lesson'){lessonStart()}else if(a.startsWith('lesson-')){lessonAction(a,b)}else if(a==='home'){closeModal();home();up()}else if(a==='finale'){closeModal();finale()}else if(a==='tasks')tasks();else if(a==='achievements')achievements();else if(a==='achcat')achievements(b.dataset.cat);else if(a==='equiptitle'){data.title=b.dataset.title;save();achievements(achFilter);if(view==='home'){const profileOpen=document.body.classList.contains('in-ledger');home();if(profileOpen)openCourtPanel('profile')}}else if(a==='journal')journal();else if(a==='settings'||a==='source')source();else if(a==='book')book();else if(a==='beasts')bestiary();
 else if(a==='opening'){cue('page');modal('卷首 · 七扇白门',(dlg.dataset.folio==='journal'?'<span hidden class="from-journal"></span>':'')+OPENING.map(([t,p])=>'<h3>'+t+'</h3><p>'+p+'</p>').join(''))}
 else if(a==='decide'){takeDecision(r,b)}
 else if(a==='survey'){inspectPlace(r)}
 else if(a==='egg'){findEgg(r,Number(b.dataset.slot))}
 else if(a==='audio'||a==='soundtoggle'){data.muted=!data.muted;save();soundLabel();cue('hit');if(a==='audio')source()}
 else if(a==='realm'){realm=Number(b.dataset.realm);atlasMusicRealm=realm;showAtlas();fitScreen();syncScore()}else if(a==='atlasmission'){showAtlas(realmStats(realm).next.id);fitScreen()}else if(a==='map-site'){showAtlas(id);fitScreen()}else if(a==='world'){showAtlas();fitScreen()}else if(a==='resume'){resume();up()}
 else if(a==='prep')openPrep(id);else if(a==='dueprep')openPrep(id,'due');else if(a==='customprep')openPrep(id,'custom');
 else if(a==='confirmprep'&&preferredMap){prep(preferredMap.id,preferredMap.kind)}
 else if(a==='pickmode')prep(setup.id,b.dataset.kind);
 else if(a==='setamount'&&setup){setup.amount=Number(b.dataset.amount);if($('amount'))$('amount').value=setup.amount;document.querySelectorAll('.amount-pills button').forEach(el=>el.className=Number(el.dataset.amount)===setup.amount?'active':'quiet')}
 else if(a==='clearwords'){setup.picked.clear();displayPicker()}
 else if(a==='wordprev'||a==='wordnext'){setup.offset=Math.max(0,setup.offset+(a==='wordprev'?-WORD_PAGE:WORD_PAGE));displayPicker()}
 else if(a==='start')startSelected();else if(a==='storynext'&&r.state==='intro'){r.chapterPage=Math.min(storyPanels(mapInfo(r.map),r.ids.length).length-1,r.chapterPage+1);cue('page');save();intro()}
 else if(a==='enter'){enterRun(r);cue(r.foes.some(e=>e.boss)?'boss':'land'+mapInfo(r.map).realm);drawFight();up()}else if(a==='answer'){resolve(Number(b.dataset.id)===r.ids[r.turn]?'hit':'miss')}else if(a==='hint')resolve('hint');
 else if(a==='lane'&&view==='fight'){if(r.lane!==+b.dataset.lane)practise('step');r.lane=Number(b.dataset.lane);followLane(r);save();document.querySelectorAll('.lane').forEach(el=>{const on=Number(el.dataset.lane)===r.lane;el.classList.toggle('picked',on);el.setAttribute('aria-pressed',String(on))});$('foeline').innerHTML=lineDesc(r);document.querySelector('.spellbar .between small').textContent='施术目标 · 第'+lanes[r.lane]+'路'}
 else if(a==='echohint'){echoAnswer(r,null);drawFight()}else if(a==='echoend'&&r.echo?.result){r.echo=null;save();drawFight()}
 else if(a==='cast'){const skill=b.dataset.id,before=freezeBattle(r);if(cast(r,skill)){drawFight();feedback(before,r,skill);fx(skill,r.lane);cue(skill);letterSeal(r,skill);if(!spent(r,2))summonAlly(2,true)}else{$('notice').textContent='此路剑阵已满或没有可命中的敌人，可换一路施术。'}}
 else if(a==='march'){
  const wards=r.wards.map((n,i)=>n&&r.foes.some(e=>e.lane===i)?i:-1).filter(i=>i>=0);
  const before=memoryIndex(r),oldSerial=r.serial;
  const priorFrame=freezeBattle(r);if(march(r)){resume();feedback(priorFrame,r,'march');if(r.state==='end')cue(r.win?'win':'lose');else if(r.foes.some(e=>e.boss&&e.id>oldSerial))cue('boss');else if(r.echo)cue('echo');else if(memoryIndex(r)!==before)cue('memory');if(view==='fight')wards.forEach(i=>fx('pulse',i));if(window.innerWidth<680)up()}
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled)handle(b)});
document.addEventListener('input',e=>{if(view!=='prep')return;if(e.target.id==='query'){setup.query=e.target.value;setup.offset=0;displayPicker()}else if(e.target.id==='amount'){setup.amount=Number(e.target.value)}});
document.addEventListener('change',e=>{if(view!=='prep'||e.target.dataset.wordcheck===undefined)return;const id=Number(e.target.dataset.wordcheck);if(e.target.checked){if(setup.picked.size===40){e.target.checked=false;return}setup.picked.add(id)}else setup.picked.delete(id);$('pickstatus').textContent='候选 '+selectable().length+' 词 · 已指定 '+setup.picked.size+' 词';});
document.addEventListener('submit',e=>{if(e.target.id==='lesson-recall'){e.preventDefault();lessonRecall(e.target.elements.answer.value);return}if(!['spellform','echoform'].includes(e.target.id))return;e.preventDefault();const v=e.target.elements.answer.value.trim();if(!v)return;const r=data.run;if(e.target.id==='echoform'){echoAnswer(r,v);drawFight()}else resolve(matchesWord(r.ids[r.turn],v)?'hit':'miss')});

window.addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{lastFrame=performance.now();if(document.hidden)save()});
const consoleAdmin='../../../2026-12-04/files-mentioned-by-the-user-wordfront/outputs/游戏内容后台.html';
const crest='<svg viewBox="-32 -32 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><circle r="20" stroke-dasharray="26 5.416" transform="rotate(8)"/><path d="M0 -29L8 -8 29 0 8 8 0 29 -8 8 -29 0 -8 -8Z M-14 -14L-5 -12 M14 -14L5 -12 M14 14L5 12 M-14 14L-5 12"/><path d="M0 -15L4 -4 13 0 4 4 0 15 -4 4 -13 0 -4 -4Z" fill="currentColor"/></svg>';
function row(id,label,cls='',extra=''){return action(id,'<i>'+crest+'</i><span>'+label+'</span>','saga-row '+cls,extra)}
const rail=document.createElement('div');rail.id='keyrail';document.body.append(rail);
let padMode=false,returnMenu='',previousControl,activeMenu='',lastView='',padSnapshot=[],held=0,nextRepeat=0,uiAudio;
function hint(key,label,a){return '<button type="button" data-act="'+a+'" class="keytip"><kbd>'+key+'</kbd>'+label+'</button>'}
function tips(){
 document.body.classList.toggle('usepad',padMode);
 const lobby=view==='home'&&!document.body.classList.contains('in-ledger'),combat=view==='fight',txt=padMode?['十字键','A','B','Y','LB / RB','☰']:['↑ ↓','Enter','Esc','F','Q / E','Esc'];
 rail.innerHTML=lobby?hint(txt[0],'选择','tipnext')+hint(txt[1],'确认','tipok')+hint(txt[3],document.fullscreenElement?'窗口':'全屏','full'):
 combat?hint(txt[4],'换路','tiproute')+hint(padMode?'A':'1 2 3',data.run.state==='deploy'?'':'作答','tipanswer')+hint(txt[5],'暂停','pausegame'):
 hint(txt[2],['intro','lesson'].includes(view)?'暂停':'返回','backstep');
 if(combat&&(data.run.state==='deploy'||data.run.echo||data.run.mode==='spell'))rail.querySelector('[data-act=tipanswer]').outerHTML=hint(txt[1],'确认','tipok');
}
function stageScreen(){if(view==='result')paintRobe(main);if(view==='fight')drawHero(data.run);
 if(view==='intro')storyImage(); if(view==='prep')paintRobe(main);if(view==='home'){const title=main.querySelector('#profile .identity .kicker');title?.insertAdjacentHTML('beforeend',action('roster','十二行装 · 同行缘起 ›','see-heroes'))}
 if(view!=='fight'){actor=null;retireCutin();warFX.stop()}
 const bg=main.querySelector('.prepart,.storyshot,.front,.scene');
 main.style.setProperty('--vista',bg?(bg.style.getPropertyValue('--ground')||bg.style.getPropertyValue('--art')):'none');
 if(view==='prep'){
  main.querySelector('.prepart>div').prepend(main.querySelector('.topline .kicker'));
  main.querySelector('.prepart>div').append(main.querySelector('.star-track'));
  main.querySelector('#amount').max=Math.max(1,Math.min(40,selectable().length));
 }
 if(view==='home'){
  dressCourt();
 }
 if(view==='fight'){
  const bar=main.querySelector('.spellbar');
  main.querySelector('.front').append(bar);mountGuard(data.run);
  bar.querySelectorAll('.spell').forEach((el,i)=>el.dataset.hotkey='ZXC'[i]);
 }
 frameScene(view!==lastView);if(lastView&&view!==lastView&&motionOn())main.animate([{opacity:.15},{opacity:1}],{duration:355,easing:'ease-out'});
 lastView=view;
 queueMicrotask(screenFocus);
}
function isVisible(el){
 if(!el||!el.isConnected||el.disabled||!el.getClientRects().length||getComputedStyle(el).visibility==='hidden'||el.closest('[inert]'))return false;
 const sheet=el.closest('.sheet');if(sheet){let r=el.getBoundingClientRect(),s=sheet.getBoundingClientRect();if(r.left>=s.right||r.right<=s.left)return false}
 return true;
}
function controls(){return Array.from((dlg.open?db:main).querySelectorAll('button:not(:disabled),input,a[href],summary,video[controls]')).filter(isVisible)}
function mark(el){
 if(!isVisible(el))return;
 el.focus({preventScroll:true});
 if(el.closest('.word-panel,.picker,.prepgrid .paper,.system'))el.scrollIntoView({block:'nearest',inline:'nearest'});
}
function screenFocus(){
 tips();
 let list=controls(),sel=dlg.open?'.saga-row,.modal-actions .gold,[data-act=turn-page][data-delta="1"]':
 main.classList.contains('picking')?'#query':
 view==='home'?'.embark,.chosen,[data-act=back-court]':
 view==='prep'?'[data-act=start]':
 view==='fight'?'.choice,.spellinput,[data-act=march],[data-act=echoend]':
 view==='lesson'?'[data-act=lesson-lane],.gold,.lesson-choices button,.spellinput':'.gold';
 let el=list.find(b=>b.matches(sel));
 if(view==='home'&&!dlg.open)el=list.find(b=>b.matches('.chosen,.embark'))||el;
 if(dlg.open&&!activeMenu)el=list.find(b=>b.matches('.decision-option'))||el;
 mark(el||list[0]);
}
function chime(hit=false){
 if(data.muted||!navigator.userActivation?.hasBeenActive)return;
 try{uiAudio??=new AudioContext();const t=uiAudio.currentTime;
 for(const [f,g] of (hit?[[440,.037],[660,.026],[1320,.009]]:[[880,.016],[1760,.005]])){
  const o=uiAudio.createOscillator(),v=uiAudio.createGain();o.frequency.value=f;
  v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.008);
  v.gain.exponentialRampToValueAtTime(.0001,t+(hit?.43:.13));o.connect(v).connect(uiAudio.destination);o.start(t);o.stop(t+.46)
 }}catch{}
}
function overlay(kind,focus){
 if(!dlg.open)previousControl=document.activeElement;
 const library=kind==='library',pause=kind==='pausegame',r=data.run;
 activeMenu=kind;returnMenu='';
 let list=library?[['profile','沈砚 · 属性'],['journal','行卷录'],['book','归名词谱'+(dueIds().length?'　·　'+dueIds().length:'')],['tasks','修行'],['achievements','成就'],['backstep','返回']]:
 pause?[['backstep','继续游戏'],['book','归名词谱'],['journal','行卷录'],['achievements','成就'],['system','系统设置'],['home','保存并回主卷']]:
 [['full','全屏显示',document.fullscreenElement?'开':'关'],['music','背景音乐',data.musicOn===false?'关':scoreBlocked?'重试':'开'],['soundtoggle','游戏音效',data.muted?'关':'开'],['motion','镜头与特效',motionOn()?'开':'减弱'],['keys','操作指南'],['source','词库与战役设定'],['backstep','返回']];
 delete dlg.dataset.folio;clearArrival(dlg);dlg.classList.add('system');
 db.innerHTML='<div class="system-inner"><small>烬 海 残 卷　 /　'+(pause?'暂停':library?'手札':'系统')+'</small><h2>'+(pause?'战局暂歇':library?'修行手札':'系统设置')+'</h2>'+list.map(([id,label,v])=>row(id,label+(v?'<em>‹　'+v+'　›</em>':''))).join('')+'<div class="system-foot">'+(storageIssue?'临时存档 · 存储不可用':pause&&r&&view==='fight'?mapInfo(r.map).title+'　·　第 '+(r.turn+1)+' 回合':library?meritRank().name:'本机自动存档')+'</div></div>';
 if(!dlg.open)dlg.showModal();
 lastFrame=0;syncCourtFilms();syncScore();mark(db.querySelector('[data-act="'+focus+'"]')||db.querySelector('button'));
}
function backstep(){
 if(dlg.open&&db.querySelector('.from-journal')){journal();queueMicrotask(()=>mark(db.querySelector('[data-act=opening]')));return}
 if(dlg.open){
  if(returnMenu){let k=returnMenu;returnMenu='';overlay(k);return}
  if(activeMenu==='system'&&view!=='home'){overlay('pausegame','system');return}
  closeModal();return
 }
 if(main.classList.contains('picking')){main.querySelector('[data-act=confirm-words]').click();return}
 if(document.body.classList.contains('in-ledger')){
  if(main.querySelector('#atlas:not([hidden]) .pilgrimage')){showAtlas();screenFocus();return}
  const profile=!$('profile').hidden;openCourtPanel('back-court');
  queueMicrotask(()=>{mark(main.querySelector(profile?'.hero-profile':'[data-act=atlas]'))});return
 }
 if(['fight','intro','lesson'].includes(view)){save();overlay('pausegame');return}
 if(view!=='home')home();else overlay('system');
}
function consoleAction(a,b){if(a==='pose'){changePose(b.dataset.pose);return true}if(a==='roster'||a==='turn-guise'){openRoster(a==='roster'?realmChapter():Number(b.dataset.i));return true}if(a==='yan'){b.greet?.();return true;}
 if(a==='call-ally'){summonAlly(+b.dataset.ally);return true}if(a==='greet'){greetAlly(b);return true}
 if(a==='motion'){data.quietFx=!data.quietFx;save();activateMotion();overlay('system','motion');return true}if(a==='full'){
  const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
  p?.catch(()=>{const f=db.querySelector('.system-foot');if(f)f.textContent='请用 F11 切换全屏'});return true
 }
 if(a==='tipnext'){moveFocus(0,1);return true}
 if(a==='tipok'){confirmControl();return true}
 if(a==='tiproute'){laneStep(1);return true}
 if(a==='tipanswer'){mark(main.querySelector('.choice'));return true}
 if(['system','pausegame','library'].includes(a)){overlay(a);return true}
 if(a==='backstep'||a==='closemodal'){backstep();return true}
 if(activeMenu&&dlg.open){
  if(a==='soundtoggle'||a==='music'){
   if(a==='music')toggleMusic();else {data.muted=!data.muted;save();soundLabel();chime(true)}
   overlay('system',a);return true
  }
  if(a==='home'||a==='profile'){save();returnMenu='';activeMenu='';closeModal()}
  else{ returnMenu=activeMenu;activeMenu='';dlg.classList.remove('system') }
 }
 if(a==='keys'){
  modal('操作指南','<h3>菜单与剧情</h3><p>方向键或手柄十字键选择，Enter 或 A 确认。Esc 或 B 返回。F 或 Y 切换全屏。</p><h3>同行助阵</h3><p>每局每人可助阵一次，点击头像或按 4–7 提前召唤。照川入阵时护阵，知微在思考 12 秒后助读，绛璃在首次施术后凝气，丹凰在敌影达到三名时出击。回想时暂停助阵。</p><h3>守阵</h3><p>Q / E 或 LB / RB 切换路线，数字 1、2、3 快速选择答案。答对会攻击该路最前方的敌人，连续答对三次可追击全场。</p><p>作答后按 Z、X、C 施术，每回合可施术一次。选中「推进」进入下回合。拼写请使用键盘输入。</p><p>战斗中按 Esc 或手柄菜单键暂停。方向键选择，Enter 确认，手柄也可用 X 推进回合。</p><p><a href="'+consoleAdmin+'">游戏内容后台</a></p>');return true
 }
 if(['map-site','realm','atlasmission','world','confirm-words','choose-words'].includes(a))queueMicrotask(screenFocus);
 if(a==='pickmode')queueMicrotask(()=>mark(main.querySelector('.modetabs .active')));
 if(a==='turn-page')queueMicrotask(()=>{const option=controls().find(el=>el.matches('.decision-option'));if(option)mark(option);else if(b.disabled)mark(b.parentNode.querySelector('button:enabled'))});
 return false;
}
dlg.addEventListener('cancel',e=>{e.preventDefault();backstep()});
dlg.addEventListener('close',()=>{
 if(dlg.open)return;dlg.classList.remove('system','roster-book','ascent');activeMenu=returnMenu='';lastFrame=0;
 if(isVisible(previousControl))mark(previousControl);else if(!isVisible(document.activeElement)||document.activeElement===document.body)screenFocus();
 previousControl=null;
});
document.addEventListener('fullscreenchange',()=>{tips();if(activeMenu==='system')overlay('system','full')});
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return;
 if(padMode){padMode=false;tips()}
 const b=e.target.closest('.saga-row,.choice');
 if(b&&b!==document.activeElement&&(!dlg.open||dlg.contains(b))){mark(b);chime()}
});
document.addEventListener('pointerdown',e=>{
 if(e.target.closest('#keyrail')||(document.activeElement?.matches('.saga-row')&&!e.target.closest('button,input,a,summary')))e.preventDefault()
});
document.addEventListener('click',e=>{if(e.target.closest('.saga-row,.lobby-shortcut,.lobby-story button,.embark,[data-act=start]'))chime(true)},true);
function confirmControl(){
 let b=document.activeElement;
 if(!controls().includes(b)){screenFocus();b=document.activeElement}
 if(!b||!controls().includes(b))return;
 if(b.tagName==='VIDEO'){if(b.paused)b.play().catch(()=>{});else b.pause();return}
 if(b.tagName==='INPUT'&&b.form)b.form.requestSubmit();
 else if(b.id==='amount')mark(main.querySelector('[data-act=start]'));
 else if(b.id==='query')mark(main.querySelector('.wordchecks input')||main.querySelector('[data-act=confirm-words]'));
 else b.click();
}
function moveFocus(dx,dy){if(dlg.open&&dlg.classList.contains('roster-book')&&dx&&document.activeElement?.dataset.act==='pose'){const opts=available(bookIndex),k=opts[(opts.indexOf(document.activeElement.dataset.pose)+dx+opts.length)%opts.length];changePose(k);mark(db.querySelector('[data-pose="'+k+'"]'));return}if(dlg.open&&dlg.classList.contains('roster-book')&&dx){openRoster((bookIndex+dx+16)%16);return}
 let list=controls(),b=document.activeElement;if(!list.length)return;
 if(!list.includes(b)){screenFocus();return}if(!dlg.open&&b.closest('.moon-court')&&lobbyMove(b,dx,dy))return;
 if(b.classList.contains('saga-row')){
  if(dx&&['full','music','soundtoggle','motion'].includes(b.dataset.act)){b.click();return}
  mark(list[(list.indexOf(b)+(dy||dx)+list.length)%list.length]);chime();return
 }
 if(b.id==='amount'&&dx){if(dx<0)b.stepDown();else b.stepUp();b.dispatchEvent(new Event('input',{bubbles:true}));return}
 if(dy&&b.matches('.choice')&&b.parentElement.children.length>1){
  const next=dy===1?b.nextElementSibling:b.previousElementSibling;if(next){mark(next);chime();return}
 }
 const center=el=>{let r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
 const [x,y]=center(b);let min=Infinity,next;
 for(const el of list){
  const [u,v]=center(el),along=(u-x)*dx+(v-y)*dy,across=Math.abs((u-x)*dy+(v-y)*dx);
  if(along<3)continue;const cost=along+across*1.9+across*across/along*.4;
  if(cost<min){min=cost;next=el}
 }
 if(!next)next=list[(list.indexOf(b)+(dy||dx)+list.length)%list.length];
 mark(next);chime()
}
function laneStep(delta){if(view==='fight'&&!dlg.open){main.querySelector('[data-lane="'+((data.run.lane+delta+5)%5)+'"]')?.click();chime()}}
function command(key){
 if(['Escape','Backspace'].includes(key)){backstep();return true}
 if(key==='f'){consoleAction('full');return true}
 if(key==='Enter'||key===' '){confirmControl();return true}
 const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[key];if(dir){moveFocus(...dir);return true}
 if(!dlg.open&&view==='fight'){
  if(/^[4567]$/.test(key)){summonAlly(+key-4);return true}
  if(key==='q'||key==='e'){laneStep(key==='q'?-1:1);return true}
  if('123'.includes(key)){main.querySelectorAll('.choice')[+key-1]?.click();return true}
  if('zxc'.includes(key)){main.querySelectorAll('.spell')['zxc'.indexOf(key)]?.click();return true}
  if(key==='march'){main.querySelector('[data-act=march]')?.click();return true}
 }
 return false
}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
 if(padMode){padMode=false;tips()}
 const input=e.target.tagName==='INPUT';
 if(input&&e.key!=='Escape'&&!['ArrowUp','ArrowDown'].includes(e.key)&&!(e.target.id==='amount'&&e.key.startsWith('Arrow'))&&!(e.target.type==='checkbox'&&e.key.startsWith('Arrow'))&&!(e.key==='Enter'&&!e.target.form))return;
 let k=e.key.length===1?e.key.toLowerCase():e.key;
 if(e.repeat&&!k.startsWith('Arrow')){if(['Enter',' '].includes(k))e.preventDefault();return}
 if(command(k)){e.preventDefault();e.stopImmediatePropagation()}
},true);
function padPoll(t){
 requestAnimationFrame(padPoll);
 if(document.hidden||!navigator.getGamepads)return;
 const p=Array.from(navigator.getGamepads()).find(Boolean);if(!p){padSnapshot=[];if(padMode){padMode=false;tips()}return}
 const pressed=p.buttons.map(b=>b.pressed);pressed[12]||=p.axes[1]<-.6;pressed[13]||=p.axes[1]>.6;pressed[14]||=p.axes[0]<-.6;pressed[15]||=p.axes[0]>.6;
 for(const [idx,key] of [[0,'Enter'],[1,'Escape'],[2,'march'],[3,'f'],[4,'q'],[5,'e'],[9,'Escape'],[12,'ArrowUp'],[13,'ArrowDown'],[14,'ArrowLeft'],[15,'ArrowRight']]){
  if(pressed[idx]&&(!padSnapshot[idx]||idx>=12&&held===idx&&t>nextRepeat)){
   held=idx;nextRepeat=t+(padSnapshot[idx]?155:415);
   if(!padMode){padMode=true;tips()}command(key);break
  }
 }
 padSnapshot=pressed
}
requestAnimationFrame(padPoll);

// Handheld and desktop share the same focus graph and feedback events.
function motionOn(){return !reduceInkMotion.matches&&!data.quietFx}
function activateMotion(){document.body.classList.toggle('calm',!motionOn())}
reduceInkMotion.addEventListener('change',activateMotion);
const lacquerIcon=(p)=>'<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const musicNote=lacquerIcon('<path d="M12 22V8L25 5V19M12 12L25 9"/><ellipse cx="8" cy="23" rx="4" ry="3" fill="currentColor"/><ellipse cx="21" cy="20" rx="4" ry="3" fill="currentColor"/>');
const fullGlyph=lacquerIcon('<path d="M5 12V6H12 M20 6H27V12 M27 20V26H20 M12 26H5V20 M11 16H21M16 11V21"/>');
const cog=fitSettingsDial();
function dressCourt(){
 main.querySelector(".embark").insertAdjacentHTML("afterbegin","<svg class=\"tide\" viewBox=\"0 0 400 128\" preserveAspectRatio=\"none\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<defs>\n <linearGradient id=\"tGold\" x1=\"0\" y1=\"0\" x2=\".24\" y2=\"1\">\n  <stop stop-color=\"#fffde5\"/><stop offset=\".09\" stop-color=\"#ffcd57\"/><stop offset=\".24\" stop-color=\"#a9450b\"/><stop offset=\".44\" stop-color=\"#ffce58\"/><stop offset=\".52\" stop-color=\"#fffece\"/><stop offset=\".69\" stop-color=\"#da7210\"/><stop offset=\".82\" stop-color=\"#ffed92\"/><stop offset=\"1\" stop-color=\"#bf600c\"/>\n </linearGradient>\n <linearGradient id=\"tKoi\" x1=\".15\" y1=\"0\" x2=\".64\" y2=\".74\">\n  <stop stop-color=\"#c2350a\"/><stop offset=\".29\" stop-color=\"#ff8913\"/><stop offset=\".45\" stop-color=\"#fff184\"/><stop offset=\".55\" stop-color=\"#fffddd\"/><stop offset=\".71\" stop-color=\"#ffbc3b\"/><stop offset=\".86\" stop-color=\"#e75706\"/><stop offset=\"1\" stop-color=\"#ec7c14\"/>\n </linearGradient>\n <linearGradient id=\"tSilk\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\".55\">\n  <stop stop-color=\"#ffffbc\"/><stop offset=\".19\" stop-color=\"#ffa511\"/><stop offset=\".48\" stop-color=\"#f85f0a\"/><stop offset=\".76\" stop-color=\"#fec14e\"/><stop offset=\"1\" stop-color=\"#fffad3\"/>\n </linearGradient>\n <radialGradient id=\"tRed\" cx=\".49\" cy=\".57\" r=\".56\">\n  <stop stop-color=\"#d04213\"/><stop offset=\".54\" stop-color=\"#a6210d\"/><stop offset=\".82\" stop-color=\"#600e09\"/><stop offset=\"1\" stop-color=\"#30080a\"/>\n </radialGradient>\n <radialGradient id=\"tFire\"><stop stop-color=\"#fffb9e\"/><stop offset=\".26\" stop-color=\"#ffb717\" stop-opacity=\".78\"/><stop offset=\"1\" stop-color=\"#ff7400\" stop-opacity=\"0\"/></radialGradient>\n <path id=\"tRim\" pathLength=\"1000\" d=\"M200 9C230 19 313 -2 353 16C367 21 367 37 383 41Q379 55 395 64Q379 73 383 87C367 91 367 107 353 112C313 130 230 109 200 119C170 109 87 130 47 112C33 107 33 91 17 87Q21 73 5 64Q21 55 17 41C33 37 33 21 47 16C87 -2 170 19 200 9Z\"/>\n <path id=\"tCloud\" d=\"M-4 0Q5 -4 12 -1C35 7 33 -11 46 -8C55 -6 50 3 44 0C41 -2 45 -5 46 -3M14 -3C5 -7 15 -17 23 -9C25 -25 54 -26 52 -12C51 -5 40 -8 43 -14C44 -16 49 -14 47 -12M26 -5C23 -14 37 -22 41 -15M0 6C37 16 33 -3 59 1Q72 3 87 -6M32 8Q40 1 51 4T74 4\"/>\n <g id=\"tLeaf\"><path d=\"M0 0Q7 -14 22 -9Q14 -9 11 -3Q7 1 0 0\" fill=\"url(#tGold)\" stroke=\"#ffe38c\" stroke-width=\".65\"/><path d=\"M0 0Q5 -5 13 -8\" stroke=\"#974414\" stroke-width=\".7\"/></g>\n <g id=\"tStar\"><circle r=\"19\" fill=\"url(#tFire)\"/><path d=\"M0 -13Q1 -1 10 0Q1 1 0 13Q-1 1 -10 0Q-1 -1 0 -13\" fill=\"#ffffdc\"/></g>\n</defs>\n<g class=\"t-aura\"><ellipse cx=\"200\" cy=\"64\" rx=\"239\" ry=\"91\" fill=\"url(#tFire)\"/></g>\n<!-- back -->\n<g id=\"t-back\">\n <path d=\"M140 22C92 -19 52 41 12 23Q-2 16 6 3Q9 27 50 13C104 -6 116 -1 140 22\" fill=\"url(#tGold)\" stroke=\"#ffdb73\"/>\n <path d=\"M-31 75C38 114 13 -1 100 2Q131 3 167 24M-20 56Q2 80 39 47\" stroke=\"#ffce51\" stroke-width=\"1.5\"/>\n <use href=\"#tLeaf\" transform=\"translate(37 23) rotate(-161)\"/><use href=\"#tLeaf\" transform=\"translate(50 17) rotate(-118) scale(.8)\"/>\n</g><use href=\"#t-back\" transform=\"rotate(180 200 64)\"/>\n<use href=\"#tRim\" fill=\"#430b04\" stroke=\"#43120b\" stroke-width=\"10\"/>\n<use href=\"#tRim\" fill=\"url(#tRed)\" stroke=\"url(#tGold)\" stroke-width=\"6\"/>\n<use href=\"#tRim\" stroke=\"#ffffae\" stroke-width=\"1.1\"/>\n<use href=\"#tRim\" stroke=\"#ffce58\" transform=\"translate(10 7) scale(.95 .89)\" stroke-width=\"1.2\"/>\n<g id=\"t-scroll\">\n <g stroke=\"#ffb347\" opacity=\".32\" stroke-width=\"1.2\"><use href=\"#tCloud\" transform=\"translate(44 53) scale(1.05)\"/><use href=\"#tCloud\" transform=\"translate(154 95) scale(-1 .98)\"/><use href=\"#tCloud\" transform=\"translate(42 78) scale(.73)\"/></g>\n <path d=\"M43 78Q70 37 114 34C89 34 84 65 60 60C50 58 49 43 59 43C67 43 66 52 61 51\" stroke=\"#ee8837\" stroke-width=\"1.3\"/>\n <path d=\"M99 15C120 37 166 4 200 20C169 10 120 44 99 15\" fill=\"url(#tGold)\"/>\n <path d=\"M125 25C147 32 167 15 183 21M129 105Q159 118 187 104\" stroke=\"#fdb858\"/>\n <path d=\"M200 3L217 14L200 24L183 14Z\" fill=\"#5a190d\" stroke=\"url(#tGold)\" stroke-width=\"2\"/>\n <path d=\"M200 8L208 14L200 19L192 14Z\" fill=\"#ffe890\"/>\n</g><use href=\"#t-scroll\" transform=\"rotate(180 200 64)\"/>\n<g class=\"t-current\"><use href=\"#tRim\" stroke=\"#ff9810\" stroke-width=\"5\" stroke-dasharray=\"93 407\" opacity=\".86\"/><use href=\"#tRim\" stroke=\"#ffffee\" stroke-width=\"3.4\" stroke-dasharray=\"0 48 45 407\"/></g>\n<g class=\"t-current\"><use href=\"#tRim\" stroke=\"#fffedd\" stroke-width=\"7\" stroke-dasharray=\"0 90 1 409\"/></g><!-- front -->\n<g transform=\"translate(0 20) scale(.79 .87)\">\n <path d=\"M6 24C-26 72 36 141 98 103S158 136 200 114Q182 130 151 113C109 88 101 127 62 123C5 117 -16 56 6 24\" fill=\"url(#tGold)\" stroke=\"#ffda67\" stroke-width=\"1\"/>\n <path d=\"M6 24C-26 72 36 141 98 103S158 136 200 114\" stroke=\"#fff4ad\" stroke-width=\"1.5\"/>\n <path d=\"M-20 57C2 121 69 60 102 99S146 131 156 127C175 119 162 98 150 106C143 111 151 118 154 113\" stroke=\"#58170b\" stroke-width=\"4.7\"/>\n <path d=\"M-20 57C2 121 69 60 102 99S146 131 156 127C175 119 162 98 150 106C143 111 151 118 154 113\" stroke=\"url(#tGold)\" stroke-width=\"2.8\"/>\n <g class=\"t-leaves\"><use href=\"#tLeaf\" transform=\"translate(102 101) rotate(-9) scale(1.2)\"/><use href=\"#tLeaf\" transform=\"translate(114 114) rotate(68) scale(.95)\"/><use href=\"#tLeaf\" transform=\"translate(98 94) rotate(-88) scale(.85)\"/><use href=\"#tLeaf\" transform=\"translate(80 87) rotate(-24) scale(.74)\"/></g>\n <use href=\"#tLeaf\" transform=\"translate(60 120) rotate(196)\"/><use href=\"#tLeaf\" transform=\"translate(58 120) rotate(63) scale(.82)\"/>\n <path d=\"M33 90C20 108 3 107 0 91C-2 80 14 78 14 88Q13 95 7 90M72 111Q86 134 126 122\" stroke=\"#ffd869\" stroke-width=\"1.5\"/>\n</g><g class=\"t-flip\" transform=\"rotate(180 200 64)\"><g transform=\"translate(0 20) scale(.79 .87)\">\n <path d=\"M6 24C-26 72 36 141 98 103S158 136 200 114Q182 130 151 113C109 88 101 127 62 123C5 117 -16 56 6 24\" fill=\"url(#tGold)\" stroke=\"#ffda67\" stroke-width=\"1\"/>\n <path d=\"M6 24C-26 72 36 141 98 103S158 136 200 114\" stroke=\"#fff4ad\" stroke-width=\"1.5\"/>\n <path d=\"M-20 57C2 121 69 60 102 99S146 131 156 127C175 119 162 98 150 106C143 111 151 118 154 113\" stroke=\"#58170b\" stroke-width=\"4.7\"/>\n <path d=\"M-20 57C2 121 69 60 102 99S146 131 156 127C175 119 162 98 150 106C143 111 151 118 154 113\" stroke=\"url(#tGold)\" stroke-width=\"2.8\"/>\n <g class=\"t-leaves\"><use href=\"#tLeaf\" transform=\"translate(102 101) rotate(-9) scale(1.2)\"/><use href=\"#tLeaf\" transform=\"translate(114 114) rotate(68) scale(.95)\"/><use href=\"#tLeaf\" transform=\"translate(98 94) rotate(-88) scale(.85)\"/><use href=\"#tLeaf\" transform=\"translate(80 87) rotate(-24) scale(.74)\"/></g>\n <use href=\"#tLeaf\" transform=\"translate(60 120) rotate(196)\"/><use href=\"#tLeaf\" transform=\"translate(58 120) rotate(63) scale(.82)\"/>\n <path d=\"M33 90C20 108 3 107 0 91C-2 80 14 78 14 88Q13 95 7 90M72 111Q86 134 126 122\" stroke=\"#ffd869\" stroke-width=\"1.5\"/>\n</g></g>\n<!-- fish -->\n<g class=\"t-swim\">\n <g class=\"t-tail\" stroke=\"#ffec92\" stroke-width=\"1.3\">\n  <path d=\"M29 71C33 109 -8 123 -24 90C8 110 1 59 29 71Z\" fill=\"url(#tSilk)\"/>\n  <path d=\"M24 68C42 105 75 73 91 107C65 92 55 121 34 99Q26 90 24 68Z\" fill=\"url(#tSilk)\"/>\n  <path d=\"M26 76C49 129 78 88 108 117Q82 103 64 111Q34 119 26 76Z\" fill=\"url(#tGold)\"/>\n  <path d=\"M24 74Q9 108 -12 98M23 77Q9 105 -4 105M29 79C46 106 64 84 81 99M30 82Q43 101 66 98M31 82Q47 107 63 101M26 74Q39 121 64 118\"/>\n </g>\n <path d=\"M58 21C35 20 27 -13 -10 11Q5 11 9 17L-1 18Q8 40 24 46\" fill=\"url(#tSilk)\" stroke=\"#fff3a6\" stroke-width=\"1.7\"/>\n <path d=\"M45 23Q21 6 2 8M39 25Q19 13 9 12M25 34Q9 33 5 21M24 29L5 20\" stroke=\"#ffec92\"/>\n <path d=\"M27 79C-8 47 10 9 55 13Q68 13 79 22Q64 44 40 43C22 45 17 62 27 79Z\" fill=\"url(#tKoi)\" stroke=\"#863611\" stroke-width=\"3\"/>\n <path d=\"M27 79C-8 47 10 9 55 13Q68 13 79 22Q64 44 40 43C22 45 17 62 27 79Z\" stroke=\"#fff8bf\" stroke-width=\"1.8\"/>\n <path d=\"M20 70Q-2 22 56 17Q36 21 23 44Q15 53 20 70\" fill=\"#f36b0a\"/>\n <g stroke=\"#fff5b8\" stroke-width=\"1.55\">\n  <path d=\"M41 16Q32 22 42 27Q33 35 45 42M31 18Q24 26 33 29Q26 38 36 42M22 24Q16 32 25 33Q19 41 29 42M14 31Q10 40 18 40Q15 47 22 49M10 44Q13 49 16 47Q16 52 19 54\"/>\n  <path d=\"M41 27L33 29L25 33L18 40L16 47M23 75Q-10 23 49 14\"/>\n </g>\n <path d=\"M57 14Q39 23 55 39Q42 39 38 29Q40 16 57 14\" fill=\"#ef6911\"/>\n <path d=\"M57 14Q39 23 55 39M43 20Q35 34 52 40M66 26L78 23Q91 31 104 17M75 27Q80 38 96 30\" stroke=\"#fff9bc\" stroke-width=\"1.45\"/>\n <circle cx=\"62\" cy=\"22\" r=\"4.7\" fill=\"#481908\" stroke=\"#fff3b7\" stroke-width=\"2\"/><circle cx=\"63\" cy=\"21\" r=\"1.4\" fill=\"white\"/>\n <g class=\"t-fin\">\n  <path d=\"M49 35C72 43 55 68 77 75Q37 73 43 42Q44 36 49 35\" fill=\"url(#tSilk)\" stroke=\"#fff0a3\" stroke-width=\"1.6\"/>\n  <path d=\"M48 39Q46 64 65 71M50 39Q52 64 67 71M52 40Q57 45 59 59M45 50Q46 61 53 64\" stroke=\"#fff3a3\"/>\n </g>\n</g><g class=\"t-flip\" transform=\"rotate(180 200 64)\"><g class=\"t-swim\">\n <g class=\"t-tail\" stroke=\"#ffec92\" stroke-width=\"1.3\">\n  <path d=\"M29 71C33 109 -8 123 -24 90C8 110 1 59 29 71Z\" fill=\"url(#tSilk)\"/>\n  <path d=\"M24 68C42 105 75 73 91 107C65 92 55 121 34 99Q26 90 24 68Z\" fill=\"url(#tSilk)\"/>\n  <path d=\"M26 76C49 129 78 88 108 117Q82 103 64 111Q34 119 26 76Z\" fill=\"url(#tGold)\"/>\n  <path d=\"M24 74Q9 108 -12 98M23 77Q9 105 -4 105M29 79C46 106 64 84 81 99M30 82Q43 101 66 98M31 82Q47 107 63 101M26 74Q39 121 64 118\"/>\n </g>\n <path d=\"M58 21C35 20 27 -13 -10 11Q5 11 9 17L-1 18Q8 40 24 46\" fill=\"url(#tSilk)\" stroke=\"#fff3a6\" stroke-width=\"1.7\"/>\n <path d=\"M45 23Q21 6 2 8M39 25Q19 13 9 12M25 34Q9 33 5 21M24 29L5 20\" stroke=\"#ffec92\"/>\n <path d=\"M27 79C-8 47 10 9 55 13Q68 13 79 22Q64 44 40 43C22 45 17 62 27 79Z\" fill=\"url(#tKoi)\" stroke=\"#863611\" stroke-width=\"3\"/>\n <path d=\"M27 79C-8 47 10 9 55 13Q68 13 79 22Q64 44 40 43C22 45 17 62 27 79Z\" stroke=\"#fff8bf\" stroke-width=\"1.8\"/>\n <path d=\"M20 70Q-2 22 56 17Q36 21 23 44Q15 53 20 70\" fill=\"#f36b0a\"/>\n <g stroke=\"#fff5b8\" stroke-width=\"1.55\">\n  <path d=\"M41 16Q32 22 42 27Q33 35 45 42M31 18Q24 26 33 29Q26 38 36 42M22 24Q16 32 25 33Q19 41 29 42M14 31Q10 40 18 40Q15 47 22 49M10 44Q13 49 16 47Q16 52 19 54\"/>\n  <path d=\"M41 27L33 29L25 33L18 40L16 47M23 75Q-10 23 49 14\"/>\n </g>\n <path d=\"M57 14Q39 23 55 39Q42 39 38 29Q40 16 57 14\" fill=\"#ef6911\"/>\n <path d=\"M57 14Q39 23 55 39M43 20Q35 34 52 40M66 26L78 23Q91 31 104 17M75 27Q80 38 96 30\" stroke=\"#fff9bc\" stroke-width=\"1.45\"/>\n <circle cx=\"62\" cy=\"22\" r=\"4.7\" fill=\"#481908\" stroke=\"#fff3b7\" stroke-width=\"2\"/><circle cx=\"63\" cy=\"21\" r=\"1.4\" fill=\"white\"/>\n <g class=\"t-fin\">\n  <path d=\"M49 35C72 43 55 68 77 75Q37 73 43 42Q44 36 49 35\" fill=\"url(#tSilk)\" stroke=\"#fff0a3\" stroke-width=\"1.6\"/>\n  <path d=\"M48 39Q46 64 65 71M50 39Q52 64 67 71M52 40Q57 45 59 59M45 50Q46 61 53 64\" stroke=\"#fff3a3\"/>\n </g>\n</g></g>\n<g class=\"t-halo\"><use href=\"#tRim\" stroke=\"#fffbb0\" stroke-width=\"1.7\"/></g><g transform=\"translate(93 19) scale(1)\"><g class=\"t-glint\" style=\"animation-delay:-0s\"><use href=\"#tStar\"/></g></g><g transform=\"translate(197 13) scale(0.9)\"><g class=\"t-glint\" style=\"animation-delay:-0.97s\"><use href=\"#tStar\"/></g></g><g transform=\"translate(337 18) scale(0.72)\"><g class=\"t-glint\" style=\"animation-delay:-1.94s\"><use href=\"#tStar\"/></g></g><g transform=\"translate(373 81) scale(0.8)\"><g class=\"t-glint\" style=\"animation-delay:-2.91s\"><use href=\"#tStar\"/></g></g><g transform=\"translate(269 112) scale(1.04)\"><g class=\"t-glint\" style=\"animation-delay:-3.88s\"><use href=\"#tStar\"/></g></g><g transform=\"translate(156 112) scale(0.83)\"><g class=\"t-glint\" style=\"animation-delay:-4.85s\"><use href=\"#tStar\"/></g></g><g transform=\"translate(29 59) scale(0.85)\"><g class=\"t-glint\" style=\"animation-delay:-5.82s\"><use href=\"#tStar\"/></g></g><g transform=\"translate(86 104) scale(0.62)\"><g class=\"t-glint\" style=\"animation-delay:-6.79s\"><use href=\"#tStar\"/></g></g><g transform=\"translate(-10 112)\"><circle r=\"0.95\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-0.00s\"/></g><g transform=\"translate(73 16)\"><circle r=\"1.26\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-0.77s\"/></g><g transform=\"translate(156 114)\"><circle r=\"1.5699999999999998\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-1.54s\"/></g><g transform=\"translate(239 18)\"><circle r=\"1.88\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-2.31s\"/></g><g transform=\"translate(322 116)\"><circle r=\"0.95\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-3.08s\"/></g><g transform=\"translate(405 20)\"><circle r=\"1.26\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-3.85s\"/></g><g transform=\"translate(68 118)\"><circle r=\"1.5699999999999998\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-4.62s\"/></g><g transform=\"translate(151 15)\"><circle r=\"1.88\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-5.39s\"/></g><g transform=\"translate(234 120)\"><circle r=\"0.95\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-6.16s\"/></g><g transform=\"translate(317 17)\"><circle r=\"1.26\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-6.93s\"/></g><g transform=\"translate(400 122)\"><circle r=\"1.5699999999999998\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-7.70s\"/></g><g transform=\"translate(63 19)\"><circle r=\"1.88\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-8.47s\"/></g><g transform=\"translate(146 124)\"><circle r=\"0.95\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-9.24s\"/></g><g transform=\"translate(229 21)\"><circle r=\"1.26\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-10.01s\"/></g><g transform=\"translate(312 113)\"><circle r=\"1.5699999999999998\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-10.78s\"/></g><g transform=\"translate(395 16)\"><circle r=\"1.88\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-11.55s\"/></g><g transform=\"translate(58 115)\"><circle r=\"0.95\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-12.32s\"/></g><g transform=\"translate(141 18)\"><circle r=\"1.26\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-13.09s\"/></g><g transform=\"translate(224 117)\"><circle r=\"1.5699999999999998\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-13.86s\"/></g><g transform=\"translate(307 20)\"><circle r=\"1.88\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-14.63s\"/></g><g transform=\"translate(390 119)\"><circle r=\"0.95\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-15.40s\"/></g><g transform=\"translate(53 15)\"><circle r=\"1.26\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-16.17s\"/></g><g transform=\"translate(136 121)\"><circle r=\"1.5699999999999998\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-16.94s\"/></g><g transform=\"translate(219 17)\"><circle r=\"1.88\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-17.71s\"/></g><g transform=\"translate(302 123)\"><circle r=\"0.95\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-18.48s\"/></g><g transform=\"translate(385 19)\"><circle r=\"1.26\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-19.25s\"/></g><g transform=\"translate(48 112)\"><circle r=\"1.5699999999999998\" fill=\"#ffef99\" class=\"t-dust\" style=\"animation-delay:-20.02s\"/></g>\n</svg>\n");
 const court=main.querySelector('.moon-court');
 court.insertAdjacentHTML('beforeend','<div class="medallions">'+
 action('music',musicNote,'coin score-key','aria-label="切换音乐" title="切换音乐"')+
 action('full',fullGlyph,'coin','aria-label="全屏" title="全屏 · F"')+
 action('system',cog,'coin dial','aria-label="系统设置" title="系统设置"')+'</div>');
 reflectMusic();
 const title=court.querySelector('.title-scroll h1');
 title.insertAdjacentHTML('beforeend','<i aria-hidden="true">归名</i>');
 
 
 if(!motionOn())return;
 const leaves=document.createElement('div');leaves.className='maples';leaves.setAttribute('aria-hidden','true');
 for(let i=0;i<9;i++){
  const leaf=document.createElement('i');leaf.style.cssText='--x:'+(5+i*31%104)+'%;--t:'+(10+i%4*3)+'s;--delay:-'+(i*3.83)+'s;--size:'+(9+(i*17)%15)+'px';
  leaves.append(leaf)
 }
 court.prepend(leaves);
}
function reflectMusic(){
 const b=main.querySelector('.score-key');if(!b)return;
 b.setAttribute('aria-pressed',String(data.musicOn!==false&&!scoreBlocked));b.title=scoreBlocked?'重试音乐':data.musicOn===false?'开启音乐':'关闭音乐'
}
function lobbyMove(b,dx,dy){
 const rows=[['.hero-profile','.score-key','.medallions [data-act=full]','.dial'],['.fox-companion'],['.lobby-shortcut','.embark']];
 const [top,mid,dock]=rows.map(row=>row.flatMap(q=>Array.from(main.querySelectorAll(q))).filter(isVisible));
 const row=[top,mid,dock].find(r=>r.includes(b));if(!row)return false;
 const x=row.indexOf(b);let next;
 if(dx)next=row===mid?dock.at(dx<0?-2:-1):row[(x+dx+row.length)%row.length];
 else if(row===mid)next=dy>0?dock.at(-1):top.at(-1);
 else if(row===dock)next=x===row.length-1&&dy<0?mid[0]||top.at(-1):top[x<3?0:x-2]||top.at(-1);
 else next=x===row.length-1&&dy>0?mid[0]||dock.at(-1):dock[x===0?0:x+2]||dock.at(-1);
 if(!next)return false;mark(next);chime();return true;
}
function frameScene(changed){
 activateMotion();
 if(view==='fight'){
  const field=main.querySelector('.front');
  const picture=document.createElement('span');picture.className='fighter-face';picture.setAttribute('aria-hidden','true');
  main.querySelector('.battle-heading').prepend(picture);setBattlePortrait(picture,mapInfo(data.run.map).realm);
  const panel=main.querySelector('.word-panel');
  const m=mapInfo(data.run.map);
  panel.style.setProperty('--seal-bg','var(--panel'+m.art+')');
  main.querySelectorAll('.choice b').forEach((b,i)=>b.textContent=i+1);
  if(!motionOn())return;
  if(changed)field.animate([{opacity:.1,transform:'translateX(-1.4vw)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'});
  panel.querySelector('.word,.feedback')?.animate([{opacity:.4,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
 }
 if(view==='prep'){
  const place=mapInfo(setup.id);
  const art=main.querySelector('.prepart');
  art.querySelector('.kicker').textContent=place.region[0]+'　·　第 '+String(place.local+1).padStart(2,'0')+' 站';
  const title=main.querySelector('.prepgrid .paper .kicker');
  title.innerHTML='<i class="jade-icon icon-2"></i>出阵整备';
  const info=art.querySelector('small:first-of-type');
  if(info)info.remove();
  main.querySelector('.prepgrid .paper').style.setProperty('--seal-bg','var(--panel'+place.art+')');
 }
 if(['intro','prep','result','finale'].includes(view)){
  const scene=document.createElement('div');scene.setAttribute('aria-hidden','true');scene.className='scenery';
  const artLayer=document.createElement('div');artLayer.style.cssText='position:absolute;inset:0;background:inherit';scene.append(artLayer);
  main.prepend(scene);if(motionOn()&&(view==='intro'||changed)){
   artLayer.animate([{transform:'scale(1.075)',opacity:.45},{transform:'scale(1.04)',opacity:1,offset:.12},{transform:'scale(1)',opacity:1}],{duration:5500,easing:'ease-out'});
   main.querySelector('.narrative,.prepgrid .paper')?.animate([{opacity:0,transform:'translateY(1.8dvh)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'});
  }
 }
 if(view==='intro'){
  const name=main.querySelector('.speaker-row .kicker');name.insertAdjacentHTML('afterend','<i class="thread"></i>');
 }
 if(view==='result'&&changed&&motionOn()){
  const title=main.querySelector('.scene h1');
  title.animate([{opacity:0,scale:1.35,filter:'blur(6px)'},{opacity:1,scale:.97,filter:'blur(0)',offset:.66},{opacity:1,scale:1}],{duration:510,easing:'ease-out'});
 }
}
function freezeBattle(r){
 return {hp:r.hp,qi:r.qi,shield:r.shield,lane:r.lane,foes:r.foes.map(x=>({ref:x,hp:x.hp,pos:x.pos}))}
}

// 光影与数值分离，所有落点取当前五路的实际坐标。
const warFX=(()=>{
 const {PI,cos,sin,max,min,abs,sqrt}=Math,TAU=PI*2;
 const clamp=x=>max(0,min(1,x)),out=x=>1-(1-clamp(x))**3;
 const wave=x=>sin(PI*clamp(x)),curve=(x,a,b)=>clamp((x-a)/(b-a));
 const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
 canvas.className='battle-ink';canvas.setAttribute('aria-hidden','true');
 const gaze=new Image(),brushes=new Map(),jade='#46ffc4',sky='#6aeaff',sun='#ffce56',fire='#ff6022',rose='#ff4549';
 let jobs=[],frame=0,now=0,box,track,W,H,S,L,R,step,unit,owner=null;
 const route=i=>step*(i+.5),X=p=>L+(R-L)*p;
 function layout(){
  const board=main.querySelector('.lane-stack'),bar=board?.querySelector('.track');
  if(!bar)return false;
  box=board.getBoundingClientRect();track=bar.getBoundingClientRect();if(!box.width||!box.height)return false;
  unit=box.width/920;W=920;H=box.height/unit;step=H/5;S=min(102,step);L=(track.left-box.left)/unit;R=L+track.width/unit;
  const pad=min(64,step*.6),d=min(2,devicePixelRatio||1,1760/box.width),w=Math.ceil(box.width*d),h=Math.ceil((box.height+pad*unit*2)*d);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const css=canvas.style;
  css.width=box.width+'px';css.height=box.height+2*pad*unit+'px';css.left=box.x+'px';css.top=box.y-pad*unit+'px';
  g.setTransform(unit*d,0,0,unit*d,0,pad*unit*d);g.clearRect(0,-pad,W+2,H+2*pad+2);
  g.lineCap='round';g.lineJoin='round';return true
 }
 function stop(){cancelAnimationFrame(frame);frame=0;canvas.remove();jobs=[];owner=null;now=0}
 function loop(t){
  frame=0;if(view!=='fight'||data.run!==owner||!motionOn())return stop();
  const dt=now?min(90,t-now):0;now=t;
  if(dlg.open||document.hidden){canvas.hidden=true;frame=requestAnimationFrame(loop);return}
  if(!layout())return stop();canvas.hidden=false;
  jobs=jobs.filter(j=>{j.t+=dt;if(j.t>j.len)return false;g.save();j.fn(j.t);g.restore();return true});
  if(jobs.length)frame=requestAnimationFrame(loop);else stop()
 }
 function play(len,fn){
  if(view!=='fight'||!motionOn())return;
  if(owner!==data.run){stop();owner=data.run}
  if(!canvas.isConnected)document.body.append(canvas);
  jobs.push({fn,len,t:0});if(jobs.length>10)jobs.shift();
  if(!frame)frame=requestAnimationFrame(loop)
 }
 function line(x,y,u,v,color,size,a=1){
  if(a<=0)return;
  g.globalAlpha=clamp(a);g.strokeStyle=color;g.lineWidth=size;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();g.globalAlpha=1
 }
 function pool(x,y,r,c,a=1,h=r){
  if(r<=0||a<=0)return;
  if(!brushes.has(c)){
   const b=document.createElement('canvas');b.width=b.height=160;const q=b.getContext('2d'),p=q.createRadialGradient(80,80,0,80,80,80);
   p.addColorStop(0,'#fffdd9');p.addColorStop(.18,c+'df');p.addColorStop(.53,c+'52');p.addColorStop(1,c+'00');q.fillStyle=p;q.fillRect(0,0,160,160);brushes.set(c,b)
  }
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=clamp(a);g.drawImage(brushes.get(c),x-r,y-h,2*r,2*h);g.restore()
 }
 function ring(x,y,r,c,w,a,ratio=1,angle=0,start=0,end=TAU){
  if(r<=0||a<=0)return;
  g.save();g.translate(x,y);g.rotate(angle);g.scale(1,ratio);g.beginPath();g.arc(0,0,r,start,end);
  g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=clamp(a);g.stroke();g.restore()
 }
 function seal(x,y,r,c,t,a,flat=1){
  if(a<=0||r<1)return;
  g.save();g.translate(x,y);g.scale(1,flat);g.rotate(t);
  ring(0,0,r,c,2,a);ring(0,0,r*.91,'#fffccc',1,a*.82);ring(0,0,r*.63,c,1.3,a);
  for(let j=0;j<12;j++){
   g.rotate(TAU/12);line(r*.95,0,r*1.07,0,'#fffcd1',2,a);
   line(.63*r,0,.83*r,.22*r,c,1.6,a);line(.63*r,0,.83*r,-.22*r,c,1.6,a);
   if(j%3===0)pool(r,0,15,c,a)
  }
  g.restore()
 }
 function sparks(x,y,v,c,n=26,spread=1){
  if(v<0||v>=1)return;
  const k=out(v),a=(1-v)**1.4;
  for(let j=0;j<n;j++){
   const angle=j*2.39996,d=(.4+(j*13%29)/27)*S*spread;
   const dx=d*cos(angle),dy=d*sin(angle)*.72;
   const X=x+dx*k,Y=y+dy*k+v*v*S*.43;
   line(X,Y,X-dx*.21*(1-v),Y-dy*.21*(1-v),j%4?c:'#fffad2',j%4===0?3.2:1.8,a);
   if(j%3===0)pool(X,Y,11,c,a)
  }
 }
 function burst(x,y,v,c,big){
  if(v<0||v>=1)return;
  const power=big?1.45:1,k=out(v),a=(1-v)**2;
  pool(x,y,power*S*1.37,c,a*.93);pool(x,y,S*power*2.3,c,a,.13*S);
  ring(x,y,(.12+k*.86)*S*power,c,3,a,.72,-.43);
  ring(x,y,(.18+k*.76)*S*power,'#fffbd2',1.8,a,.77,-.46);
  sparks(x,y,v,c,big?44:22,power*1.36);
  g.save();g.translate(x,y);g.rotate(-.78+.3*v);
  for(let i=0;i<(big?4:2);i++){
   g.rotate(PI/2);const r=power*S*(.55+.83*k);
   line(-r,0,r,0,c,7,a*.66);line(-r*.86,0,r*.74,0,'#fffde5',2.2,a)
  }g.restore()
 }
 function ribbon(fn,c,wide,a){
  if(a<=.001)return;
  const points=Array.from({length:27},(_,i)=>fn(i/26));
  g.save();g.globalCompositeOperation='lighter';
  for(const [width,color,opacity] of [[wide*2.8,c,.14],[wide,c,.6],[wide*.32,'#fffbe0',.94]]){
   g.beginPath();
   for(const sign of [1,-1])for(let j=0;j<27;j++){
    const i=sign>0?j:26-j,p=points[i],lo=points[max(i-1,0)],hi=points[min(26,i+1)],dx=hi[0]-lo[0],dy=hi[1]-lo[1],m=sign*width*.5*wave(i/26)**.7/(Math.hypot(dx,dy)||1);
    g.lineTo(p[0]-dy*m,p[1]+dx*m)
   }
   g.closePath();g.fillStyle=color;g.globalAlpha=clamp(a*opacity);g.fill()
  }g.restore()
 }
 function bolt(x,y,end,ey,v,c,bend,width=18){
  if(v<0||v>1)return;
  const f=clamp(v*1.46),tail=clamp(1.65*v-.65),a=1-curve(v,.64,1);
  const path=q=>[x+(end-x)*q,y+(ey-y)*q-bend*sin(q*PI)];
  ribbon(q=>path(tail+(f-tail)*q),c,width,a);
  const pt=path(f);pool(...pt,width*2.3,c,a);
  for(const d of [-1,1])ribbon(q=>{const u=tail+(f-tail)*q,P=path(u);return [P[0],P[1]+d*wave(q)*sin(q*4+v*3)*width]},c,2.6,a)
 }
 function word(text,x,y,r,a,c){
  if(a<=0)return;
  g.save();g.font='bold '+r+'px '+getComputedStyle(main).getPropertyValue('--script').trim()+',serif';g.textAlign='center';g.textBaseline='middle';g.globalAlpha=clamp(a);
  g.shadowColor='#160504';g.shadowBlur=8;g.lineWidth=3;g.strokeStyle='#481807';g.strokeText(text,x,y);g.fillStyle=c;g.fillText(text,x,y);g.restore()
 }
 function eyes(t,n){
  if(t>740)return;
  const a=curve(t,0,90)*(1-curve(t,440,740)),y=.15*H,h=min(132,step*1.45)*(.6+.4*a),mid=312+32*out(t/480);
  g.save();g.translate(mid,y);g.rotate(-.045);g.globalAlpha=a;
  const path=new Path2D('M-358 -62L91 -64L253 -56L209 -45L332 -38L223 -9L288 -7L169 9L265 18L212 32L297 39L200 48L181 58L-352 63Z');
  g.scale(1,h/128);g.clip(path);g.fillStyle='#501608';g.fillRect(-365,-64,700,128);
  if(gaze.complete&&gaze.naturalWidth)g.drawImage(gaze,180+t*.05,1254,830,255,-364,-80,582,192);
  const ink=g.createLinearGradient(-84,0,223,0);ink.addColorStop(0,'#650d0500');ink.addColorStop(.45,'#561008de');ink.addColorStop(1,'#20121c');g.fillStyle=ink;g.fillRect(-358,-64,700,128);
  line(-340,61,300,47,sun,4,a);line(-340,-61,270,-58,sun,3,a);
  pool(-147-t*.036,7,86,sun,.63*wave(t/660),7);g.restore();
  word((n===3?'三':n===6?'六':n===9?'九':n)+'连诀',mid+112,y-4,48+12*(1-out(t/300)),a,'#ffedab')
 }
 const caster=document.createElement('canvas');caster.width=484;caster.height=520;
 const ink=caster.getContext('2d'),feather=ink.createLinearGradient(0,280,0,513);
 feather.addColorStop(0,'black');feather.addColorStop(1,'transparent');
 function callYan(t,y,c,second){
  if(t>720||!yanArt.naturalWidth)return;
  if(!yanRig)yanRig=makeYanRig();
  const a=curve(t,0,95)*(1-curve(t,345,720)),f=out(t/230),lift=wave(t/580);
  ink.setTransform(1,0,0,1,0,0);ink.clearRect(0,0,484,520);
  ink.save();ink.scale(.433,.433);ink.translate(15,20);
  const joint=(name,angle)=>{const part=yanRig[name];ink.save();ink.translate(part.x,part.y);ink.rotate(angle);ink.drawImage(part.sheet,-part.x,-part.y);ink.restore()};
  joint('hair',-.08*lift);joint('scarf',.1*lift);ink.drawImage(yanRig.base,0,0);
  joint('head',-.043*lift);joint('arm',.095-.20*lift);ink.restore();
  ink.globalCompositeOperation='destination-in';ink.fillStyle=feather;ink.fillRect(0,0,484,520);ink.globalCompositeOperation='source-over';
  const size=min(184,S*(second?2.66:2.31)),x=L+13-size*.82-65*(1-f)+14*lift;
  pool(L-43,y,size*.79,c,a*.43);
  g.save();g.globalAlpha=a;g.drawImage(caster,x,y-size*.46,size,size*520/484);g.restore();
  pool(x+size*.8,y-7,size*.19,c,a);
 }
 function phoenix(t,y){
  if(t<0||t>=1000)return;
  const u=t/1000,v=curve(u,.04,.93),x=L-130+(W-L+375)*v,fly=y-.26*S*sin(v*PI*2),a=curve(u,0,.1)*(1-curve(u,.78,1));
  for(let j=0;j<6;j++){
   const d=j%2?1:-1;
   ribbon(q=>[x-q*(260+j*59),fly+d*S*(.08*j+.52*q*sin(5*q+u*9+j*.73)+.33*q)],j%2?fire:sun,24-j*3,a)
  }
  pool(x,fly,1.6*S,fire,.73*a);
  if(spiritSheet.naturalWidth){
   const bird=puppet(3),size=S*2.25/627,flap=sin(17*u);
   g.save();g.translate(x,fly);g.scale(size,size);g.rotate(.52-.12*flap);g.translate(-370,-256);g.globalAlpha=a;
   function part(k,ang){const p=bird[k];g.save();g.translate(p.x,p.y);g.rotate(ang);g.drawImage(p.part,-p.x,-p.y);g.restore()}
   part('train',.12*flap);part('outer',.17*flap);g.drawImage(bird.base,0,0);part('wing',-.32*flap);g.restore()
  }
  for(let j=0;j<30;j++){
   const q=(u*2+j*.618)%1;
   pool(x-q*396,fly+sin(j*55+q*1.7)*S*q,3+j%6*1.7,sun,a*(1-q))
  }
 }
 function barrier(t,c){
  if(t<0||t>=1190)return;
  const f=out(t/450),a=(1-curve(t,650,1190))*curve(t,0,90),cx=L+28;
  pool(cx,H*.5,105,c,.44*a,H*.81);
  for(let j=0;j<3;j++)ring(cx,H*.5,H*.69*f+j*11,c,3-j*.85,a,.31,PI/2,-1.31,1.31);
  seal(cx,H*.5,S*1.26*f,c,t*.001,a);
  for(let k=0;k<5;k++){
   const yy=route(k),xx=cx+f*(39-8*abs(2-k));ring(xx,yy,step*.42*f,c,2,a,.64,0);
   pool(xx,yy,33,c,a*.61)
  }
  word('护',cx,H*.5,S*.91,a,'#ddfff0')
 }
 function ward(t,idx){
  const y=route(idx),c=sky,a=curve(t,0,140)*(1-curve(t,700,1170)),x=L+48;
  seal(x,y+S*.27,S*1.13*out(t/520),c,t*.002,a,.28);
  for(let i=-1;i<=1;i++){
   let f=out((t-100-abs(i)*90)/310),p=x+i*32,q=y+S*.24;
   if(!f)continue;
   const high=q-(i===0?1.38:.89)*S*f;
   pool(p,(q+high)/2,27,c,a*.67,(q-high)*.91);
   ribbon(u=>[p,q+(high-q)*u],c,11,a);
   line(p-10,high+20,p+10,high+20,'#f3ffff',2,a);line(p,high,p,high+30,'#faf9db',2,a);
   sparks(p,q,(t-180-abs(i)*100)/650,c,10,.82)
  }
  word('阵起',x+130,y,34,a,'#bcf9ff')
 }
 function wound(t,z,c,strong){
  const x=X(z.p),y=route(z.l),q=t-z.at;
  if(q<0)return;
  burst(x,y,q/620,c,strong||z.kill);
  if(q>895)return;
  const k=out(q/250),a=curve(q,0,72)*(1-curve(q,565,895));
  const text='−'+z.loss;
  g.save();g.translate(min(x+17,W-49),y-S*(.07+.46*k+.12*q/800));g.rotate(-.11+.11*k);
  g.font='bold '+(min(S*.69,49)*(1+.4*wave(q/240)))+'px Georgia';g.globalAlpha=a;g.textAlign='center';g.lineWidth=4;g.strokeStyle='#4d170d';g.strokeText(text,0,0);g.fillStyle=strong?'#fff39c':'#fffdf0';g.fillText(text,0,0);g.restore()
 }
 function breach(i,guard=false){
  play(770,t=>{
   const q=t/770,x=L+10,y=route(i),c=guard?jade:rose;
   burst(x,y,q,c,true);
   line(x,-6,x,H+6,c,5,1-q);
   word(guard?'抵御':'破阵',x+S*.67,y-q*30,S*.52,1-q,guard?'#c2ffe7':'#ffb5a1')
  })
 }
 
// 章法演出，与战局结算共用同一批落点
 function attire(i,x,y,s,a,t){
  const p=illustration(i,"strike");if(!p||a<=0)return;
  g.save();g.globalAlpha=a;g.translate(Math.max(s*.51,x+31),y);g.rotate(-.04+.062*out(t/340));g.drawImage(p,-s*.49,-s*.51,s,s);g.restore()
 }
 function chapterStrike(i,t,idx,zs){
  const c=guises[i][2],y=route(idx),o=L+24,h=S*1.3;
  const a=curve(t,0,100)*(1-curve(t,540,940));
  if(t<940){
   seal(o+6,y,S*.95,c,t*.002,a*.83);pool(o,y,h,c,a*.63);
   attire(i,o-20-88*(1-out(t/240)),Math.max(.71*S,Math.min(H-.69*S,y-4)),S*2.12,a,t)
  }
  const q=curve(t,80,1000),k=wave(q),x=o+(R-o)*q;
  if(i===0){phoenix(t,y);return}
  if(i===1){
   for(let j=-1;j<=1;j++){
    ribbon(f=>[x-f*Math.min(580,x-o),y+S*(j*.26+.48*sin(f*8+q*9+j*.8))],j?c:'#c8ffff',j?17:30,k);
    ring(x-43,y,S*(.43+j*.075),'#cffcff',3,k,.78,q*8,0,PI*1.6)
   }
   for(let b=0;b<20;b++)pool(x-180*(b*.691%1),y+sin(b*3.41+q*6)*b*3,9,c,k)
  }else if(i===2){
   for(const dir of [-1,1]){
    const at=dir===1?L:R;
    for(let j=0;j<7;j++){
     let px=at+dir*(q*360-j*38),py=y+dir*S*.33*cos(j*.66+q*5);
     g.save();g.translate(px,py);g.rotate(.27*sin(j+q*8));g.globalAlpha=k;
     g.fillStyle='#ffeda9';g.fillRect(-11,-21,22,42);g.strokeStyle='#0b6963';g.strokeRect(-9,-19,18,38);
     g.font='bold 15px serif';g.fillStyle='#4d280e';g.fillText('归名青简墨印卷'[j],-7,3);g.restore()
    }
   }
  }else if(i===3){
   for(const n of [idx,4-idx]){
    const v=route(n);ribbon(f=>[L+(R-L)*f,v+S*.4*sin(7*f+t*.008)],c,24,k);
    for(let j=0;j<6;j++){const px=X((j+.6)/6);seal(px,v,S*.55,c,j+q*PI,k*.8,.46+.5*abs(sin(t*.006+j)))}
   }
   line(W*.52,-5,W*.52,H+5,c,2,k)
  }else if(i===4){
   for(let j=0;j<13;j++){
    const f=wave((t-22*j)/920),px=X(j/13+.04),d=f*S*(.4+(j%3)*.27);
    if(!d)continue;
    g.save();g.translate(px,y+S*.37);g.rotate(j%2?.17:-.16);g.globalAlpha=f;g.fillStyle='#7cdfffaa';g.strokeStyle='#ecffff';g.lineWidth=2;
    const ice=new Path2D('M0 0L-12 -18L0 -'+d*1.48+'L14 -17Z');g.fill(ice);g.stroke(ice);line(0,-d*1.4,4,-9,'#fff',1.8,f);g.restore()
   }
  }else if(i===5){
   const cx=X(zs[0]?.p??.6);
   seal(cx,y,h,c,q*4,k);
   for(let j=0;j<7;j++){
    let angle=j*TAU/7,px=cx+cos(angle+q*3)*S*2.15,py=y+sin(angle+q*3)*h;
    pool(px,py,26,c,k);bolt(px,py,cx,y,(t-j*46)/700,c,27,11)
   }
  }else if(i===6){
   for(const d of [-1,1])ribbon(f=>[o+(x-o)*f,y+d*S*.37*cos(f*13+q*5)],c,8,k);
   for(let j=0;j<13;j++){
    const f=wave((t-29*j)/860);if(!f)continue;
    const px=X((j+1)/14);g.save();g.translate(px,y+S*.33);g.rotate(sin(j*6.8)*.3);g.scale(f,f);
    for(let m=0;m<3;m++){
     line(0,0,0,-24,c,6,f);line(-4,-23,4,-23,'#fff6c4',2,f);
     g.translate(0,-25);ribbon(v=>[v*34*(m===1?-1:1),-v*19+6*sin(v*PI)],c,11,f)
    }g.restore()
   }
  }else if(i===7){
   let sx=o,sy=y;
   for(const [j,z] of zs.entries()){
    const dx=X(z.p),dy=route(z.l),f=wave((t-90-j*126)/695);
    for(let m=0;m<2;m++){
     let ax=sx,ay=sy;
     for(let n=1;n<=14;n++){
      let bx=sx+(dx-sx)*n/14,by=sy+(dy-sy)*n/14;
      if(n!==14){bx+=sin(n*23+Math.floor(t/60)*3+m*3)*19;by+=cos(n*5.4+Math.floor(t/60)+m*2)*24}
      line(ax,ay,bx,by,c,10,f*.46);line(ax,ay,bx,by,'#fff7fc',m?1:3.5,f);ax=bx;ay=by
     }
    }sx=dx;sy=dy
   }
  }else if(i===8){
   const f=sin(Math.PI*q),px=L+(R-L)*f;
   for(const z of [-1,1]){
    const cx=px+z*32,cy=y+z*24;seal(cx,cy,S*.63,c,t*.01*z,k);
    for(let m=0;m<12;m++){let ang=m*TAU/12+t*.009*z;line(cx+cos(ang)*S*.61,cy+sin(ang)*S*.61,cx+cos(ang)*S*.76,cy+sin(ang)*S*.76,c,8,k)}
   }
  }else if(i===9){
   for(let j=0;j<12;j++){
    const u=(j/12+q)%1,px=X(u),py=y+cos(j*1.7+q*8)*S*.5;
    ring(px,py,18,c,2,k);pool(px-6,py-6,16,c,k)
   }barrier(t,jade)
  }else if(i===10){
   for(let j=0;j<5;j++){
    const v=route(j);bolt(o,y,X(zs.find(z=>z.l===j)?.p??.99),v,(t-j*53)/760,c,S*.9,15);
    ribbon(f=>[x-f*S,v-f*25+14*sin(f*4)],'#fff3bf',24,k)
   }
  }else{
   seal(W/2,H/2,H*.48*out(t/520),sun,q*PI,k);
   for(let j=0;j<12;j++){
    const ang=TAU*(j/12+q*.36),px=W/2+W*.36*cos(ang),py=H/2+H*.39*sin(ang);
    pool(px,py,37,c,k);word(REGIONS[j][0][0],px,py,S*.54,k,'#fff2b3');
    line(px,py,W/2,H/2,sun,1.5,k*.83)
   }
   pool(W/2,H/2,H*.56,sun,wave((t-295)/720))
  }
 }


 function cast(before,r,kind){
  const form=mapInfo(r.map).realm,order=moveOrder.slice();
  if(!motionOn()||view!=='fight')return;
  const idx=before.lane,hit=kind==='hit',count=r.streak,combo=hit&&count>0&&count%3===0,pair=hit&&count%3===2,cycle=r.turn%2?-1:1;
  const area=kind==='support',flame=kind==='slash',move=kind==='march'||kind==='miss';
  const col=flame||hit&&!combo?guises[form][2]:area?fire:combo||pair?sun:sky;
  const targets=[],rush=[],ids=new Set(before.foes.map(z=>z.ref.id));
  let aim=.94,aimPos=99;
  if(combo&&count>=6&&!gaze.src){let bg=getComputedStyle(document.documentElement).getPropertyValue('--journal').trim();gaze.src=bg.slice(bg.indexOf('(')+1,bg.lastIndexOf(')')).replace(/["']/g,'')}
  for(const old of before.foes){
   const e=old.ref,m=$('enemy'+e.id),p=posPct({pos:old.pos})/100,loss=old.hp-e.hp;
   if(e.lane===idx&&old.pos<aimPos){aimPos=old.pos;aim=p}
   const at=combo?540+e.lane*58:flame?(form===7?370+order.indexOf(e.id)*126:form===0||form===1||form===6?125+p*590:520):area?240:pair?355:hit?290:194;
   if(move&&e.pos<=0&&e.hp>0)breach(e.lane,before.shield>r.shield);
   if(move&&e.pos<old.pos&&e.hp>0){
    const delay=loss>0?at:0;
    if(m)m.animate([{left:p*100+'%',filter:'brightness(1)'},{left:posPct(e)+'%',filter:'brightness(1.34)',offset:.79},{left:posPct(e)+'%',filter:'brightness(1)'}],{delay,duration:380,fill:'backwards',easing:'ease-out'});
    rush.push({l:e.lane,p,to:posPct(e)/100,delay})
   }
   if(flame&&form===1&&m&&e.pos>old.pos)m.animate([{left:p*100+'%'},{left:posPct(e)+'%'}],{delay:at,duration:320,fill:'backwards',easing:'ease-out'});if(loss<=0)continue;
   targets.push({l:e.lane,p,loss,kill:e.hp<=0,at});
   if(m)m.querySelector('.model')?.animate([{translate:'0',filter:'brightness(2.9)'},{translate:'13px -4px',rotate:'9deg',offset:.3},{translate:'0',filter:'brightness(1)'}],{delay:at,duration:355,easing:'ease-out'});
   else if(e.hp<=0){
    const ghost=document.createElement('span');ghost.className='enemy ink-remnant';ghost.style.left=p*100+'%';ghost.setAttribute('aria-hidden','true');
    ghost.innerHTML=fig(e.boss?84+mapInfo(r.map).realm:e.type);
    main.querySelector('.lane[data-lane="'+e.lane+'"] .track')?.append(ghost);
    const anim=ghost.animate([{opacity:1,filter:'brightness(1)'},{opacity:1,filter:'brightness(2.8) saturate(.2)',scale:1.2,offset:.18},{opacity:0,translate:'20px -12px',filter:'blur(6px)',scale:.46}],{duration:414,delay:at,fill:'forwards'});
    anim.onfinish=anim.oncancel=()=>ghost.remove()
   }
  }
  if(flame)targets.sort((a,b)=>a.at-b.at);if(kind==='march')for(const e of r.foes)if(!ids.has(e.id)){
   const node=$('enemy'+e.id);node?.animate([{opacity:0,translate:'42px 0',filter:'blur(5px)'},{opacity:1,translate:'0',filter:'blur(0px)'}],{duration:e.boss?700:420,easing:'ease-out'})
  }
  if(targets.length||r.hp<before.hp){
   const px=combo?6:flame||r.hp<before.hp?4:2;
   main.querySelector('.lane-stack')?.animate([{translate:'0'},{translate:px+'px -2px'},{translate:-px*.65+'px 1px'},{translate:'0'}],{duration:180,delay:targets[0]?.at||30})
  }
  if(area&&!targets.length&&r.shield===before.shield)return;
  if(kind==='march'&&!targets.length&&!rush.length)return;
  play(combo?1760:flame?1640:1240,t=>{
   const y=route(idx),x=X(aim),origin=L+Math.min(73,S*.95);
   if(hit&&!combo&&aimPos<99){
    if(aimPos<99&&pair)seal(origin,y,S*(.12+.32*out(t/230)),col,t*.004,.56*(1-curve(t,120,350)));
    
    if(aimPos>1.9){if(pair&&aimPos>3.8){for(const k of [-1,1])bolt(origin,y,x,y,(t-110)/335,col,S*.43*k,11)}else bolt(origin,y,x,y,(t-116)/275,col,S*.23*cycle,15)}
    if(t>220&&t<700){
     const u=(t-220)/480;
     for(let i=0;i<(pair?2:1);i++){
      const sign=(i?-1:1)*cycle;
      ribbon(q=>[x+(q-.5)*2.6*S,y+sign*((.5-q)*S*1.9-sin(q*PI)*S*.27)],col,S*.19,wave(u)**2)
     }
    }
   }
   if(combo){
    g.fillStyle='rgba(13,6,28,'+(.48*wave(t/1010))+')';g.fillRect(0,0,W,H);
    seal(W*.55,H*.5,S*2.2*out(t/560),sun,-t*.0018,.67*wave(t/1150));
    if(count>=6)eyes(t,count);
    for(let i=0;i<5;i++){
     const tx=X(targets.find(z=>z.l===i)?.p??(.48+.42*((i*7)%5)/5)),ty=route(i);
     const q=(t-245-i*58)/450;
     bolt(tx+.24*W,-step*.55,tx,ty,q,sun,-30,22);
     if(q>.65)burst(tx,ty,(q-.65)/1.3,sun,false)
    }
    const u=curve(t,590,1290);
    if(u>0)ribbon(q=>[W*q,H*(.95-q*.9)+sin(PI*q)*50-50*u],fire,18,wave(u))
   }else if(flame)chapterStrike(form,t,idx,targets);
   else if(kind==='ward')ward(t,idx);
   else if(kind==='shield'||area&&before.shield<r.shield)barrier(t,jade);
   else if(kind==='hint'){seal(L+40,y,S*.77*out(t/300),sun,t*.003,wave(t/890));word('借灯',L+126,y,32,wave(t/890),'#fff2c9')}
   if(move)for(const z of rush){
    const q=(t-z.delay)/465;if(q<0||q>1)continue;
    const px=X(z.p+(z.to-z.p)*out(q)),py=route(z.l),red=kind==='miss';
    for(let j=-1;j<=1;j++)ribbon(f=>[px+f*S*(red?2.2:1.12),py+j*S*.23+f*6],red?rose:'#ffac66',red?8:3,(red?.9:.38)*wave(q))
   }
   for(const z of targets){
    if(kind==='march')bolt(origin,route(z.l),X(z.p),route(z.l),t/300,sky,-S*.6,14);
    if(area)bolt(X(z.p)-90,-step*.3,X(z.p),route(z.l),t/360,fire,48,19);
    wound(t,z,col,combo||flame)
   }
  });
 }
 function choice(effect,lane){
  play(1200,t=>{
   if(effect==='ward')ward(t,lane);
   else if(effect==='shield')barrier(t,jade);
   else {seal(L+50,route(lane),S*out(t/340),sun,t*.002,wave(t/920));word('真气 +2',L+138,route(lane),33,wave(t/980),'#ffedba')}
  })
 }
 return {cast,stop,breach,choice}
})();
function feedback(before,r,kind){
 if(view!=='fight'||!motionOn())return;
 respond(before,r,kind);warFX.cast(before,r,kind);
 if(r.qi!==before.qi)main.querySelector('.qi')?.animate([{scale:1.24,color:'#fff4aa'},{scale:1}],{duration:430,easing:'ease-out'});
 if(r.hp<before.hp)main.querySelector('.heart')?.animate([{filter:'brightness(2.1)'},{filter:'brightness(1)'}],{duration:470});
}


const spiritSheet=new Image();spiritSheet.src='assets/image/cd1b225085000d9e12b4.png';

// Each joint uses a painted overlap at its attachment. Local coordinates are in 627px atlas cells.
const partsCache=new Map();
const joints=[
 [
 ['scarf',253,67,'M0 0H174L214 51 261 55 264 75Q220 158 172 173L0 285Z'],
 ['head',338,158,'M176 -5H510V211L387 203Q320 142 241 191L258 110 242 60Z'],
 ['scroll',185,473,'M0 547Q68 548 134 476L206 423 315 441Q360 423 402 378L480 315 535 287 561 219 620 244 621 372 555 405 485 488 364 530 223 537 74 624H0Z']
 ],
 [
 ['hair',218,209,'M0 235L150 142 213 163 161 373Q47 507 114 518L0 562Z'],
 ['head',284,239,'M150 0H481V250L359 294 314 251 275 213 242 238 196 264 170 213Z'],
 ['book',335,427,'M211 486Q297 452 358 347L405 207 608 204 613 305 531 433 527 507 470 481 430 425 369 445 287 491Z']
 ],
 [
 ['sash',265,132,'M0 4H197L249 66 256 114 213 149 0 181Z'],
 ['head',333,187,'M187 0H478L404 120 378 176 369 205 347 217 310 205 296 152 272 180 236 138Z'],
 ['left',202,401,'M0 432Q112 399 190 426L210 462 195 522 125 539 0 584Z'],
 ['right',465,400,'M448 429Q531 395 627 445V526L595 556 492 530 456 511Z']
 ],
 [
 ['outer',480,236,'M489 210L507 175 526 45 561 0H627V371L502 303 480 256Z'],
 ['wing',415,216,'M0 0H305L274 38Q285 139 389 187L432 212 384 250 275 273 207 267 103 238 0 201Z'],
 ['train',360,324,'M0 241L191 246 289 270 348 285 380 320Q354 377 323 412L627 380V627H0Z']
 ]
];
function puppet(id){
 if(partsCache.has(id))return partsCache.get(id);
 function layer(){const c=document.createElement('canvas');c.width=c.height=627;return c}
 const raw=layer(),base=layer(),g=base.getContext('2d'),tiles={base};
 const sy=id>1?627:0,sx=id%2*627;
 raw.getContext('2d').drawImage(spiritSheet,sx+1,sy+2,625,622,1,2,625,622);g.drawImage(raw,0,0);
 for(const [key,x,y,shape] of joints[id]){
  const path=new Path2D(shape),part=layer(),p=part.getContext('2d');
  p.fill(path);p.globalCompositeOperation='source-in';p.drawImage(raw,0,0);
  g.globalCompositeOperation='destination-out';g.fill(path);
  g.save();g.beginPath();g.arc(x,y,key==='scroll'||key==='book'||key==='train'?142:78,0,Math.PI*2);
  if(key==='scroll')g.rect(24,359,540,184);
  if(key==='book')g.rect(205,375,328,146);
  if(key==='left'||key==='right')g.rect(0,410,627,180);
  if(key==='hair')g.rect(50,170,185,375);
  if(key==='scarf')g.rect(106,132,202,104);
  if(key==='wing')g.rect(205,218,208,69);
  if(key==='head')g.rect(182,117,270,139);
  g.clip();
  g.globalCompositeOperation='source-over';g.strokeStyle=g.createPattern(raw,'no-repeat');g.lineWidth=key==='scroll'?54:key==='book'?38:28;g.stroke(path);g.restore();
  tiles[key]={part,x,y};
 }
 partsCache.set(id,tiles);return tiles
}
function renderSpirit(canvas,id,kind){
 const c=canvas.getContext('2d'),tau=Math.PI*2,{sin,cos}=Math;
 let start=performance.now(),last=0,turn=0,lean=0,pose=-5,active=true;
 const stage=canvas.parentElement;
 const size=kind==='portrait'?790:675;canvas.width=canvas.height=size;
 stage.onpointermove=e=>{const b=stage.getBoundingClientRect();turn=Math.max(-1,Math.min(1,2*(e.clientX-b.left)/b.width-1))};
 stage.onpointerleave=()=>turn=0;
 canvas.salute=()=>{pose=(performance.now()-start)/1000};
 function radiant(x,y,r,colour,alpha){
  c.save();c.translate(x,y);c.globalAlpha*=alpha;
  const grad=c.createRadialGradient(0,0,0,0,0,r);grad.addColorStop(0,'#fffde1');grad.addColorStop(.17,colour);grad.addColorStop(1,colour+'00');
  c.fillStyle=grad;c.fillRect(-r,-r,r*2,r*2);c.restore();
 }
 function flash(x,y,r,t){
  c.save();c.translate(x,y);c.rotate(t*.45);c.fillStyle='#ffffda';c.beginPath();
  for(let j=0;j<8;j++){const a=j*tau/8,R=j%2?r*.2:r;c.lineTo(cos(a)*R,sin(a)*R)}c.closePath();c.fill();c.restore();
 }
 function closeEye(x,y,w,h,angle,f,tone){
  if(f<.015)return;
  c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha=f;
  c.fillStyle=tone;c.beginPath();c.ellipse(0,0,w,h,0,0,tau);c.fill();
  c.strokeStyle='#432019';c.lineWidth=2.4;c.beginPath();c.moveTo(-w,-1);c.quadraticCurveTo(0,h*.9,w*.96,-.6);c.stroke();c.restore()
 }
 function frame(now){
  if(!canvas.isConnected||stage.closest('dialog:not([open])')){active=false;return}
  const running=motionOn();
  if(active)requestAnimationFrame(frame);
  if(document.hidden||now-last<(running?32:450))return;
  last=now;
  const t=running?(now-start)/1000:0,dt=t-pose;
  const accent=running?Math.max(0,1-dt/1.55)*sin(Math.min(1,dt/.32)*1.57):0;
  const breath=running?sin(t*2.14):0,bob=running?sin(t*1.58):0;
  lean+=((running?turn:0)-lean)*.1;
  const A=puppet(id);
  function joint(k,rot=0,x=0,y=0,sx=1,sy=1,post){
   const p=A[k];c.save();c.translate(p.x+x,p.y+y);c.rotate(rot);c.scale(sx,sy);c.translate(-p.x,-p.y);
   c.drawImage(p.part,0,0);if(post)post();c.restore();
  }
  c.clearRect(0,0,size,size);c.save();c.scale(size/740,size/740);c.translate(56+lean*7,59-4*breath);
  const blink=running?Math.max(0,1-Math.abs((t+.76)%3.61-2.12)/.127):0;
  if(id===0){
   joint('scarf',.063*sin(t*2.6)+.06*accent,0,-3*breath);
   c.drawImage(A.base,0,0);
   joint('head',.025*bob-.046*accent+.04*lean,0,-2*breath,1,1,()=>{closeEye(366,79,14,6,.12,blink,'#e4a67d');closeEye(398,79,6,4,.21,blink,'#edb68e')});
   joint('scroll',-.014*breath-.024*accent,2*breath,-2*breath-2*accent,1+.012*accent,1,()=>{
    const p=(t*.37)%1,x=303+p*218,y=459-p*112;
    radiant(x,y,27,'#ffc044',sin(p*Math.PI)*.95);flash(x,y,7*sin(p*Math.PI),t)
   });
  }else if(id===1){
   joint('hair',.032*sin(1.8*t),0,0);
   c.drawImage(A.base,0,0);
   joint('head',.03*bob-.054*accent+.04*lean,0,-2*breath,1,1,()=>{
    closeEye(310,165,16,6,.35,blink,'#e5ac84');closeEye(351,177,10,5,.29,blink,'#dfa27c');
    flash(219,103,4+3*sin(4*t),t)
   });
   joint('book',-.026*breath-.058*accent,0,-2*breath-3*accent,1,1,()=>radiant(517,302,42,'#fddd69',.68+.21*bob));
   const x=527+46*sin(1.63*t)-21*accent,y=205+33*sin(2.46*t)-50*accent;
   radiant(x,y,43,'#f9d949',.8);c.save();c.translate(x,y);c.rotate(.35*sin(t*3));
   for(let s of [-1,1]){c.save();c.scale(s*(.18+.82*Math.abs(sin(t*11))),1);
    c.fillStyle='#ffcc48';c.strokeStyle='#fffbd2';c.lineWidth=2;c.beginPath();c.moveTo(0,4);c.bezierCurveTo(3,-20,34,-32,21,-11);c.quadraticCurveTo(19,-5,7,0);c.bezierCurveTo(29,7,8,21,0,4);c.fill();c.stroke();c.restore()
   }c.restore()
  }else if(id===2){
   joint('sash',.045*sin(t*2.7)-.06*accent);
   c.drawImage(A.base,0,0);
   joint('head',.019*sin(t*2.2)+.03*lean,0,-breath*2-3*accent,1,1,()=>radiant(341,76,14,'#ff7828',.54+.44*breath));
   for(const s of [-1,1]){
    const phase=breath*5+9*accent;
    joint(s<0?'left':'right',-s*.004*phase,0,-phase*.6,1,1);
    const x=s<0?98:562,y=431+5*sin(3*t+s)-phase*1.6;
    radiant(x,y,64+15*accent,'#ff7622',.84);
    c.save();c.translate(x,y);c.rotate(s*t*1.9);c.strokeStyle='#ffe499';c.lineWidth=2;
    for(let k=0;k<2;k++){c.strokeRect(-16,-16,32,32);c.rotate(.7854)}
    c.beginPath();c.arc(0,0,30+3*breath,0,tau);c.stroke();c.restore();flash(x,y,10,t);
   }
  }else{
   const up=sin(t*3.7),flap=up*(.92+accent*.75);
   c.save();c.translate(0,10*up-17*accent);
   joint('outer',-.095*flap,0,0,1-.07*(1-flap),1-.16*(1+up));
   joint('train',.043*sin(3*t-.62),2*up,0,1-.021*up,1-.02*up);
   c.drawImage(A.base,0,0);
   joint('wing',-.135*flap,-3*flap,2*up,1-.075*(1-up),1-.28*(1+up));
   radiant(471,103,60,'#ffc236',.36+.14*up);flash(455,75,5+up*3,t);
   c.restore()
  }
  c.restore()
 }
 spiritSheet.decode().then(()=>{if(canvas.isConnected)frame(performance.now())}).catch(()=>{});
}



const company=[
 {key:'journal',name:'照川',role:'行卷使',title:'山河为盾',action:'护盾 +2',when:'开战时自动助阵',quote:'山河万里，我替你守住这一程。',colour:'#ffab6c',sound:'shield',face:[350,87,2.48]},
 {key:'book',name:'知微',role:'掌谱人',title:'灵蝶引路',action:'排除一个错项',when:'思考 12 秒后自动施放',quote:'看，灵蝶替你划去了一行。',colour:'#82efd1',sound:'page',face:[312,151,2.52]},
 {key:'tasks',name:'绛璃',role:'传印师',title:'丹心聚气',action:'真气 +2',when:'首次施术后助阵',quote:'沉心，听一听气息的起落。',colour:'#ff9867',sound:'ward',face:[330,101,2.47]},
 {key:'achievements',name:'丹凰',role:'金羽灵兽',title:'凤火燎原',action:'全体敌人 −2',when:'三敌同场时助阵',quote:'长风起，万羽燃。',colour:'#ffca58',sound:'combo',face:[447,148,1.78]}
];
function flourishes(i){
 const glints=Array.from({length:17},(_,j)=>'<i style="--x:'+(j*71%99)+'%;--y:'+(j*37%87+6)+'%;--delay:-'+((j*1.78)%5)+'s;--drift:'+(j%2?1:-1)*((j*5)%50)+'px"></i>').join('');
 return '<div aria-hidden="true" class="orbit"><i></i><i></i><i></i></div><div class="wisps" aria-hidden="true">'+glints+'</div>';
}
function mountFolio(type){
 const i=company.findIndex(s=>s.key===type),a=company[i];
 const head=db.querySelector('.modal-head');
 const paper=document.createElement('div');paper.className='ally-stage';paper.style.setProperty('--aura',a.colour);
 paper.innerHTML='<div class="arc-scene"></div>'+flourishes(i)+
 '<button type="button" class="ally-actor" data-act="greet" data-ally="'+i+'" aria-label="与'+a.name+'互动"><canvas aria-hidden="true"></canvas></button>'+
 '<div class="ally-calligraphy"><div><strong>'+a.name+'</strong><small>'+ties[i][1]+'</small></div><b>'+a.title+' · '+a.action+'</b><span>'+a.when+' · 每局一次</span></div>';
 head.prepend(paper);
 placeFilm(paper.querySelector('.arc-scene'),type);
 renderSpirit(paper.querySelector('canvas'),i,'portrait');
}
function greetAlly(b){
 const host=b.closest('.ally-stage'),s=company[+b.dataset.ally];
 const label=host.querySelector('.ally-calligraphy span');
 b.querySelector('canvas').salute?.();cue(s.sound);
 label.textContent=['“把地图摊开，前面还有路。”','“解不开的词，交给灵蝶吧。”','“将这枚法印收好。”','“听见我的羽翼了吗？”'][+b.dataset.ally];
 if(motionOn())host.querySelector('.orbit').animate([{scale:1,filter:'brightness(1)'},{scale:1.13,filter:'brightness(1.55)'},{scale:1,filter:'brightness(1)'}],{duration:1050,easing:'ease-out'});
 clearTimeout(host.greeting);host.greeting=setTimeout(()=>label.textContent=s.when+' · 每局一次',2400);
}
const spent=(r,i)=>!!r?.assists?.[i];
function canHelp(r,i){
 if(!r||r.state==='end'||r.echo||spent(r,i))return false;
 return i===1?r.state==='ask':i===3?r.foes.length>0:true
}
function supportText(i,r){
 if(i===1&&r.mode==='spell')return '敌影静止 12 秒';
 return company[i].action;
}
function drawBadge(el,i){
 const [cx,cy,z]=company[i].face,w=627/z,c=el.getContext('2d');
 const x=Math.max(1,Math.min(626-w,cx-w/2)),y=Math.max(2,Math.min(624-w,cy-w/2));
 c.drawImage(spiritSheet,627*(i%2)+x,627*Math.floor(i/2)+y,w,w,0,0,112,112)
}
function mountGuard(r){
 const strip=document.createElement('div');strip.className='escort';strip.setAttribute('aria-label','同行助阵，每人每局可出手一次');
 strip.innerHTML=company.map((a,i)=>action('call-ally','<canvas width="112" height="112" aria-hidden="true"></canvas><span><b>'+a.name+'</b><small></small></span><kbd>'+(4+i)+'</kbd>','support','style="--aura:'+a.colour+'" data-ally="'+i+'"')).join('');
 main.querySelector('.front .field').before(strip);
 spiritSheet.decode().then(()=>strip.querySelectorAll('canvas').forEach(drawBadge)).catch(()=>{});
 updateGuard(r);
 if(!spent(r,0))queueMicrotask(()=>{if(view==='fight'&&r===data.run&&!dlg.open)summonAlly(0,true)});
}
function updateGuard(r){
 if(view!=='fight'||r!==data.run)return;
 main.querySelectorAll('.support').forEach((b,i)=>{
  const a=company[i],done=spent(r,i),on=canHelp(r,i);
  const text=done?(i===1&&r.stillLeft>0?'静止中':i===1&&r.omitTurn===r.turn&&r.state==='ask'?'已排除':'已助阵'):
   r.echo?'回想中':!on?i===1?'待答题':'待来敌':i===1?r.mode==='spell'?'停敌 12 秒':'排除错项':i===3?'全场 −2':a.action;
  b.querySelector('small').textContent=text;
  b.classList.toggle('spent',done);b.disabled=!on;
  b.setAttribute('aria-label',a.name+' · '+text);
  b.title='沈砚的'+ties[i][1]+' · '+a.title+' · '+supportText(i,r)+'\n'+(done?'本局已助阵':a.when+'，也可点击提前召唤');
 });
 if(r.omitTurn===r.turn&&r.state==='ask'&&!r.echo){
  const b=main.querySelector('.choice[data-id="'+r.omitId+'"]');
  if(b){b.disabled=true;b.classList.add('omitted');b.setAttribute('aria-label','知微已排除此项')}
 }
}
let stageFX=0;
function retireCutin(){clearTimeout(stageFX);document.querySelector('.assist-cut')?.remove()}
function sendLight(i,r){
 const start=main.querySelector('.support[data-ally="'+i+'"] canvas')?.getBoundingClientRect();
 const selector=['#hud .guard',r.mode==='spell'?'.field .boardhead':'.choice.omitted','#hud .qi','.lane .enemy'][i];
 if(!start||!motionOn())return;
 const nodes=Array.from(main.querySelectorAll(selector));
 for(const el of nodes.slice(0,8)){
  const box=el.getBoundingClientRect(),x=start.x+start.width/2,y=start.y+start.height/2;
  const dx=box.x+box.width/2-x,dy=box.y+box.height/2-y;
  const spark=document.createElement('div');spark.className='boon';spark.style.cssText='left:'+x+'px;top:'+y+'px;--aura:'+company[i].colour;document.body.append(spark);
  const frames=Array.from({length:25},(_,k)=>{let u=k/24;return {transform:'translate('+dx*u+'px,'+(dy*u-60*Math.sin(u*Math.PI))+'px) rotate('+u*255+'deg) scale('+(u<.85?1:1+6*(u-.85))+')',opacity:Math.min(1,u*8,(1-u)*7)}});
  spark.animate(frames,{duration:700,fill:'both',easing:'ease-in-out'}).finished.then(()=>spark.remove(),()=>spark.remove());
  el.animate([{filter:'brightness(1)'},{filter:'brightness(1.6) drop-shadow(0 0 6px '+company[i].colour+')'},{filter:'brightness(1)'}],{delay:490,duration:600});
 }
}
function showSupport(i,r,desc,quote){
 retireCutin();
 const a=company[i],fx=document.createElement('div');fx.className='assist-cut'+(i===0?'':' quick-aid');fx.style.setProperty('--aura',a.colour);
 fx.innerHTML=flourishes(i)+'<canvas aria-hidden="true"></canvas><div><small>'+a.name+'　·　'+ties[i][1]+'</small><strong>'+desc+'</strong><span>'+quote+'</span></div>';
 document.body.append(fx);renderSpirit(fx.querySelector('canvas'),i,'cut');
 $('live').textContent=a.name+'，'+desc;
 sendLight(i,r);cue(a.sound);stageFX=setTimeout(retireCutin,motionOn()?2350:1700)
}
function summonAlly(i,automatic=false){
 const r=data.run,a=company[i];
 if(!a||view!=='fight'||dlg.open||!canHelp(r,i))return;
 const before=freezeBattle(r),focus=document.activeElement;
 let desc=supportText(i,r),quote=ties[i][5];
 if(i===0)r.shield+=2;
 else if(i===1){
  if(r.mode==='spell'){r.stillLeft=12;quote='别急，给你十二秒静心。'}
  else{
   const target=r.options.find(id=>id!==r.ids[r.turn]);if(target===undefined)return;
   r.omitTurn=r.turn;r.omitId=target;
  }
 }else if(i===2)r.qi+=2;
 else{
  r.foes.forEach(e=>e.hp-=2);kill(r);checkAchievements(r);
  $('lanes').innerHTML=lanes.map((_,l)=>laneHtml(r,l)).join('');
  $('foeline').innerHTML=lineDesc(r);
 }
 (r.assists??={})[i]=true;r.lastFriend=i;
 $('hud').innerHTML=hud(r);
 if(i===2&&r.state==='deploy'&&!r.fired)main.querySelectorAll('.spell').forEach((b,j)=>b.disabled=r.qi<SPELLS[j][2]);
 updateGuard(r);save();feedback(before,r,'support');
 if(!automatic||focus?.disabled||!focus?.isConnected)screenFocus();
 showSupport(i,r,desc,quote);
}
function allyClock(r,dt){
 if(!spent(r,0)){summonAlly(0,true);return}
 if(!spent(r,1)){
  r.aidTime=(r.aidTime||0)+dt;
  if(r.aidTime>=12&&!document.querySelector('.assist-cut')){summonAlly(1,true);return}
 }
 if(!spent(r,3)&&r.foes.length>=3&&!document.querySelector('.assist-cut'))summonAlly(3,true)
}



// 沈砚手札
const yanArt=new Image();yanArt.src='assets/image/70bc249046d88a1ed735.png';
const yanMarks=[
 'M7 24L20 11L26 6L23 14L10 26M6 18L15 27M5 27L9 23M14 20L22 12',
 'M16 4C16 10 5 13 5 20Q6 28 16 28Q26 28 27 20C27 13 16 10 16 4ZM16 14L20 21L16 25L12 21Z',
 'M6 12C10 2 27 5 26 15Q24 23 17 19Q13 16 18 13M26 20C21 31 5 28 6 17Q8 10 15 13Q20 16 14 19',
 'M16 3L27 10V23L16 29L5 23V10ZM16 3V29M5 10L27 23M27 10L5 23M16 9L22 19H10Z',
 'M6 7Q12 8 16 4Q20 8 26 7V15Q26 23 16 28Q6 23 6 15ZM16 10L20 16L16 21L12 16Z',
 'M10 27Q1 23 10 12L11 18Q17 11 15 3Q23 9 21 16L25 12Q30 25 18 28Q22 24 16 19Q16 23 10 27Z'
];
function yanStage(){
 const ray=Array.from({length:96},(_,i)=>'<path transform="rotate('+i*3.75+')" d="M0 -309v'+(i%4?5:15)+'"/>').join('');
 const knots=Array.from({length:12},(_,i)=>'<g transform="rotate('+i*30+') translate(0 -285)"><path fill="#763915" stroke-width="2" d="M-22 0L0 -11L22 0L0 11Z"/><path fill="#fff8c8" d="M-8 0L0 -4L8 0L0 4Z"/></g>').join('');
 return '<div class="yan-stage"><div class="yan-halo" aria-hidden="true"><svg viewBox="-320 -320 640 640" fill="none" stroke="currentColor" stroke-width="1.3"><circle r="313"/><circle r="293" stroke-width="3"/><circle r="275"/><circle r="259" stroke-dasharray="3 7"/>'+ray+knots+'</svg></div><button type="button" data-act="yan" aria-label="与沈砚互动，让金鲤绕身" class="yan-body"><canvas aria-hidden="true"></canvas></button><div class="yan-quote">「我从炉灰里拾起一个名字，也拾起了一个人的归路。」</div></div>'
}
let yanRig,stopYan=()=>{};
function makeYanRig(){
 const layer=()=>{const el=document.createElement('canvas');el.width=1024;el.height=1536;return el};
 const base=layer(),b=base.getContext('2d');b.drawImage(yanArt,0,0);
 const rig={base};
 function joint(key,d,x,y,joins){
  const shape=new Path2D(d),sheet=layer(),p=sheet.getContext('2d');
  p.save();p.clip(shape);p.drawImage(base,0,0);p.restore();
  b.globalCompositeOperation='destination-out';b.fill(shape);b.globalCompositeOperation='source-over';
  b.save();b.beginPath();for(const [l,t,w,h] of joins)b.rect(l,t,w,h);b.clip();b.lineWidth=40;b.strokeStyle=b.createPattern(yanArt,'no-repeat');b.stroke(shape);b.restore();
  rig[key]={sheet,x,y};
 }
 joint('hair','M0 0H406Q493 81 418 190L372 373L314 484L281 552L217 604L146 556Q106 458 0 462Z',414,153,[[295,0,188,391],[0,430,205,158]]);
 joint('head','M239 0H850V373L768 456L657 450L612 428Q587 419 518 424L395 438L245 404Z',558,431,[[445,399,175,44]]);
 joint('arm','M608 760Q628 689 659 654L692 599L737 543L762 476L824 365L1024 345V533L865 546L810 611L759 683Q745 755 684 779Z',666,720,[[589,595,201,220]]);
 joint('scarf','M0 457Q110 443 204 592L287 518L384 500L398 606L281 717L298 736L351 781L214 858L116 880L0 830Z',375,565,[[275,485,146,161],[0,450,192,132],[266,734,94,100]]);
 b.save();b.globalCompositeOperation='destination-over';
 const silk=b.createLinearGradient(690,630,802,676);silk.addColorStop(0,'#faf0d7');silk.addColorStop(.5,'#c7a385');silk.addColorStop(.65,'#71503f');silk.addColorStop(1,'#dcc3ad');
 b.fillStyle=silk;b.fill(new Path2D('M680 607Q770 591 828 650L749 740L664 758Z'));
 b.fillStyle='#821909';b.fill(new Path2D('M651 575Q734 578 801 629L725 633Z'));
 b.restore();return rig
}
function livingYan(){
 stopYan();
 const profile=$('profile'),button=profile.querySelector('.yan-body'),cv=button.querySelector('canvas'),g=cv.getContext('2d');
 profile.querySelectorAll('.attributes>div').forEach((el,i)=>{if(!el.querySelector('svg'))el.insertAdjacentHTML('afterbegin','<svg class="att-icon" viewBox="0 0 32 32" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round"><path d="'+yanMarks[i]+'"/></svg>')});
 const {sin,cos,PI,min,max,abs,exp}=Math,TAU=2*PI;
 let start=performance.now(),last=0,call=-10,target=0,lean=0,id=0,done=false;
 const halo=profile.querySelector('.yan-halo'),quote=profile.querySelector('.yan-quote'),memo=afterRoad(),grace=familiar("strike");quote.textContent='「'+memo[0]+'」';
 const size=()=>{const r=cv.getBoundingClientRect(),d=min(1.7,devicePixelRatio||1,1650/max(r.width,r.height));cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d)};
 const watcher=new ResizeObserver(size);watcher.observe(button);size();
 stopYan=()=>{done=true;cancelAnimationFrame(id);watcher.disconnect();button.onpointermove=button.onpointerleave=button.greet=null};
 button.onpointermove=e=>{const r=button.getBoundingClientRect();target=2*(e.clientX-r.left)/r.width-1};
 button.onpointerleave=()=>target=0;
 button.greet=()=>{if(performance.now()-call<2200)return;call=performance.now();chime(true);
  quote.classList.add('yan-speaking');
  quote.textContent='「'+memo[1]+'」';
  if(motionOn())halo.animate([{filter:'brightness(1)'},{filter:'brightness(2) drop-shadow(0 0 9px #ffc124)'},{filter:'brightness(1)'}],{duration:1450});
 };
 const orb=document.createElement('canvas');orb.width=orb.height=160;
 const og=orb.getContext('2d'),grad=og.createRadialGradient(80,80,0,80,80,80);grad.addColorStop(0,'#fff9cd');grad.addColorStop(.22,'#ffca4b9e');grad.addColorStop(1,'#ff8d0200');og.fillStyle=grad;og.fillRect(0,0,160,160);
 const light=(x,y,r,a)=>{g.save();g.globalAlpha=a;g.globalCompositeOperation='lighter';g.drawImage(orb,x-r,y-r,r*2,r*2);g.restore()};
 function stroke(d,color,w,fill){const p=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(p)}if(color){g.lineWidth=w;g.strokeStyle=color;g.stroke(p)}}
 function koi(x,y,angle,s,t){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s);
  light(2,0,108,.46);
  const wave=sin(t*6);
  const foil=g.createLinearGradient(0,-22,0,21);foil.addColorStop(0,'#ffcc5a');foil.addColorStop(.42,'#fff6b4');foil.addColorStop(.64,'#ffae16');foil.addColorStop(1,'#cc520c');
  g.save();g.translate(-36,0);g.rotate(wave*.5);
  stroke('M3 0C-9 -15 -35 -5 -53 -29C-51 -12 -38 -4 -23 -1Q-45 4 -55 24Q-35 11 -19 15Q-7 14 3 0Z','#fff4b6',1.9,foil);
  stroke('M0 0Q-37 0 -44 -18M0 0Q-26 1 -45 15','#fff9d5',1.6);g.restore();
  stroke('M-32 -5Q-9 -17 -27 -33Q6 -29 21 -14','#fffac5',1.7,foil);
  stroke('M-44 0Q12 -41 46 0C17 36 -13 4 -44 0Z','#fffadb',2,foil);
  stroke('M19 -13Q9 -1 22 13M5 -14Q-6 -7 2 0Q-5 5 3 12M-6 -11Q-17 -5 -9 0Q-14 5 -9 9M-19 -8Q-28 0 -20 6M39 5Q46 18 59 8','#fffecf',1.9);
  g.save();g.translate(10,6);g.rotate(.27*wave);stroke('M0 0Q-27 2 -40 30Q-18 30 0 0','#fff8b7',2,foil);g.restore();
  g.beginPath();g.arc(30,-3,3.8,0,TAU);g.fillStyle='#642909';g.fill();g.lineWidth=1.3;g.strokeStyle='#fffdd1';g.stroke();g.restore();
 }
 function eyelids(open){
  if(open<=0)return;
  g.save();g.globalAlpha=open;
  stroke('M590 255Q623 245 648 263L653 279Q610 279 590 255',null,0,'#e7ad93');
  stroke('M592 255Q613 274 648 273M590 253L603 263','#481b19',4.5);
  stroke('M678 283Q692 270 707 282L698 299L681 292Z',null,0,'#df9b81');
  stroke('M679 286Q688 297 704 290','#471612',3.5);g.restore()
 }
 function piece(key,r,x=0,y=0,after){
  let j=yanRig[key];g.save();g.translate(j.x+x,j.y+y);g.rotate(r);g.translate(-j.x,-j.y);g.drawImage(j.sheet,0,0);if(after)after();g.restore()
 }
 function draw(now){
  if(done||!button.isConnected||profile.hidden||!document.body.classList.contains('in-ledger')){stopYan();return}
  id=requestAnimationFrame(draw);
  if(document.hidden||dlg.open||!cv.width||!cv.height||!yanArt.naturalWidth)return;
  const active=motionOn();
  if(now-last<(active?30:160))return;last=now;
  if(!yanRig)yanRig=makeYanRig();
  const t=active?(now-start)/1000:0,elapsed=(now-call)/1000,u=active?min(1,max(0,elapsed/2.55)):1,orbit=u*u*(3-2*u),salute=sin(PI*u);
  if(elapsed>3.5&&quote.classList.contains('yan-speaking')){quote.classList.remove('yan-speaking');quote.textContent='「'+memo[0]+'」'}
  lean+=.09*((active?target:0)-lean);
  const portrait=matchMedia('(max-aspect-ratio:11/10)').matches;
  const w=cv.width,h=cv.height,scale=min(w/1090,h/(portrait?1120:1145)),rise=active?exp(-t*4.5):0;
  const cx=w*.5-(portrait?539:548)*scale,cy=h*(portrait?.071:.042)+rise*h*.075;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.setTransform(scale,0,0,scale,cx,cy);
  const breath=sin(t*1.92),sway=sin(t*1.24),lift=salute*salute;
  const confidence=grace,arm=-.02*breath-(.055+.052*confidence)*lift-.024*lean+.056*(1-confidence);
  const palmX=666+212*cos(arm)+239*sin(arm),palmY=720+212*sin(arm)-239*cos(arm)-8*breath;
  const fishX=palmX+17*cos(t*1.57)-347*(1-cos(orbit*TAU)),fishY=palmY-150+22*sin(t*2)-185*sin(TAU*orbit)+177*salute;
  const depth=1.08+.08*sin(t*1.6)-.54*sin(TAU*orbit)+1.4*lift;
  function swim(){
   const heading=PI+sin(t*1.9)*.16-TAU*orbit;
   for(let i=0;i<17;i++){const q=i/17;light(fishX-depth*(45+q*130)*cos(heading),fishY-depth*(45+q*130)*sin(heading)+depth*sin(6*q+t*4)*(8+q*21),depth*(9-q*5),.83*(1-q))}
   koi(fishX,fishY,heading,depth,t)
  }
  if(u>.055&&u<.47)swim();
  g.save();g.translate(17*lean+3*sway,-7*breath);g.translate(545,1100);g.rotate(.005*sway+.012*lean);g.translate(-545,-1100);
  piece('hair',.047*sin(2*t-.35)+.034*sway+.035*lean+.028*lift,10*lean-17*lift,-4*breath+6*lift);
  piece('scarf',.055*sin(t*2.24)+.023*sin(4.1*t)-.045*lift);
  g.drawImage(yanRig.base,0,0);
  const blink=active?max(0,1-abs((t+1.2)%4.45-2.83)/.122):0;
  piece('head',.017*sin(t*1.62)+lean*.041-.069*lift+.05*(1-confidence),0,-4*breath,()=>{eyelids(blink);light(556,105,32,.27+.2*breath);light(525,406,20,.3+.24*sway)});
  piece('arm',arm,0,-2*breath);
  g.restore();
  if(cx>0){g.save();g.globalCompositeOperation='destination-in';const fade=g.createLinearGradient(4,0,150,0);fade.addColorStop(0,'transparent');fade.addColorStop(1,'black');g.fillStyle=fade;g.fillRect(-cx/scale-1,-cy/scale-1,w/scale+2,h/scale+2);g.restore()}
  light(palmX+15*lean,palmY-11,109+53*lift,.38+.14*sway+.28*lift);
  if(u<=.055||u>=.47)swim();
  for(let i=0;i<5;i++){
   const f=(i*.618+t*(.087+.017*(i%3)))%1,z=1+.6*sin(f*TAU+i),lx=(i%2?920:125)+112*sin(8*f+i),ly=f*1290-60;
   g.save();g.translate(lx,ly);g.rotate(i+t*1.55);g.scale(z,z*cos(i+t*1.47));g.globalAlpha=.93*sin(f*PI);
   const leaf=g.createLinearGradient(0,-27,5,20);leaf.addColorStop(0,'#ffb743');leaf.addColorStop(.48,'#e84918');leaf.addColorStop(1,'#8c1009');
   stroke('M0 13L-20 12L-13 6L-28 -5L-12 -4L-16 -19L-5 -10L0 -31L5 -10L15 -19L12 -5L27 -6L15 5L19 11Z','#ffc768',.95,leaf);
   stroke('M0 26V-23M0 9L-18 -2M0 9L18 -2','#ffb341',1.1);g.restore()
  }
  for(let i=0;i<39;i++){
   const f=(i*.713+t*(.057+(i%4)*.024))%1;
   const x=545+sin(i*1.14+f*1.3)*523+40*sin(t+i),y=1240-f*1240,bright=(.54+.42*sin(5*t+i))*sin(f*PI);
   if(x>440&&x<745&&y<460)continue;
   light(x,y,5+i%5*3,bright);
   if(i%5===1){g.save();g.translate(x,y);g.rotate(t*.6+i);g.globalAlpha=bright;g.fillStyle='#ffefa1';g.fillRect(-1,-10,2,20);g.fillRect(-7,-1,14,2);g.restore()}
  }
 }
 id=requestAnimationFrame(draw)
}


const robeFiles=["assets/image/e786974188c039ce638e.png","assets/image/67197824b4aa7afac379.png","assets/image/184ab9c8cbdcb1c1af6a.png"];

// 沈砚的十二界行装。章节取自当前地图，预览从不改动战局。
const guises=[
 ['烬羽行衣','炉火燎原','#ff963b','本路全体','小满把纸鱼塞进沈砚掌心。她用丹凰留给她的一点火种点亮鱼鳞，火光便展开了双翼。','丹凰借给沈砚火种。她自己施术消耗真气，不耗丹凰的助阵次数。'],
 ['白芦渡衣','回潮引灯','#4ae3fa','本路击退','沈砚换上摆渡人的水袖。她把一盏灯放回逆流，水面便现出失踪渡船的航迹。','灯过水面，潮头把敌人推回上游。'],
 ['青简墨衣','落笔成双','#91e5aa','首尾双印','知微教沈砚辨认纸傀的伪笔。她在名册两端各落一印，藏在假字里的敌影无处遁形。','两端各落一印。若本路只剩一敌，两印合在它身上。'],
 ['月镜霓裳','镜中回响','#d7a6ff','本路与对路','沈砚举起镜民托付的银镜，看见另一路上也有个自己，正等她一同出手。','一、五路互映，二、四路互映，第三路的倒影会原路折返。'],
 ['听雪铃衣','霜铃止步','#94e9ff','本路冰封','雪庭把钟声藏进冰里。沈砚每次摇铃，封住声音的寒气就沿着地面漫出去。','冰只能封住脚步，敌人仍会在推进时行动。'],
 ['赤砂星衣','七曜坠星','#ffc34c','追击强敌','照川把星图背面留给沈砚。她在上面标出最亮的一颗星，借它指认最强的敌影。','星盘先在选中路寻找生命最高的敌人，再把余光撒向同路。'],
 ['碧篁行歌','听竹生阵','#93ef68','本路生阵','沈砚按守林人的刻痕吹响竹笛。竹根认得旧路，顺着笛声破土而出。','即使选中路暂时无人，也能借笛声布阵。'],
 ['雷泽祭衣','紫霆连引','#bb99ff','跨路连锁','雷台的回声断在三座塔之间。沈砚以掌心接下第一声，让其余两声循敌影传开。','雷光会从本路最前方跳向另外两名距离最近的敌人。'],
 ['金枢匠衣','铜雀回轮','#ffba59','破甲回旋','绛璃替沈砚校过机簧。铜雀转身时，埋在轮齿里的第二道印才会亮起来。','先破前锋，再打第二名。若只有一名敌人，铜雀就回旋追击。'],
 ['沉珠鲛绡','潮珠护心','#62ffdf','攻守合一','沈砚把水洗发白的家书折进贝壳。潮珠浮起来时，一半迎敌，一半留在阵心。','即使没有敌人，也可让潮珠结成护盾。'],
 ['云阙鹤氅','千翎过云','#fff1b2','五路前锋','沈砚抬起羽扇，云阙的长风把写着名字的羽毛分送到每一条路。','各路的第一名敌人都会被羽风击中。'],
 ['归炉残剑','万名同归','#ff7855','全场共鸣','照川铺开山河，知微念出旧名，绛璃解开火印，丹凰带来第一缕火。金鲤衔着炉火游过断口，沈砚用重合的剑锋将借据钉上炉门。','四人的信物已经留在沈砚身上，助阵用尽也能施放。']
];
const ties=[
 ['照川','引路人','行卷使','七户门牌褪白后，照川仍记得每一户的方位。他答应替沈砚守住来路，沈砚则把沿途找回的名字写回他的山河图。','开战时自动为阵心加 2 点护盾。','你去认名字，来路我守着。'],
 ['知微','同窗挚友','掌谱人','小时候，沈砚和知微合抄过一本字谱。如今一人走访失名者，一人查对旧册。知微仍用当年那只纸蝶，在沈砚读错的地方停一下。','同一题思考满 12 秒，排除一个错项。拼写题改为让敌影停步 12 秒。','还记得吗？纸蝶停在错字上。'],
 ['绛璃','授印恩师','传印师','铸剑师父教沈砚辨火候，绛璃教她把火收进印里。沈砚初学时常一口气用尽真气，绛璃便留了一道回气印在她腕间。','沈砚首次成功施术后，返还 2 点真气。','这一印，记得给自己留口气。'],
 ['丹凰','结契灵兽','金羽灵兽','山门熄火那晚，沈砚从灰里捧出一枚尚有余温的卵。破壳的丹凰把第一根尾羽交给她，约好一起护送七户人家回家。','答题时若三敌同场，丹凰自动现身，全体敌人各受 2 伤。','你护过我的火，如今我护你的路。']
];
function moveDetail(i,d){
 return ['本路全体各受 '+d+' 伤','本路全体各受 '+(d-1)+' 伤，后退 0.8 格','前后各 '+d+' 伤，独敌 '+(d+1)+' 伤','本路各 '+d+' 伤，对路各 2 伤，中路额外 2 伤','本路各 '+(d-1)+' 伤，停步 5 秒','最强敌 '+(d+2)+' 伤，其余各 1 伤','本路各 '+(d-2)+' 伤，剑阵加一重，最多两重','前锋 '+d+' 伤，另两敌各 2 伤','前两敌各 '+d+' 伤，独敌 '+(d+2)+' 伤','本路各 '+(d-1)+' 伤，护盾 +2','每路前锋各 '+(d-1)+' 伤','本路各 '+d+' 伤，其余各 2 伤'][i]
}
function chapterMove(r,d){
 const i=mapInfo(r.map).realm,l=r.lane,byPos=(a,b)=>a.pos-b.pos||a.id-b.id;
 const pack=r.foes.filter(e=>e.lane===l).sort(byPos),first=pack[0];
 if(!first&&!(i===6&&r.wards[l]<2||i===9||i>=10&&r.foes.length))return false;
 let order=[];function deal(e,amount){if(e){e.hp-=amount;order.push(e.id)}}
 const all=n=>pack.forEach(e=>deal(e,n));
 switch(i){
  case 0:all(d);break;
  case 1:all(d-1);for(const e of pack)e.pos=Math.min(5.55,e.pos+.8);break;
  case 2:deal(first,pack.length>1?d:d+1);if(pack.length>1)deal(pack.at(-1),d);break;
  case 3:all(d);r.foes.filter(e=>e.lane===4-l).forEach(e=>deal(e,2));break;
  case 4:all(d-1);pack.forEach(e=>e.frost=5);break;
  case 5:{const heavy=pack.reduce((a,b)=>a.hp>=b.hp?a:b);deal(heavy,d+2);pack.filter(e=>e!==heavy).forEach(e=>deal(e,1));break}
  case 6:all(d-2);if(r.wards[l]<2){r.wards[l]++;taskProgress(r,'wards')}break;
  case 7:{deal(first,d);const left=r.foes.filter(e=>e!==first);let head=first;
   for(let j=0;j<2&&left.length;j++){
    const gap=e=>(e.pos-head.pos)**2+(e.lane-head.lane)**2;
    left.sort((a,b)=>gap(a)-gap(b)||byPos(a,b));head=left.shift();deal(head,2)
   }break}
  case 8:deal(first,pack.length>1?d:d+2);deal(pack[1],d);break;
  case 9:all(d-1);r.shield+=2;break;
  case 10:for(let j=0;j<5;j++)deal(r.foes.filter(e=>e.lane===j).sort(byPos)[0],d-1);break;
  case 11:r.foes.forEach(e=>deal(e,e.lane===l?d:2));break;
 }
 moveOrder=order;kill(r);r.notice=guises[i][1]+' · '+moveDetail(i,d);return true
}
let moveOrder=[];
const robeArt=Array.from({length:3},(_,j)=>{let sheet=new Image();sheet.src=robeFiles[j];return sheet});
function robe(i,cls=''){
 return '<canvas width="627" height="627" class="guise '+cls+'" data-costume="'+i+'" aria-hidden="true"></canvas>'
}
function chapterLink(i){
 return action('roster','<span>沈砚 · '+guises[i][0]+'</span><b>'+guises[i][1]+'　／　'+guises[i][3]+'</b><em>十二行装与同行缘起　›</em>','open-roster','data-which="'+i+'"')
}
function shortMove(i,d){
 return ['本路全体 '+d+' 伤','全路 '+(d-1)+' 伤 · 击退','首尾各 '+d+' 伤','本路 '+d+' · 对路 2','全路 '+(d-1)+' 伤 · 冻结','最强 '+(d+2)+' · 其余 1','本路 '+(d-2)+' · 阵 +1','前锋 '+d+' · 连锁 2','前两敌各 '+d+' 伤','本路 '+(d-1)+' · 盾 +2','各路前锋 '+(d-1)+' 伤','本路 '+d+' · 其余 2'][i]
}
let bookIndex=0,bookAnchor=0;
function realmChapter(){return mapInfo(view==='prep'?setup.id:view==='fight'||view==='intro'?data.run.map:data.focus).realm}
function openRoster(i){
 if(!dlg.open){previousControl=document.activeElement;bookAnchor=realmChapter();clearArrival(dlg)}
 bookIndex=i;look='ready';const hero=i<12,item=hero?guises[i]:ties[i-12],region=REGIONS[hero?i:bookAnchor],d=heroStats().slash;
 dlg.classList.add('roster-book');dlg.classList.remove('system');delete dlg.dataset.folio;
 const icon=hero?robe(i,'costume'):'<canvas class="bond-portrait" aria-hidden="true"></canvas>';
 const title=hero?'第'+['一','二','三','四','五','六','七','八','九','十','十一','十二'][i]+'章　／　'+region[0]:'同行缘起　／　'+item[2];
 const txt=hero?'<div class="species-title">沈砚　·　'+(i===bookAnchor?'本章行装':'行装预览')+'</div><h2>'+item[0]+'</h2>'+storyTabs(i)+'<p class="scene-line">'+poseNote(i)+'</p><h3>'+item[1]+' <small> X　·　2 真气</small></h3><b>'+moveDetail(i,d)+'</b><p>'+item[5]+'</p>':
 '<div class="species-title">沈砚的'+item[1]+'</div><h2>'+item[0]+'</h2><p>'+item[3]+'</p><h3>'+company[i-12].title+' <small>助战　·　'+(i-8)+'</small></h3><b>'+item[4]+'</b><p>“'+item[5]+'”</p>';
 const cells=guises.map((v,j)=>action('turn-guise',String(j+1).padStart(2,'0'),'sigil-num','data-i="'+j+'" aria-pressed="'+(j===i)+'" aria-label="'+REGIONS[j][0]+' '+v[0]+'"')).join('');
 const allies=ties.map((v,j)=>action('turn-guise',v[0]+'<small>'+v[1]+'</small>','sigil-friend','data-i="'+(j+12)+'" aria-pressed="'+(i===j+12)+'"')).join('');
 db.innerHTML='<section class="wardrobe" style="--ground:'+placeArt(mapInfo(Math.ceil((hero?i:bookAnchor)*MAP_COUNT/12)))+';--a:'+(hero?item[2]:company[i-12].colour)+'"><div class="robe-image">'+icon+'</div><div class="ward-copy"><div class="robe-top">'+title+'</div>'+txt+'<div class="robe-rail">'+cells+'</div><div class="friend-rail">'+allies+'</div><div class="guide-note">'+(hero?'行装随章节切换。答题后按 X 或点专招，每回合可施术一次。':'四位同行者各助战一次，不耗真气。答题时可点亮起的头像或按 4–7 提前召唤。')+'</div></div>'+action('closemodal','×','ward-close','aria-label="返回"')+'</section>';
 if(!dlg.open)dlg.showModal();
 if(!hero)renderSpirit(db.querySelector('canvas'),i-12,'portrait');else paintRobe(db);
 mark(db.querySelector('[data-i][aria-pressed="true"]'));lastFrame=0;syncCourtFilms();cue('page')
}
dlg.addEventListener('close',()=>{if(!dlg.open)dlg.classList.remove('roster-book')});



// A shared, jointed figure. Feet use two-link constraints, hands follow pose targets.
function yanDancer(g,t,move,phase,body,element,shift,step,alert,gap){
 const mastery=body.poise,form=body.robe,held=body.guard,rooted=body.still,forward=body.press;
 const {sin,cos,min,max,PI,atan2,hypot,sqrt,abs}=Math,tau=PI*2;
 const sat=x=>min(1,max(0,x)),ease=u=>(u=sat(u),u*u*(3-2*u)),beat=(a,b,c,d)=>ease((phase-a)/(b-a))*(1-ease((phase-c)/(d-c)));
 const p=sat(phase),s=sin(t*2.7),u=sin(t*2.13),live=move>=0&&phase<1,turn=live?ease((p-.15)/.53):0;
 const wind=live?beat(0,.12,.17,.4):0,strike=live?beat(.14,.34,.51,.93):0,recover=live?beat(.56,.72,.75,.99):0;
 const jump=live&&[2,3,5,8].includes(move)?4*sat((p-.13)/.62)*(1-sat((p-.13)/.62)):0;
 let dx=0,dy=-84+2*s,lean=.06+.025*u,roll=0,left=[-28,0],right=[28,0],handA=[30,-48+2*s],handB=[-15,-10+3*u],gaze=0;
 if(live){
  dx=-14*wind+21*strike;dy+=(14-5*mastery)*wind+(7-5*mastery)*recover-64*jump;lean+=-.18*wind+.22*strike;
  handA=[31-28*wind+27*strike,-48+36*wind-4*strike];handB=[-14+22*wind-33*strike,-10-26*strike+5*wind];
  switch(move){
   case 0:dx+=15*strike;right=[28+45*strike,0];lean+=.17*strike;handA[1]-=16*strike;break;
   case 1:dx-=21*strike;lean-=.3*strike;handB=[-15+26*strike,-12-63*strike];handA=[29+8*strike,-42-43*strike];left[0]-=14*strike;right[1]-=21*strike;break;
   case 2:dx+=54*jump;dy-=13*jump;lean+=.24*jump;right=[28+dx+18*jump,-57*jump];left=[-28+.4*dx,-40*jump];handA[1]+=25*strike;handB=[-12-31*jump,-12-60*jump];break;
   case 3:dx+=30*jump;roll=tau*turn;lean-=.4*jump;left=[-29+dx-32*jump,-65*jump];right=[28+dx+22*jump,-72*jump];handA[1]-=15*jump;handB[1]+=15*jump;break;
   case 4:dy+=24*strike;left[0]-=17*strike;right[0]+=45*strike;lean+=.42*strike;handA=[32-24*wind-10*strike,-42-49*wind+44*strike];handB=[-13-38*strike,-12-36*strike];break;
   case 5:dy-=34*jump;dx-=20*jump;lean-=.31*jump;gaze=-.18*jump;handA=[26-8*wind+19*strike,-45-38*strike];handB=[-14-35*strike,-10-57*strike];left=[-28+dx,-93*jump];right=[27+dx,-133*jump];break;
   case 6:dx=-24*strike;lean=-.34*strike;dy+=17*strike;left[0]-=28*strike;handA=[12,-71];handB=[24,-59];break;
   case 7:dy+=15*strike;dx=7*strike;lean=.12*strike;handA=[48,-62];handB=[37,-39];right[0]+=22*strike;break;
   case 8:dx+=52*jump;lean=.46*jump;left=[-29+dx-31*jump,-66*jump];right=[27+dx,-84*jump];handA=[-15,-22];handB=[-40,-55];break;
   case 9:dx=-12*strike;lean=-.14*strike;handA=[12,-44+14*u];handB=[22,-34];dy+=8*strike;break;
   case 10:dx+=8*strike;dy+=7*strike;right[0]+=21*strike;lean-=.18*strike;handA=[35+19*strike,-38+14*strike];handB=[16,-51-41*strike];break;
  }
 }
  const experience=mastery,settled=live?1-beat(0,.14,.68,1):1;
 const sway=sin(t*1.23+.17*sin(t*2.4)),breath=sin(t*(1.9-experience*.32));
 if(live){
  const easeHand=(hand,x,y)=>[x+(hand[0]-x)*(1-settled),y+(hand[1]-y)*(1-settled)];
  handA=easeHand(handA,30,-48+2*s);handB=easeHand(handB,-15,-10+3*u)
 }
 const cadence=step*tau*Math.min(2,Math.ceil(gap/2)),stride=sin(cadence)*shift;
 const focus=alert*settled;dy+=settled*(6*rooted+2*held);handB[1]-=settled*18*held;handA[0]+=settled*(forward*8-held*7);lean+=settled*(forward*.075-held*.052);left[0]-=settled*9*rooted;
 left[0]+=stride*23-7*focus;right[0]-=stride*22-6*focus;
 left[1]-=max(0,-stride)*23;right[1]-=max(0,stride)*22;
 dy+=settled*(3+focus*7-2*experience+breath*1.4)+shift*(4-6*abs(sin(cadence)));
 dx+=settled*(sway*(3-experience)+focus*4)+stride*6;
 lean+=settled*(.10*(1-experience)+focus*.09+.014*sway)+.15*shift;
 gaze+=settled*(.081*(1-experience)-focus*.07+.023*cos(t*1.05));
 handA[0]+=settled*(experience*6+stride*13+focus*4);
 handA[1]+=settled*(13-14*experience-11*focus+breath*3-stride*8);
 handB[0]+=settled*(8*(1-experience)-stride*18+16*focus);
 handB[1]+=settled*(-6+2*breath-22*focus);

 const hue=element||'#ffb750',dark='#15182b',trim=['#edb264','#ecdbb6','#cdad67','#dcb7ff','#dbe8f7','#edb45a','#d4c988','#bbabfa','#e9b56d','#afedee','#fff9d6','#edb264'][form],fabric=['#263455','#257f89','#174e36','#5c387e','#97acce','#2b2954','#688556','#352360','#241c23','#2495a1','#9faeca','#263455'][form],ivory=['#fff0da','#cfedf3','#f2e5c3','#ccaadd','#fafbff','#d48025','#f4e8b9','#5c4983','#d9b786','#cfeaf1','#fffbee','#fff0da'][form];
 function path(d,fill,stroke,w=1){const v=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(v)}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(v)}}
 function ellipse(x,y,w,h,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fill()}
 function link(a,b,l,m,side){
  const x=b[0]-a[0],y=b[1]-a[1],d=min(l+m-.02,max(abs(l-m)+.01,hypot(x,y))),r=atan2(y,x),k=(d*d+l*l-m*m)/(2*d),z=sqrt(max(0,l*l-k*k))*side;
  return [[a[0]+cos(r)*k-sin(r)*z,a[1]+sin(r)*k+cos(r)*z],[a[0]+cos(r)*d,a[1]+sin(r)*d]]
 }
 function at(a,b,fn){g.save();g.translate(...a);g.rotate(atan2(b[1]-a[1],b[0]-a[0]));fn(hypot(b[0]-a[0],b[1]-a[1]));g.restore()}
 function leg(foot,back){
  const a=[back?-7:6,0],dest=[foot[0]-dx,foot[1]-dy-6], [k,f]=link(a,dest,44,45,-1);
  at(a,k,len=>{path('M-5 -11Q18 -17 '+len+' -7l0 15Q12 17 -4 12Z',back?'#17213c':'#29334b',dark,2)});
  at(k,f,len=>{path('M-6 -7L'+len+' -4v10L-5 9Z','#26223a','#100e1d',1.8);path('M2 -7L9 8M11 -7L18 6M21 -6L25 6',null,trim,1.6)});
  g.save();g.translate(...f);g.rotate(back?.36*jump:-.31*jump);path('M-5 -5Q2 -7 6 -1L16 3Q18 7 10 7H-6Z','#19121e',trim,1.25);g.restore()
 }
 function sleeve(back,b){
  const a=[back?-4:4,-45], [el,end]=link(a,b,29,32,1);
  at(a,el,len=>{
   const shade=g.createLinearGradient(0,-12,0,15);shade.addColorStop(0,back?fabric:ivory);shade.addColorStop(.4,back?'#232036':'#d7bda3');shade.addColorStop(1,back?'#141528':'#a0756a');
   path('M-6 -9Q14 -13 '+(len+6)+' -11L'+(len+6)+' 13Q7 15 -5 8Z',shade,dark,1.45);
   path('M4 -10L12 0L4 9M7 -10L16 0L8 10',null,trim,1.2)
  });
  at(el,end,len=>{
   path('M-7 -9L8 -11L14 9L-6 12Z',back?fabric:ivory,dark,1);
   path('M6 -8L'+(len-2)+' -4v9L7 8Z',fabric,trim,1.8);
   path('M12 -6L19 0L12 7M23 -5L23 5',null,trim,1.8);
   g.translate(len,0);path('M-3 -4Q3 -4 4 -7L8 -7L6 -3L15 -2Q16 1 7 3L-2 4Z','#ffd3ac','#5c2c23',1)
  });
  if(live&&strike>.05&&(!back||strike>.23)){g.save();g.translate(...end);g.globalCompositeOperation='lighter';let r=3+strike*20+1.5*s;const a=g.createRadialGradient(0,0,0,0,0,r);a.addColorStop(0,'#fffbd1');a.addColorStop(.23,hue+'b0');a.addColorStop(1,hue+'00');ellipse(4,0,r,r,a);g.restore()}
 }
 function ribbon(x,y,len,width,bend,A,B){
  let q=new Path2D();for(const dir of [1,-1])for(let j=0;j<=22;j++){
   let f=(dir===1?j:22-j)/22,v=y+f*bend+f*(6+4*shift)*sin(3.1*t-6*f+len*.1)+dir*width*(1-.5*f+sin(f*8)*.19);
   q.lineTo(x-f*len,v)
  }q.closePath();g.fillStyle=A;g.fill(q);g.strokeStyle=B;g.lineWidth=1;g.stroke(q)
 }
 g.save();g.lineJoin='round';g.lineCap='round';
// The flourish follows the body's motion in joint space.
 if(live&&phase>.12&&phase<.92&&[1,2,3,4,5,6,9].includes(move)){
  g.save();
  const f=sat((p-.12)/.8),glow=sin(f*PI)**.76;
  g.globalAlpha=glow;g.globalCompositeOperation='lighter';
  function light(x,y,d,col=hue){
   const shine=g.createRadialGradient(x,y,0,x,y,d);shine.addColorStop(0,'#ffe9a9');shine.addColorStop(.22,col+'9a');shine.addColorStop(1,col+'00');ellipse(x,y,d,d,shine)
  }
  function arc(x,y,d,a,b,w,color){g.beginPath();g.arc(x,y,d,a,b);g.lineWidth=w;g.strokeStyle=color;g.stroke()}
  if(move===1){
   g.translate(61+12*strike,-132-78*glow);
   light(0,0,60,'#ff9229');g.globalCompositeOperation='source-over';
   g.rotate(.12*cos(f*tau));ellipse(0,0,16,21,'#f49126');
   path('M-9 -20Q-6 -42 8 -20M-6 -18Q-15 0 -6 18M6 -18Q15 0 6 18M0 -18V18M0 18L3 34',null,'#823321',1.5);
   path('M-12 -21H12V-16H-12ZM-10 17H10V21H-10Z','#9a3616','#ffe4a0',1.1);g.globalCompositeOperation='lighter';light(0,0,21)
  }else if(move===3){
   for(let j=0;j<3;j++){let a=roll+j*tau/3;arc(dx,dy,106+j*4,a-1.68,a,7,hue+'64');arc(dx,dy,101+j*4,a-1.42,a,1.8,'#fff5d6');light(dx+105*cos(a),dy+105*sin(a),16)}
  }else if(move===5){
   g.translate(dx,dy-3);g.rotate(-.17);
   for(const side of [-1,1]){
    g.save();g.scale(side,1);
    for(let j=0;j<8;j++){
     g.save();g.rotate(-.68+j*.173+.19*cos(t*6));
     g.scale(glow*(1-.05*j),1);
     path('M10 -22Q87 -5 172 -39Q103 15 10 -22','#ff8b1e62','#ffdd88b0',1.5);g.restore()
    }g.restore()
   }
  }else if(move===4){
   g.translate(89,-8);light(0,0,51);g.scale(1,.34);
   for(let j=0;j<3;j++)arc(0,0,(j+1)*38*f+20,0,tau,j===0?9:3,hue);
  }else if(move===6){
   arc(-10,-91,90,-1.16,1.16,5,hue);arc(-10,-91,99,-1,1,2,'#ffdb92');
   path('M30 -158Q133 -88 30 -24Q115 -88 30 -158',hue+'60');light(84,-90,22)
  }else if(move===2||move===8){
   for(let j=0;j<4;j++){let v=j*14+dy;path('M'+dx+' '+v+'q-80 -20 -195 40q96 -73 195 -40',hue+'33',hue+'8f',1.1)}
  }else if(move===9){
   light(19,-123,18+30*glow);arc(19,-123,18+15*glow,t*3,t*3+5,2,hue)
  }else{
   const y=move===0?-125:move===7?-108:-88;
   g.translate(47+f*137,y);
   g.rotate(move===10?-1.18:move===7?0:.57);
   path('M-62 -68Q66 -4 -54 66Q32 -6 -62 -68',hue+'a5',hue,1.2);
   light(0,0,22)
  }
  g.restore()
 }

 ellipse(dx*.58,1,45-17*jump,6,'#05081c80');
 if(live&&strike>.01&&[4,5].includes(move)){
  g.save();g.globalAlpha=strike;g.strokeStyle=hue;g.lineWidth=1.8;
  for(let k=0;k<3;k++){g.beginPath();g.ellipse(dx,0,48+k*21+30*recover,6+4*k,0,t*3+k,t*3+k+5.4);g.stroke()}g.restore()
 }
 g.translate(dx,dy);g.rotate(roll);
 leg(left,true);leg(right,false);
 const drift=6*sin(t*2.4)-28*strike-15*jump-17*shift;
 path('M-10 -6Q-31 25 '+(-54+drift)+' 57Q-17 79 21 51L10 -5Z',fabric,trim,1.5);
 path('M-4 0Q-11 41 '+(-43+drift)+' 61Q-9 59 8 41L6 -3Z',ivory,'#be8f5e',1);
 path('M0 -3Q11 12 '+(19+15*strike)+' 43L8 54L-5 0Z',fabric,trim,1.7);
 g.rotate(lean);
 const tail=78+17*strike+6*forward,flow=43+6*sin(t*2)-38*strike-22*shift;
 ribbon(-13,-78,tail,10,flow,'#160f1f','#be8d64');ribbon(-10,-76,tail*.9,6,flow+13,'#382133','#805044');
 if([2,3,7,9,10,11].includes(form))ribbon(-20,-78,tail,1,flow+3,trim,trim);
 ribbon(-9,-48,tail*1.13,7,flow*.65+6,['#ac291b','#8dced6','#416c49','#9c67c6','#c9daef','#db741e','#566a3c','#7853a2','#775532','#47b2c9','#e8e7fc','#ac291b'][form],trim);
 ribbon(-9,-47,tail*.84,3,flow+19,form===0||form===11?'#f5481e':ivory,trim);
 sleeve(true,handB);
 path('M-7 -54Q-25 -47 -12 -23L-15 -1L13 3L12 -21Q24 -35 10 -50Z',fabric,dark,2);
 path('M-5 -54L14 -24L6 -50M14 -42L-12 -15L-10 -6L17 -31Z',ivory,trim,1.2);
 path('M-15 -14Q0 -8 14 -14V-6Q1 -1 -15 -6Z','#942120',trim,2);
 ellipse(4,-8,5,5,trim);ellipse(4,-8,3,3,'#008f88');
 if([4,8,10].includes(form))path('M-18 -41L-30 -53L-8 -52L4 -46L-4 -33Z',dark,trim,2);
 if(form===8||form===10)path('M-19 -43L-30 -61L-8 -53L1 -47L-10 -40L-21 -52Z',trim,'#8f4222',1.2);
 path('M-6 -62L-5 -48L6 -45L9 -63Z','#f9b587','#7c402a');
 g.save();g.translate(0,-70);g.rotate(-lean*.68+gaze+.05*s);
 ellipse(0,-2,19,23,'#1e1324');ellipse(-12,-20,12,10,'#241527');
 if(yanArt.naturalWidth){
  g.save();g.beginPath();g.ellipse(1,0,20,23,-.16,0,tau);g.clip();g.drawImage(yanArt,412,102,344,330,-23,-24,46,46);g.restore()
 }else ellipse(5,0,14,17,'#ffcfa9');
 path('M-20 -10Q-16 -25 4 -22Q-9 -15 -17 13L-15 24Q-26 9 -20 -10Z','#251729','#5d3d36',.8);
 path('M-23 -18L-18 -26L-12 -25L-8 -19Z','#e54a17',trim,1.6);
 for(let j=0;j<1;j++){g.save();g.translate(-13+4*j,-20);g.rotate(-1+.32*j);path('M-3 0L0 -11L4 -1Z',trim,'#7d450d',.6);g.restore()}
 ellipse(-10,-22,3,3,hue);g.restore();
 path('M-17 -54Q-5 -48 14 -48L12 -40Q-4 -39 -21 -46Z',form===0||form===11?'#e33d1c':ivory,trim,1.4);
 sleeve(false,handA);g.restore();
 if((move===3||move===5)&&live&&strike>.05){
  for(let i=0;i<3;i++){
   let a=t*1.8+tau*i/3;
   g.save();g.translate(dx+66*cos(a),dy-28+25*sin(a));g.rotate(a);g.globalAlpha=.52*strike;
   path('M0 -6L3 0L0 6L-3 0Z',hue,'#ffedaa');g.restore()
  }
 }
}




// Remember choices the player has actually made. No chapter or rank implies an event.
const pastScenes=[
 [
  ['袖口熏黑了一块。回来路上才闻见。','明早找块薄竹片，把灯罩补上。','风从哪边来？灯罩给我看看。'],
  ['数来数去，总觉得少一个。后来才想起来，没算我自己。','下回我走后头。','前头慢些。我去数数后面的人。']
 ],
 [
  ['他摊开半张图，我才看出来，路在折痕里。','把两张图缝起来吧。','那头有人。等一下，我也拉两下。'],
  ['收绳时摸到个谢结。我没舍得解。','你看，是这么打的。','先把桩打稳。绳上还有人呢。']
 ],
 [
  ['最后那一笔，差点被雨冲掉了。','夹两张干纸进去，明早再翻。','油布铺这儿。先别揭那页纸。'],
  ['喊到第三遍，才有人轻轻应了一声。','记下了。下回，等久一点。','别急着往下念。再等一声。']
 ],
 [
  ['车修好了。那两个不肯先走的，挤在一张凳上。','下次得多带一根车轴。','后面那辆车，轮子还转得动吗？'],
  ['我眨了眨眼。远处的火也眨了两下。','你也看见了吧？','旗再举高些，让烟那头也看得见。']
 ],
 [
  ['他把手按回去，连小指的弯儿都合得上。','那块泥，先别碰。','谁有一盏灯？我想照照匣子底下。'],
  ['封泥翻过来，底下还藏着一道指纹。','搁在软布上吧。','把布递给我。边上那圈泥也得留着。']
 ],
 [
  ['他们拿那块石头压纸。还挺平。','别收了。留给他们写字吧。','旗底下有响动。我去前面挡一下。'],
  ['那根旗杆横过来，正好够两个人并排走。','桥那头，得有人接一把。','这边留条空路，等人出来。']
 ]
];
function oldRoad(){
 if(!data.footprints){
  const notes={};
  for(const h of [...(data.history||[])].reverse()){
   if(h.kind!=='campaign'||!h.win||h.decision==null)continue;
   const m=mapInfo(h.map);notes[m.mission]={map:h.map,pick:h.decision}
  }
  data.footprints={notes,habits:{},last:null}
 }
 return data.footprints
}
function settleMemory(r){
 const road=oldRoad(),m=mapInfo(r.map);
 if(r.kind==='campaign'&&r.win&&r.decision!=null)road.notes[m.mission]={map:r.map,pick:r.decision};
 road.last={map:r.map,win:r.win,kind:r.kind,pick:r.decision,help:r.lastFriend,cast:r.lastArt,recovered:r.recovered,miss:r.mistakes.length>0}
}
function oldVoice(m,r){
 const n=oldRoad().notes[m.mission];
 if(!n||n.map===m.id)return '';
 const line=pastScenes[m.mission][n.pick][2];
 return '<p class="old-voice">沈砚　「'+line+'」</p>'
}
function afterRoad(){
 const road=oldRoad(),last=road.last||data.history?.[0];
 if(!last)return ['这木牌的边角，有点扎手。','嗯，名字在背面。'];
 const m=mapInfo(last.map),pick=last.pick??last.decision;
 if(!last.win)return [m.title+'那条路，我还记得。','先歇一会儿吧。'];
 if(last.kind==='campaign'&&pick!=null)return pastScenes[m.mission][pick];
 if(last.recovered)return ['上回卡在这儿，今天倒是顺口了。','先把这行遮住，让我再念一遍。'];
 if(last.miss)return ['有几处还得回去看一眼。','纸条夹在这儿，翻开就能找着。'];
 if(last.help===1)return ['纸蝶停的地方，我用指甲掐了个印。','小时候我俩就这么传纸条。'];
 if(last.cast==='shield')return ['护印散了，掌心还热着。','你摸摸。'];
 if(last.cast==='ward')return ['阵脚收干净了。','嗯，路留给过夜的人。'];
 if(last.cast==='slash'&&last.help===2)return ['绛璃给的那道印，刚才亮了一下。','在这儿。袖口往上两寸。'];
 if(last.help===3)return ['发梢上又粘了根绒羽。','别吹，留着夹书。'];
 if(last.kind!=='campaign')return ['这几页翻得边儿都卷了。','书放这儿就好。'];
 return [m.title+'，记在这一页。','你看，墨还没干。']
}
function practise(key){
 const h=oldRoad().habits;
 h[key]=(h[key]||0)+1
}
function familiar(key){
 const n=oldRoad().habits[key]??(key==='ward'?data.counts.wards||0:key==='strike'?data.counts.combo||0:0);
 return n/(n+(key==='strike'?82:14))
}
function rememberHit(r,target){
 const rec=data.book[r.ids[r.turn]];
 if(rec&&(rec.err||rec.hint)&&r.result.outcome==='hit')r.recovered=true;
 practise('strike');
 if(target)practise(target.pos<1.9?'close':'reach')
}
function respond(before,r,kind){
 if(!actor||actor.run!==r||!motionOn())return;
 const a=actor,now=performance.now();
 const target=before.foes.filter(o=>o.ref.lane===before.lane).sort((x,y)=>x.pos-y.pos)[0];
 const d=target?.pos??6,close=d<1.9,combo=kind==='hit'&&r.streak%3===0,impact=before.hp>r.hp||before.shield>r.shield;
 const h=oldRoad().habits,wards=h.ward||0,shields=h.shield||0,slashes=h.slash||0;
 const guard=shields>=3&&shields>Math.max(slashes,wards),root=wards>=3&&wards>Math.max(slashes,shields);
 let k=-1,span=590;
 if(kind==='hit'){
  const finish=target&&target.ref.hp<=0,heavy=target&&(target.ref.boss||target.hp>heroStats().attack*2);
  if(!target&&!combo)k=9;
  else if(combo&&r.streak>=6&&before.foes.length>2&&target?.ref.boss)k=5;
  else if(combo&&before.foes.length>=3&&!root&&!guard)k=3;
  else if(combo)k=root?4:guard||d<3.7?7:2;
  else if(close)k=finish&&root?4:a.lastHit===0||guard&&a.lastHit!==10?10:0;
  else if(heavy)k=a.lastHit===7?0:7;
  else if(d>3.9&&finish&&!guard&&!root&&a.lastHit!==2&&a.shift>0&&now-a.shift<1200)k=2;
  else if(target.hp<=heroStats().attack&&a.lastHit!==10)k=10;
  else k=a.lastHit===0?7:0;
  a.lastHit=k;
  span=(combo?910:640)-familiar(close?'close':'reach')*78+(k===2?105:0)
 }else if(kind==='slash'){
  const school=[0,10,7,1,2,0,3,2,4,7,5,5][mapInfo(r.map).realm];
  k=school===2&&close?10:school;span=890-80*familiar('slash')
 }else if(kind==='shield'){k=6;span=660-110*familiar('shield')}
 else if(kind==='ward'){k=r.wards[r.lane]===2||root?4:7;span=710-130*familiar('ward')}
 else if(kind==='hint'){k=1;span=850}
 else if(impact){k=6;span=480-85*familiar('shield')}
 else if(kind==='miss'){k=9;span=390}
 if(k<0)return;
 a.move={k,start:now,span,reach:kind==='hit'&&target&&!combo&&k!==2?Math.min(58,Math.max(0,(d-.85)*23)):0};
}

function heroTier(){return MERIT_RANKS.findIndex(a=>a[0]===meritRank().floor)}
function learnHit(r,target){
 const lv=heroTier(),used=r.growthUsed??={};
 const oldQ=r.qi,oldS=r.shield;
 function grant(n,ok,fn){if(n<=lv&&!used[n]&&ok){used[n]=true;fn()}}
 grant(1,r.streak===2,()=>r.qi++);
 grant(2,target&&target.hp<=0,()=>r.shield++);
 grant(3,r.streak===3,()=>{r.foes.forEach(e=>e.hp--);r.result.text=r.result.text.replace('全场 2 伤','全场 3 伤')});
 grant(4,r.hp>0&&r.hp<r.max,()=>{r.hp++;r.result.text+=' · 阵心 +1'});
 grant(5,r.streak===6,()=>{r.qi+=2;r.shield++});
 if(r.qi>oldQ)r.result.text=r.result.text.replace('真气 +2','真气 +'+(2+r.qi-oldQ));
 if(r.shield>oldS)r.result.text+=' · 护盾 +'+(r.shield-oldS)
}
function showPassage(r){
 const m=mapInfo(r.map),c=CHAPTERS[m.realm],slot=memoryIndex(r);
 modal(c[0],'<div class="cat-cover" style="--bg:'+placeArt(m)+'"></div><p class="kicker">'+c[1]+'</p>'+[0,1].map(i=>(data.seenMemories||[]).includes(m.realm*2+i)?'<blockquote>'+c[i+3]+'</blockquote>':'').join('')+'<p>'+placeInfo(m).memory+'</p>'+((data.readLetters||[]).includes(m.realm)?'<h3>'+LETTERS[m.realm][0]+'</h3><p>'+LETTERS[m.realm][1]+'</p>':'')+decisionPanel(r,m))
}
let rigFrame=0,actor=null;
function followLane(r){
 if(!actor||actor.run!==r||actor.dest===r.lane)return;
 const a=actor;
 a.from=a.y;a.dest=r.lane;a.shift=performance.now();a.duration=185+Math.abs(a.dest-a.y)*79-familiar('step')*41
}
function drawHero(r){
 cancelAnimationFrame(rigFrame);
 if(!actor||actor.run!==r)actor={run:r,from:r.lane,y:r.lane,dest:r.lane,robe:mapInfo(r.map).realm,lastHit:-1,shift:0,duration:1,lean:0};
 const a=actor;
 a.poise=familiar('strike');a.still=familiar('ward');a.guard=familiar('shield');a.press=familiar('slash');followLane(r);
 const c=document.createElement('canvas'),stack=main.querySelector('.lane-stack');
 c.className='live-hero';c.setAttribute('aria-hidden','true');stack.append(c);
 const g=c.getContext('2d'),tone=guises[mapInfo(r.map).realm][2];
 let w=0,h=0,unit=0,startX=0,last=-1000;
 function frame(now){
  if(!c.isConnected||view!=='fight'){if(view!=='fight')actor=null;return}
  rigFrame=requestAnimationFrame(frame);
  if(dlg.open||document.hidden)return;
  const live=motionOn(),m=live&&a.move;
  const f=m?Math.min(1,Math.max(0,(now-m.start)/m.span)):1;
  const s=live?Math.min(1,Math.max(0,(now-a.shift)/a.duration)):1;
  if(now-last<(f<1||s<1?12:live?32:150))return;
  const dt=Math.min(60,now-last);last=now;
  if(w!==c.clientWidth||h!==c.clientHeight){
   w=c.clientWidth;h=c.clientHeight;
   if(!w||!h){w=0;return}
   c.width=Math.ceil(w*1.65);c.height=Math.ceil(h*1.65);unit=h/6.5;
   const rect=stack.getBoundingClientRect(),bar=stack.querySelector('.track').getBoundingClientRect();
   startX=(bar.left-rect.left)*w/rect.width
  }
  const eased=s*s*(3-2*s);
  a.y=a.from+(a.dest-a.from)*eased;
  let dist=7;for(const e of r.foes)if(e.lane===r.lane)dist=Math.min(dist,e.pos);
  const ready=dist<1.7?1:dist>5?-.36:0;
  a.lean+=live?(ready-a.lean)*(1-Math.exp(-dt/220)):ready-a.lean;
  const shift=Math.sin(Math.PI*s),k=m&&f<1?m.k:-1;
  const reach=k<0?0:m.reach*Math.pow(Math.sin(Math.PI*Math.pow(f,.72)),2);
  const b=Math.min(unit/157,w/1390),x=startX+Math.min(w*.061,115*b)+(reach-11*a.lean+13*shift)*b;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);
  g.translate(x*c.width/w,(a.y+1.69)*unit*c.height/h);
  g.scale(b*c.width/w,b*c.height/h);
  yanDancer(g,live?now/1000:0,k,f,a,tone,shift,s,a.lean,Math.abs(a.dest-a.from));
 }
 rigFrame=requestAnimationFrame(frame)
}

const sceneSources=["assets/image/c0f33b048355a22462e7.png","assets/image/a634d80a578abebe1e15.png","assets/image/effc13749883a599e773.png","assets/image/8f5d8e493a8e624a11cd.png","assets/image/1846104be92ea769bff2.png","assets/image/77b30c0c0abad37ff1ab.png","assets/image/b5b7a51b3b8045e79c56.png"];

// Stances are tied to story beats. Permanent progress never picks a costume.
const faceNotes=[
 ['掌心的鱼','小满把手藏到背后。“要是明天又忘了呢？”沈砚蹲下，托住她的手。纸鱼在掌纹里打了个转。“那你画，我猜。”','守灯','火苗伏下去时，她把披帛拢到嘴边。再睁眼，七扇门前的灯都还亮着。'],
 ['渡灯','“芦伯，先别收桨。”沈砚把莲灯放低，听见船底有人敲了三下，又敲了一下。','听桨','芦伯往空座上搁了一只碗。沈砚捧紧灯盏，给那只碗也照了一照。'],
 ['纸蝶停笔','“往左一寸。”知微按住卷角。纸蝶落在倒印旁，沈砚的笔也停了。“你还跟从前一样，专挑我落笔的时候说。”','对卷','沈砚把两页纸叠起来，透光一照。被抹掉的笔画，一横一竖，又接上了。'],
 ['镜背','十二面镜里有十二个师父。沈砚举起铜镜，一面一面去看他握钳的手。','小指','只有一只手的小指在抖。她用指尖碰了碰镜面，还没喊出声，水纹就散了。'],
 ['候雪','冬枝说，第三声铃只给自己人听。沈砚把铃悬到风口，等山那头先开口。','呵霜','霜把铃舌冻住了。沈砚呵暖手指，替冬枝一点点搓开那层薄冰。'],
 ['错星','照川指着图上的星。“这里，昨夜还没有。”沈砚偏头盯住他。“又拿你画错的图来考我？”照川没笑。她把图翻了过来。','校星','沙子钻进了眼角。沈砚用手腕蹭了蹭，又俯身去数星盘上的小孔。'],
 ['引路调','笛声拐过竹丛，走了一半，又绕回沈砚身边。竹音忽然听出了儿时的曲子。','听竹','最后一个音早就落了。她没有收笛，直到竹林深处也吹完了那一句。'],
 ['接雷','霆娘敲了敲塔身。沈砚将手探进电光，等那道迟迟不来的回响。','余震','指尖还在发麻，雷声里却能听见人说话了。沈砚放轻呼吸，把耳朵贴近塔壁。'],
 ['留一线','“松一点。”绛璃托住沈砚的手腕。铜雀在掌中抖开翅膀。“握太紧，它怎么飞？”沈砚松开指节，听见了第一声轻啼。','铜雀','铜雀落回指尖，喙里衔着一枚小小的工牌。她认得上面那道锉痕。'],
 ['未投的信','绡月数到最后，多出一枚无人认领的珠子。沈砚把它托在掌心，听见半句乡音。','乡音','她把海珠捧到唇边，照着信里写的，轻轻叫了一声那人的乳名。'],
 ['云梁','云衡问，天阶少了一块砖，要拿什么来托。沈砚摊开羽扇，让他看扇骨之间的空隙。','落羽','白羽飘回她手里。云下有人接住了它捎去的名字，托它带回一句平安。'],
 ['炉前','沈砚抽出那柄残剑。小满画在手心的鱼，正沿着剑上的断口逆流而上。','归鞘','炉火低了下去。她把剑抱在怀里，听门外的人一个接一个，叫出彼此的名字。']
];
const pairs=[0,2,5,8];
const plateImages=sceneSources.map(src=>{const im=new Image();im.src=src;return im});
function sourceFor(i,state){
 const j=pairs.indexOf(i);
 if(state==='pair'&&j>=0)return [plateImages[4],j,2,2,10];
 if(state==='still')return [plateImages[3],i,4,3,5];
 if(i===5)return [plateImages[6],0,2,2,3];
 if(state==='strike'&&[8,10,3].includes(i))return [plateImages[6],[8,10,3].indexOf(i)+1,2,2,5];
 if(state==='strike')return [plateImages[i>>2],i%4,2,2,11];
 if(state==='phoenix')return [robeArt[2],3,2,2,10];
 return i===11?[plateImages[5],0,1,1,1]:[robeArt[i>>2],i%4,2,2,8]
}
const frames=new Map();
function illustration(i,state){
 const key=i+'/'+state;
 if(frames.has(key))return frames.get(key);
 const [im,n,nx,ny,edge]=sourceFor(i,state);
 if(!im.naturalWidth)return null;
 const w=im.naturalWidth/nx,h=im.naturalHeight/ny;
 const c=document.createElement('canvas');c.width=c.height=Math.min(950,Math.round(w));
 const pen=c.getContext('2d'),d=c.width;
 pen.imageSmoothingQuality='high';
 pen.drawImage(im,Math.round(n%nx*w)+edge,Math.round(Math.floor(n/nx)*h)+edge,Math.floor(w)-edge*2,Math.floor(h)-edge*2,0,0,d,d);
 // Feather cut edges so silk and glows never cross between adjacent scenes.
 pen.globalCompositeOperation='destination-in';
 for(const a of [0,1]){
  const gradient=pen.createLinearGradient(0,0,a?d:0,a?0:d);
  for(const [k,x] of [[0,0],[.021,1],[a?.94:.88,1],[1,0]])gradient.addColorStop(k,'rgba(0,0,0,'+x+')');
  pen.fillStyle=gradient;pen.fillRect(0,0,d,d)
 }
 frames.set(key,c);return c
}
function drawState(c,i,state){
 c.dataset.state=state;c.fxToken=(c.fxToken||0)+1;
 const paint=()=>{
  if(!c.isConnected||c.dataset.state!==state)return;
  const art=illustration(i,state);if(!art)return;
  const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.drawImage(art,0,0,c.width,c.height);starDust(c,i,state)
 };
 if(sourceFor(i,state)[0].naturalWidth)paint();else sourceFor(i,state)[0].addEventListener('load',paint,{once:true})
}
function paintRobe(root){
 const cv=root.querySelector('[data-costume]');if(!cv)return;
 const i=+cv.dataset.costume,r=data.run,m=mapInfo(view==='prep'?setup.id:r?.map??data.focus);
 let pose='ready';
 if(root===db)pose=look;
 else if(view==='intro')pose=prologuePose(m,r.chapterPage);
 else if(view==='result')pose=endingPose(m,r);
 else if(view==='prep'&&!m.local&&pairs.includes(i))pose='pair';
 else if(view==='prep'&&[3,4,7,9].includes(i)&&chapterBeat(m)===1)pose='still';
 drawState(cv,i,pose);
}
function prologuePose(m,j){
 if(j===0&&m.realm===0&&!m.local)return 'ready';
 if(j===2&&!m.local)return pairs.includes(m.realm)?'pair':([1,3,4,7,9].includes(m.realm)?'still':'ready');
 if(j===1&&m.realm!==0&&chapterBeat(m)>0)return [2,5,8].includes(m.realm)?'ready':'still';
 return 'ready'
}
function endingPose(m,r){
 if(!r.win)return 'still';
 if(chapterLast(m)&&[0,2,8].includes(m.realm))return 'pair';
 if(r.kind==='campaign'&&(r.award||r.hp<r.max||r.mistakes.length||chapterLast(m)))return 'still';
 return 'ready'
}
function showEnding(m,r){
 if(!r.win&&![1,3,4,7,9].includes(m.realm))return '';
 return robe(m.realm,'margin-face')
}
function storyImage(){
 const r=data.run,m=mapInfo(r.map),j=r.chapterPage;
 if(!(j===0&&m.realm===0&&!m.local||j===2&&!m.local||j===1&&chapterBeat(m)>0||j===storyPanels(m,r.ids.length).length-1))return;
 if(j===2&&!m.local){
  const p=main.querySelector('.speaker-row .witness-portrait');
  if(p&&m.realm!==0){
   p.style.background='linear-gradient(150deg,#785127,#251819)';
   setBattlePortrait(p,m.realm);
  }
 }
 main.querySelector('.storyshot').insertAdjacentHTML('beforeend',robe(m.realm,'intro-skin'));paintRobe(main)
}
function meeting(m){
 const i=m.realm,a=faceNotes[i];
 return ['同行 · '+(pairs.includes(i)?a[0]:guises[i][0]),['沈砚与小满','沈砚','沈砚与知微','沈砚','沈砚','沈砚与照川','沈砚','沈砚','沈砚与绛璃','沈砚','沈砚','沈砚'][i],a[1]]
}
let look='ready';
function available(i){return ['ready',...(pairs.includes(i)?['pair']:[]),'strike','still',...(i===11?['phoenix']:[])]}
function storyTabs(i){
 return '<div class="art-tabs">'+available(i).map(id=>action('pose',({ready:'行装',pair:faceNotes[i][0],strike:'出招',still:faceNotes[i][2],phoenix:'旧绘'})[id],'see-pose','data-pose="'+id+'" aria-pressed="'+(look===id)+'"')).join('')+'</div>'
}
function poseNote(i){
 const a=faceNotes[i];
 if(look==='still')return a[3];
 if(look==='pair')return a[1];
 if(look==='phoenix')return '旧稿《归炉凤冠》。丹凰展翅的一瞬，炉火映在她的发间。';
 return look==='strike'?guises[i][4]:pairs.includes(i)?guises[i][4]:a[1]
}
function changePose(k){
 if(!dlg.open||bookIndex>=12||!available(bookIndex).includes(k))return;
 look=k;
 db.querySelectorAll('[data-pose]').forEach(b=>b.setAttribute('aria-pressed',String(k===b.dataset.pose)));
 db.querySelector('.scene-line').textContent=poseNote(bookIndex);
 const canvas=db.querySelector('.costume');drawState(canvas,bookIndex,k);
 if(motionOn())canvas.animate([{opacity:.32,translate:'-12px 0'},{opacity:1,translate:'0 0'}],{duration:245,easing:'ease-out'});
 chime()
}


function setBattlePortrait(holder,i){
 const [x,y]=[[354,153],[363,163],[384,167],[365,154],[367,146],[320,216],[369,145],[364,159],[378,151],[356,156],[384,145],[345,189]][i];
 const cv=document.createElement('canvas');cv.width=cv.height=144;
 cv.style.cssText='width:100%;height:100%;display:block;border-radius:50%;background:radial-gradient('+guises[i][2]+',#221114)';
 holder.style.background='none';holder.append(cv);holder.title='沈砚 · '+guises[i][0];
 const paint=()=>{const pic=illustration(i,'ready');if(!pic||!cv.isConnected)return;
 const d=pic.width/627;cv.getContext('2d').drawImage(pic,(x-136)*d,(y-128)*d,272*d,272*d,0,0,144,144)};
 const im=sourceFor(i,'ready')[0];if(im.naturalWidth)paint();else im.addEventListener('load',paint,{once:true});
}
function starDust(c,i,state){
 const art=illustration(i,state),pen=c.getContext('2d'),t0=performance.now();
 if(i!==5||!motionOn()||!art||!['ready','strike'].includes(state))return;
 const id=c.fxToken,active=state==='strike';let last=0;
 function shine(t){
  if(!c.isConnected||id!==c.fxToken||!motionOn()||c.closest('dialog:not([open])'))return;
  requestAnimationFrame(shine);
  if(t-last<36||document.hidden||dlg.open&&!c.closest('dialog'))return;last=t;
  const u=(t-t0)*.001;
  pen.clearRect(0,0,c.width,c.height);pen.drawImage(art,0,0,c.width,c.height);
  pen.save();pen.translate(509,291);pen.globalCompositeOperation='lighter';
  const rad=(active?74:45)+9*Math.sin(3*u);
  const g=pen.createRadialGradient(0,0,0,0,0,rad);g.addColorStop(0,'#fff4aa');g.addColorStop(.42,'#ffbf4f77');g.addColorStop(1,'#ffaa2300');pen.fillStyle=g;pen.fillRect(-rad,-rad,rad*2,rad*2);
  for(let j=0;j<7;j++){
   const z=j*6.283/7+u*(active?1.87:.36);
   pen.save();pen.rotate(-.55);pen.translate(102*Math.cos(z),46*Math.sin(z));
   const k=(active?1.4:.72)*(.82+.24*Math.sin(u*3+j));pen.scale(k,k);
   pen.fillStyle='#ffda79';pen.fill(new Path2D('M0 -10L2 -2L8 0L2 2L0 10L-2 2L-8 0L-2 -2Z'));pen.restore()
  }
  pen.restore()
 }requestAnimationFrame(shine)
}


function rankAtEnd(r){
 const tier=heroTier();
 if(r.beganAt==null||tier<=r.beganAt)return '';
 return [2,4,5].includes(tier)?MERIT_RANKS[tier][1]:''
}
function studySkill(r,id){
 const realm=mapInfo(r.map).realm;
 const key=id==='slash'?'chapter'+realm:id;
 const known=data.knownArts??=[];
 if(known.includes(key))return;
 known.push(key);
 const name=id==='slash'?guises[realm][1]:SPELLS.find(row=>row[0]===id)[1];
 (r.learnt??=[]).push(name)
}
function memoryOfStudy(r){
 const rank=rankAtEnd(r),skills=(r.learnt||[]).concat(r.newTalents||[]);
 if(!rank&&!skills.length)return '';
 return '<div class="ink-memory" role="status">'+(rank?'<strong>晋入'+rank.replace(' · ','　')+'</strong>':'')+(skills.length?'<span>习得　'+skills.join('、')+'</span>':'')+'</div>'
}
function skillLedger(r){
 const familiar=(r.learnt||[]).map(name=>'习得「'+name+'」');
 const tasks=(r.newTalents||[]).map(name=>{const a=TASKS.find(t=>t[0]===name);return '领悟「'+name+'」 · '+a[6]+' +'+a[5]});
 return [...new Set([...familiar,...tasks,...(r.gifts||[])])]
}

migrate();soundLabel();realm=mapInfo(data.focus).realm;home();requestAnimationFrame(tick);


}
