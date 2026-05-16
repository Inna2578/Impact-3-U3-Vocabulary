const words = [
  {en:'formation', de:'die Formation / die Anordnung', def:'When objects or people are arranged in a certain way, they are in a formation.', sent:'Some birds fly in a ___ that looks like the letter V.'},
  {en:'migrate', de:'migrieren / wandern', def:'Animals that migrate travel to different regions of the Earth.', sent:'The best time to see birds ___ is in the spring and autumn.'},
  {en:'co-ordinated', de:'koordiniert', def:'When an action is co-ordinated, people work together to make sure it happens correctly.', sent:'___ movements are organised and carried out in the same way.'},
  {en:'belong to', de:'zu etwas gehören', def:'If you belong to a group, you are a member of it.', sent:'Humans usually want to ___ a group.'},
  {en:'leader', de:'der Leiter / die Leiterin; der Anführer / die Anführerin', def:'A leader is the person in charge of a group or an organisation.', sent:'Many groups choose a ___ to be in charge.'},
  {en:'assume', de:'annehmen / vermuten', def:'To assume something is to think it is true, even if you haven’t proven it.', sent:'Why do you ___ that I ate the chocolate?'},
  {en:'consensus', de:'der Konsens / die Übereinstimmung', def:'There is a consensus when a whole group agrees about something.', sent:'In a group ___, members come together and agree on a decision.'},
  {en:'potential', de:'potenziell', def:'A potential problem, employer, partner, etc. may become one in the future, although they are not one now.', sent:'___ predators will probably attack others.'},
  {en:'prefer', de:'bevorzugen', def:'When you prefer something, you like it more than another thing.', sent:'Many people ___ coffee to tea in the morning.'},
  {en:'realise', de:'erkennen / bemerken', def:'When you realise something, you become aware of it.', sent:'I just ___ that I left the garage door open.'},
  {en:'collective', de:'kollektiv / gemeinsam', def:'Something is collective if a whole group does it or experiences it together.', sent:'___ behaviour is usually beneficial to a group.'},
  {en:'efficient', de:'effizient', def:'When someone or something is efficient, they make things happen without wasted time or effort.', sent:'An ___ person is organised and doesn’t waste time.'},
  {en:'system', de:'das System', def:'A system is a group of things that move or work together.', sent:'He has a good ___ for organising his research.'},
  {en:'migration', de:'die Migration / die Wanderung', def:'Migration is when animals move between different places at different times of year.', sent:'For many birds, ___ takes place before winter.'},
  {en:'assemble', de:'sich versammeln', def:'If a group of animals or people assemble, they all come together in the same place.', sent:'People decide when to ___ in groups.'},
  {en:'crowd', de:'die Menschenmenge', def:'A crowd is a large group of people together in one place.', sent:'There was a large ___ of people at the concert.'},
  {en:'mimic', de:'nachahmen', def:'When you mimic what someone does, you copy it as accurately as you can.', sent:'Animals can ___ each other’s behaviour.'},
  {en:'remain', de:'bleiben', def:'When someone or something remains, they stay in a certain place.', sent:'Some animals ___ with their groups for safety.'},
  {en:'troop', de:'die Truppe / die Gruppe', def:'A troop is a group that walks together. Both people and apes travel in troops.', sent:'A ___ of chimpanzees can respond to human yawns.'},
  {en:'flock', de:'der Schwarm / die Herde', def:'A flock is a group of birds, sheep or goats.', sent:'A ___ of starlings changes formation to confuse predators.'},
  {en:'herd', de:'die Herde', def:'A herd is a group of large animals, such as cattle, elephants or deer.', sent:'A ___ of elephants is usually led by the oldest female.'},
  {en:'swarm', de:'der Schwarm', def:'A swarm is a large group of insects gathered together.', sent:'A ___ of insects can be frightening to many people.'},
  {en:'pack', de:'das Rudel', def:'A pack is a group of wild animals that live and hunt together, especially those of the dog family.', sent:'I could hear a ___ of wolves howling.'},
  {en:'school', de:'der Fischschwarm', def:'A school of fish is a group of fish that swims together in co-ordinated movement.', sent:'A ___ of fish can change its direction suddenly.'},
  {en:'flash mob', de:'der Flashmob', def:'A flash mob is a group of people that forms suddenly in a public place to do something strange or silly.', sent:'A ___ started to dance in the middle of the mall.'},
  {en:'influence', de:'beeinflussen', def:'When you influence someone, you change the way they think or feel about something.', sent:'The students worked hard to ___ the head teacher’s decision.'},
  {en:'intention', de:'die Absicht', def:'An intention is a firm idea or plan to do something.', sent:'The group’s ___ is to focus on environmental problems.'},
  {en:'join', de:'beitreten / sich anschließen', def:'When you join a group or organisation, you become a member of it.', sent:'Many students ___ sports teams.'},
  {en:'stand out', de:'auffallen / herausstechen', def:'Someone or something that stands out is easy to notice because they are different from others.', sent:'Most teens want to be part of a group, but also ___ at the same time.'}
];

