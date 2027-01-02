const LMP_KEY='itw-lmp',NOTES_KEY='itw-notes';const weeksData=[
['—','—','—','Your menstrual cycle begins. Pregnancy dating starts from the last menstrual period.','Menstruation occurs; pregnancy-specific changes are not expected.','The pregnancy clock starts before conception.'],
['—','—','—','The body prepares for ovulation.','Hormones follow the menstrual cycle.','Conception generally has not occurred yet.'],
['0.1 mm','—','Cell','Fertilisation may occur and the first cells divide.','Usually no noticeable symptoms.','The first cell divisions begin.'],
['1 mm','—','Poppy seed','The developing blastocyst may implant in the uterine lining.','Some people notice mild spotting.','Early placental development begins.'],
['2 mm','—','Sesame seed','The neural tube and early organ structures form.','A missed period or tiredness may appear.','The neural tube develops into the brain and spinal cord.'],
['5 mm','<1 g','Lentil','Early heart structures develop; cardiac activity may be detectable by ultrasound.','Nausea and breast tenderness can start.','The heart is still an early developing structure.'],
['1 cm','<1 g','Blueberry','Brain, eyes and limb buds develop.','Fatigue and nausea are common.','Tiny limb buds begin to form.'],
['1.6 cm','1 g','Raspberry','Fingers and toes begin separating.','Nausea and bloating may continue.','The embryo is moving, but movement cannot be felt.'],
['2.3 cm','2 g','Cherry','The embryo is now called a fetus.','Breast changes and tiredness may continue.','The fetal stage has begun.'],
['3.1 cm','4 g','Strawberry','Facial features and limb joints develop.','Nausea may continue.','The fetus makes tiny movements.'],
['4.1 cm','7 g','Fig','Limbs and facial features become more distinct.','Some may begin feeling better.','The head is still proportionally large.'],
['5.4 cm','14 g','Lime','The fetus moves spontaneously; facial features refine.','Symptoms may ease for some.','Small facial movements are developing.'],
['7.4 cm','23 g','Plum','Major organ structures are present and continue maturing.','Energy may improve.','The first trimester is ending.'],
['8.7 cm','43 g','Lemon','Bones harden and facial proportions develop.','Appetite may improve.','The neck becomes more defined.'],
['10.1 cm','70 g','Apple','Muscles develop and movements become stronger.','A small bump may appear.','The fetus can move its limbs.'],
['11.6 cm','100 g','Avocado','Ears and eyes move towards their final positions.','The abdomen may grow.','Hearing structures continue developing.'],
['13 cm','140 g','Pear','The fetus flexes arms and legs.','Some may notice fluttering.','Movement is becoming coordinated.'],
['14.2 cm','190 g','Sweet potato','Fine hair called lanugo begins developing.','Stretching sensations may occur.','Lanugo helps protect delicate skin.'],
['15.3 cm','240 g','Mango','Sensory systems develop and movement increases.','The bump becomes more noticeable.','The fetus swallows small amounts of fluid.'],
['16.4 cm','300 g','Banana','Movements become coordinated; hearing develops.','Movements may be felt clearly.','The anatomy scan is commonly offered around weeks 18–22.'],
['26.7 cm','360 g','Carrot','The fetus practises swallowing and moving.','Skin stretching and backaches can occur.','Movements become more varied.'],
['27.8 cm','430 g','Papaya','Hearing and sensory pathways mature.','Some notice more regular movements.','The baby may respond to sounds.'],
['28.9 cm','500 g','Coconut','Lungs develop further and the brain matures.','Backache or cramps may occur.','Breathing-like practice movements begin.'],
['30 cm','600 g','Grapefruit','Skin remains thin; lungs continue developing.','Sleep and comfort may change.','The baby may respond to familiar sounds.'],
['34.6 cm','660 g','Corn','Sleep-wake patterns develop.','Kicks may become more distinct.','Movement patterns become more noticeable.'],
['35.6 cm','760 g','Cauliflower','The brain grows rapidly; lungs continue maturing.','Heartburn and backache may occur.','Sensory responses develop.'],
['36.6 cm','875 g','Lettuce','Eyelids may open; sensory development continues.','The growing abdomen can affect sleep.','The baby may respond to light.'],
['37.6 cm','1 kg','Cauliflower','Brain and lungs continue developing; fat begins accumulating.','The abdomen feels heavier.','Survival outside the womb may be possible with intensive neonatal care; outcomes vary.'],
['38.6 cm','1.2 kg','Eggplant','Fat accumulation and lung maturation continue.','Sleep may become uncomfortable.','Brain development is rapid.'],
['39.9 cm','1.3 kg','Squash','Muscles, bones and lungs continue maturing.','Fatigue and pelvic pressure may increase.','The baby may react to sounds.'],
['41.1 cm','1.5 kg','Cabbage','More fat accumulates and the brain develops.','Pelvic pressure can occur.','Temperature regulation improves.'],
['42.4 cm','1.7 kg','Coconut','The nervous system and lungs continue maturing.','Pelvic pressure may increase.','Swallowing and breathing practice continues.'],
['43.7 cm','1.9 kg','Pineapple','Skin becomes smoother and body fat increases.','Movement may feel different, but should remain regular.','The baby has less room for large movements.'],
['45 cm','2.1 kg','Cantaloupe','Maternal antibodies cross the placenta.','Swelling and heartburn may occur.','Immune protection is developing.'],
['46.2 cm','2.4 kg','Honeydew','Many babies begin settling head-down, though not all.','Pelvic pressure may increase.','Position varies between babies.'],
['47.4 cm','2.6 kg','Leek','The lungs continue maturing.','Sleep may be disrupted.','The sucking reflex strengthens.'],
['48.6 cm','2.9 kg','Swiss chard','The baby gains weight and organs mature.','The baby may descend into the pelvis.','The baby approaches typical birth size.'],
['49.8 cm','3.1 kg','Pumpkin','Organs are largely developed; brain and lungs continue maturing.','Labour may approach.','Early term begins at 37 weeks.'],
['50.5 cm','3.3 kg','Small pumpkin','The baby continues developing and gaining weight.','The body prepares for labour.','Full term begins at 39 weeks.'],
['51 cm','3.4 kg','Watermelon','The baby is full term; brain development continues.','Labour may begin.','The due date is an estimate, not a guaranteed birth date.'],
['51 cm','3.5 kg','Watermelon','The baby continues preparing for birth.','Follow your maternity team’s guidance.','Birth timing varies.']
];const maternal=['Usually no pregnancy-specific changes are expected yet.','Hormonal changes follow the menstrual cycle.','Usually no noticeable symptoms.','Some people notice mild spotting.','A missed period or tiredness may appear.','Nausea and breast tenderness can start.','Fatigue and nausea are common.','Nausea and bloating may continue.','Breast changes and tiredness may continue.','Nausea may continue.','Some may begin feeling better.','Symptoms may ease for some.','Energy may improve.','Appetite may improve.','A small bump may appear.','The abdomen may grow.','Some may notice fluttering.','Stretching sensations may occur.','The bump becomes more noticeable.','Movements may be felt clearly.','Skin stretching and backache can occur.','Some notice more regular movements.','Backache or cramps may occur.','Sleep and comfort may change.','Kicks may become more distinct.','Heartburn and backache may occur.','The growing abdomen can affect sleep.','The abdomen feels heavier.','Sleep may become uncomfortable.','Fatigue and pelvic pressure may increase.','Pelvic pressure can occur.','The pelvis may feel more pressure.','Movement may feel different, but should remain regular.','Swelling and heartburn may occur.','Pelvic pressure may increase.','Sleep may be disrupted.','The baby may descend into the pelvis.','Labour may approach.','The body prepares for labour.','Labour may begin.'];let selected=13;const $=id=>document.getElementById(id);const parseDate=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};const fmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});const lmp=()=>localStorage.getItem(LMP_KEY)||'';const dayDiff=(a,b)=>Math.floor((b-a)/86400000);function current(){if(!lmp())return 13;return Math.max(1,Math.min(40,Math.floor(dayDiff(parseDate(lmp()),new Date())/7)+1))}function edd(){let d=parseDate(lmp());d.setDate(d.getDate()+280);return d}function showWeek(n){selected=Math.max(1,Math.min(40,n));const d=weeksData[selected-1];const today=new Date();const elapsed=lmp()?Math.max(0,dayDiff(parseDate(lmp()),today)):0;const days=lmp()&&selected===current()?elapsed%7:0;const tri=selected<=13?'FIRST TRIMESTER':selected<=27?'SECOND TRIMESTER':'THIRD TRIMESTER';$('trimester').textContent=tri;$('week-title').textContent='Week '+selected;if($('visual-week'))$('visual-week').textContent=String(selected).padStart(2,'0');if($('visual-summary'))$('visual-summary').textContent=d[3];$('gestation').textContent=selected+' weeks + '+days+' days';$('edd').textContent=lmp()?fmt(edd()):'Set LMP in settings';$('progress').style.width=(Math.min(100,(selected-1+days/7)/40*100))+'%';$('stage').textContent='General embryo reference';$('length').textContent=d[0];$('weight').textContent=d[1];$('fruit').textContent=d[2];$('development').textContent=d[3];$('fact').textContent='A little wonder: '+d[5];$('mother-week').textContent='Week '+selected;$('maternal').textContent=maternal[selected-1];$('weeks').querySelectorAll('button').forEach(b=>b.classList.toggle('active',+b.dataset.week===selected));$('prev').disabled=selected===1;$('next').disabled=selected===40}function view(name){document.querySelectorAll('.view').forEach(x=>x.classList.toggle('active',x.id===name));document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.view===name));if(name==='mother')showWeek(selected)}function toast(s){$('toast').textContent=s;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),2200)}function renderNotes(){const notes=JSON.parse(localStorage.getItem(NOTES_KEY)||'[]');$('entries').innerHTML=notes.map((n,i)=>'<div class="entry"><time>'+escapeHtml(n.date)+'</time><button class="outline" data-delete="'+i+'" style="float:right">Delete</button><p>'+escapeHtml(n.text)+'</p></div>').join('');$('entries').querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{const a=JSON.parse(localStorage.getItem(NOTES_KEY)||'[]');a.splice(+b.dataset.delete,1);localStorage.setItem(NOTES_KEY,JSON.stringify(a));renderNotes()})}function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>view(b.dataset.view));for(let i=1;i<=40;i++){const b=document.createElement('button');b.textContent=i;b.dataset.week=i;b.onclick=()=>showWeek(i);$('weeks').append(b)}$('prev').onclick=()=>showWeek(selected-1);$('next').onclick=()=>showWeek(selected+1);$('settings').onclick=()=>{$('lmp').value=lmp();$('settings-edd').textContent=lmp()?'Estimated due date: '+fmt(edd()):'Enter your LMP to calculate an estimated due date.';$('settings-dialog').showModal()};$('lmp').onchange=()=>{const d=parseDate($('lmp').value);d.setDate(d.getDate()+280);$('settings-edd').textContent='Estimated due date: '+fmt(d)};$('save-settings').onclick=e=>{e.preventDefault();if(!$('lmp').value)return;localStorage.setItem(LMP_KEY,$('lmp').value);$('settings-dialog').close();showWeek(current());toast('Pregnancy dates saved on this device')};$('note-date').value=new Date().toISOString().slice(0,10);$('save-note').onclick=()=>{const text=$('note').value.trim();if(!text)return toast('Write a memory first');const a=JSON.parse(localStorage.getItem(NOTES_KEY)||'[]');a.unshift({date:$('note-date').value,text});localStorage.setItem(NOTES_KEY,JSON.stringify(a));$('note').value='';renderNotes();toast('Memory saved on this device')};const milestones=[['Weeks 8–12','Dating scan may be offered; timing varies by local care pathway.'],['Weeks 11–14','First-trimester screening may be offered, depending on local guidance.'],['Weeks 18–22','Anomaly scan commonly examines fetal anatomy.'],['Weeks 24–28','Glucose screening may be offered depending on risk and local guidance.'],['Around 28 weeks','Discuss third-trimester care, vaccinations and birth planning with your clinician.'],['From 37 weeks','Early term; discuss when to contact your maternity unit.'],['39–40 weeks','Full term and estimated due-date period.']];$('milestones').innerHTML=milestones.map(m=>'<div class="milestone"><b>'+m[0]+'</b><p>'+m[1]+'</p></div>').join('');showWeek(current());renderNotes();if(!lmp())$('settings-dialog').showModal();if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
/* Bridge the week navigator to the live 3D scene and anatomy explorer. */
const anatomyCopy={
 whole:["Whole baby","Explore the overall form. The head, trunk and limbs change in proportion as development progresses."],
 brain:["Brain","The brain and nervous system develop throughout pregnancy. Early neural structures form in the first trimester; growth, folding and network maturation continue well beyond birth."],
 heart:["Heart","The heart begins forming early in embryonic development. Its chambers, valves and circulation mature over time; a clinician interprets heart findings using appropriate scans and tests."],
 lungs:["Lungs","The lungs branch and develop airways throughout pregnancy. Surfactant production and the ability to breathe independently mature late in pregnancy and vary between babies."],
 liver:["Liver","The fetal liver has important roles in early blood-cell production and metabolism. Its functions change as the bone marrow and other organs mature."],
 digestive:["Digestive system","The gut forms and lengthens early, then continues to mature. The fetus swallows amniotic fluid and practises coordinated digestive movements."],
 placenta:["Placenta & cord","The placenta supports exchange of oxygen, nutrients and waste between parent and fetus. The umbilical cord connects the fetus to the placenta."]
};
function selectAnatomy(key){
 const item=anatomyCopy[key]||anatomyCopy.whole;
 $('anatomy-title').textContent=item[0];$('anatomy-description').textContent=item[1];
 document.querySelectorAll('.organ-button').forEach(b=>b.classList.toggle('active',b.dataset.organ===key));
 window.InsideWomb3D?.focus(key);
}
document.querySelectorAll('.organ-button').forEach(b=>b.addEventListener('click',()=>selectAnatomy(b.dataset.organ)));
$('reset-camera').addEventListener('click',()=>window.InsideWomb3D?.reset());
const originalShowWeek=showWeek;
showWeek=function(n){originalShowWeek(n);$('scene-stage').textContent='Illustrative 3D · Week '+selected;window.InsideWomb3D?.setWeek(selected);};