const menu = document.getElementById('menu');
const trainer = document.getElementById('trainer');
const homeBtn = document.getElementById('homeBtn');
const directionWrap = document.getElementById('directionWrap');
const card = document.getElementById('card');
const frontLabel = document.getElementById('frontLabel');
const backLabel = document.getElementById('backLabel');
const frontText = document.getElementById('frontText');
const backText = document.getElementById('backText');
const counter = document.getElementById('counter');
const taskTitle = document.getElementById('taskTitle');
const bar = document.getElementById('bar');

let task = 'translate';
let direction = 'en-de';
let cards = [...words];
let index = 0;
let flipped = false;

const settings = {
  translate: {title:'Translate the word', dirs:[['en-de','English → German'], ['de-en','German → English']]},
  explain: {title:'Word explanation', dirs:[['def-word','Explanation → Word'], ['word-def','Word → Explanation']]},
  gap: {title:'Complete the sentence', dirs:[['gap-word','Sentence → Word']]}
};

menu.addEventListener('click', e => {
  const btn = e.target.closest('[data-task]');
  if (!btn) return;
  task = btn.dataset.task;
  direction = settings[task].dirs[0][0];
  index = 0;
  cards = [...words];
  showTrainer();
});

homeBtn.onclick = () => { trainer.classList.add('hidden'); menu.classList.remove('hidden'); homeBtn.classList.add('hidden'); };
document.getElementById('shuffleBtn').onclick = () => { cards.sort(() => Math.random() - 0.5); index = 0; render(); };
document.getElementById('prevBtn').onclick = () => { index = (index - 1 + cards.length) % cards.length; render(); };
document.getElementById('nextBtn').onclick = () => { index = (index + 1) % cards.length; render(); };
document.getElementById('flipBtn').onclick = flip;
card.onclick = flip;
card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') flip(); });

document.addEventListener('keydown', e => {
  if (trainer.classList.contains('hidden')) return;
  if (e.key === 'ArrowRight') document.getElementById('nextBtn').click();
  if (e.key === 'ArrowLeft') document.getElementById('prevBtn').click();
  if (e.key === ' ') flip();
});

function showTrainer(){
  menu.classList.add('hidden');
  trainer.classList.remove('hidden');
  homeBtn.classList.remove('hidden');
  buildDirectionButtons();
  render();
}

function buildDirectionButtons(){
  directionWrap.innerHTML = '';
  settings[task].dirs.forEach(([value, label]) => {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.className = value === direction ? 'active' : '';
    btn.onclick = () => { direction = value; index = 0; buildDirectionButtons(); render(); };
    directionWrap.appendChild(btn);
  });
}

function render(){
  flipped = false;
  card.classList.remove('flipped');
  const w = cards[index];
  taskTitle.textContent = settings[task].title;
  counter.textContent = `${index + 1} / ${cards.length}`;
  bar.style.width = `${((index + 1) / cards.length) * 100}%`;
  document.getElementById('flipBtn').textContent = 'Show answer';

  if (task === 'translate') {
    if (direction === 'en-de') setCard('English', w.en, 'German', w.de);
    else setCard('German', w.de, 'English', w.en);
  }
  if (task === 'explain') {
    if (direction === 'def-word') setCard('Explanation', w.def, 'Word', `${w.en} — ${w.de}`);
    else setCard('Word', `${w.en} — ${w.de}`, 'Explanation', w.def);
  }
  if (task === 'gap') {
    setCard('Complete the sentence', w.sent.replace('___', '<span class="gap">_____</span>'), 'Correct word', w.en);
  }
}

function setCard(fl, ft, bl, bt){
  frontLabel.textContent = fl;
  backLabel.textContent = bl;
  frontText.innerHTML = ft;
  backText.innerHTML = bt;
}

function flip(){
  flipped = !flipped;
  card.classList.toggle('flipped', flipped);
  document.getElementById('flipBtn').textContent = flipped ? 'Hide answer' : 'Show answer';
}

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js'));