/* Local-only backup and restore for the user's pregnancy dates and diary. */
$('export-data').addEventListener('click',()=>{
 const payload={format:'inside-the-womb-backup',version:1,exportedAt:new Date().toISOString(),lmp:lmp(),notes:JSON.parse(localStorage.getItem(NOTES_KEY)||'[]')};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='inside-the-womb-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();URL.revokeObjectURL(url);toast('Private backup exported');
});
$('import-data').addEventListener('click',()=>$('import-file').click());
$('import-file').addEventListener('change',async e=>{
 const file=e.target.files?.[0];if(!file)return;
 try{
  const data=JSON.parse(await file.text());
  if(data.format!=='inside-the-womb-backup'||data.version!==1||!Array.isArray(data.notes)||typeof data.lmp!=='string')throw new Error('Invalid backup');
  if(data.lmp&&!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(data.lmp))throw new Error('Invalid date');
  if(data.notes.some(n=>!n||typeof n.date!=='string'||typeof n.text!=='string'))throw new Error('Invalid diary data');
  localStorage.setItem(LMP_KEY,data.lmp);localStorage.setItem(NOTES_KEY,JSON.stringify(data.notes));
  showWeek(current());renderNotes();toast('Backup restored on this device');
 }catch(err){toast('Could not restore: choose a valid Inside the Womb backup');}
 e.target.value='';
});
