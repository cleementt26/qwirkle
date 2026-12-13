'use strict';
const $ = id => document.getElementById(id);
const escapeText = text => String(text).replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths = {
  book:'<path d="M12 6C9 4 5 3.5 2 4.5v15c3-1 7-.5 10 1.2 3-1.7 7-2.2 10-1.2v-15C19 3.5 15 4 12 6Zm0 0v14"/>',
  reset:'<path d="M3 4v6h6M3.3 9.5A9 9 0 1 1 4 16"/>',
  userplus:'<circle cx="9" cy="7" r="4"/><path d="M2 21v-1a7 6 0 0 1 14 0v1M19 8v7m-3.5-3.5h7"/>',
  minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>',
  check:'<path d="m4 12 5.3 5.3L20 6.7" stroke-width="2.6"/>',
  pencil:'<path d="m15 5 4 4M4 16 17 3a1.8 1.8 0 0 1 2.5 0L21 4.5A1.8 1.8 0 0 1 21 7L8 20l-5 1Z"/>',
  skip:'<path d="M18.5 5v14M5.5 5l9 7-9 7Z"/>',
  undo:'<path d="m8 4-6 6 6 6M3 10h11c5.5 0 8 3.6 8 9"/>',
  flag:'<path d="M4.5 22V4m0 0C11.5-1 13 8 20 3v11c-7 5-8.5-4-15.5 1Z"/>',
  history:'<path d="M2.5 4.5V10h5.4M3 9a9.3 9.3 0 1 1 .8 8M12 7v5l3.5 2.5"/>',
  sparkles:'<path d="M10 4Q11 12 18 13Q11 14 10 22Q9 14 2 13Q9 12 10 4Z" fill="#ffb91e"/><path d="M18 1v6m-3-3h6M20 17v4m-2-2h4"/>',
  close:'<path d="M6 6l12 12M6 18 18 6"/>',
  trophy:'<path d="M6 3h12v5q0 8-6 8T6 8ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 4v5m-4 0h8"/>',
  crown:'<path d="M4 17 2 6l6 4 4-7 4 7 6-4-2 11Zm0 4h16"/>',
  trash:'<path d="M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7"/>'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(node => {node.outerHTML = icon(node.dataset.icon);});
const palette = [
  ['#ffb3a5','#ff6657'], ['#ffe392','#ffbe1f'], ['#9de3ca','#2cc396'], ['#cfbfff','#a27af9'],
  ['#a9d8ff','#51a8fa'], ['#ffcda0','#ff9236'], ['#ffbddc','#fe75ab'], ['#d3ea97','#a1cf42']
];
const shapes = [
  '<path d="M50 14C63-2 80 7 78 24C97 21 104 41 87 51C103 63 94 82 77 78C80 97 60 102 49 87C36 103 18 95 22 77C3 81-3 61 13 50C-3 38 5 20 23 23C20 5 39-2 50 14Z"/>',
  '<path d="M44 9Q50-3 56 9L63 26Q65 33 73 36L91 44Q103 50 91 56L73 63Q66 66 63 73L56 91Q50 103 44 91L37 73Q34 66 27 63L9 56Q-3 50 9 44L27 36Q35 33 37 26Z"/>',
  '<path d="M50 16C78-12 111 25 84 50C111 77 76 111 50 84C23 111-11 76 16 50C-11 23 24-11 50 16Z"/>',
  '<rect x="15" y="15" width="70" height="70" rx="10" transform="rotate(45 50 50)"/>',
  '<circle cx="50" cy="50" r="44"/>',
  '<rect x="9" y="9" width="82" height="82" rx="15"/>'
];
const faceEyes = [
  '<ellipse cx="38" cy="44" rx="3.6" ry="6"/><ellipse cx="61" cy="44" rx="3.6" ry="6"/>',
  '<path d="M33 47q5-10 10 0M56 47q5-10 10 0" fill="none" stroke="#232224" stroke-width="3.7" stroke-linecap="round"/>',
  '<ellipse cx="38" cy="43" rx="3.5" ry="6"/><path d="M56 46q5-8 11-2" fill="none" stroke="#232224" stroke-width="3.7" stroke-linecap="round"/>',
  '<ellipse cx="38" cy="44" rx="3.6" ry="6"/><ellipse cx="62" cy="44" rx="3.6" ry="6"/>'
];
const mouths = ['<path d="M38 56Q49 73 61 56" fill="none" stroke="#232224" stroke-width="3.5" stroke-linecap="round"/>',
  '<path d="M43 54Q50 56 57 54C57 67 43 67 43 54Z"/>',
  '<path d="M40 56Q53 70 61 54" fill="none" stroke="#232224" stroke-width="3.5" stroke-linecap="round"/>',
  '<path d="M38 54Q50 57 62 54C60 73 40 73 38 54Z"/><path d="M43 64Q50 59 57 64Q50 70 43 64" fill="#ff8c90"/>'];
const colors = id => palette[id%palette.length];
function mascot(id,mini = false) {
  const pos = id % 4;
  return `<svg aria-hidden="true" class="${mini?'mini':'mascot'}" viewBox="0 0 100 100" fill="${colors(id)[1]}">
    <g transform="rotate(${[-12,9,13,-8][pos]} 50 50)" stroke="#242327" stroke-width="${mini?3.5:2.4}" stroke-linejoin="round">${shapes[id%6]}
    <g fill="#232224" stroke="none">${faceEyes[pos]}${mouths[pos]}</g>
    <g fill="#fff" opacity=".47" stroke="none"><ellipse cx="30" cy="52" rx="4.3" ry="2.4"/><ellipse cx="69" cy="52" rx="4.3" ry="2.4"/></g>
    </g></svg>`;
}
const key = 'qwirkle.scores.fr.v1';
function loadGame(){
  try { const s = JSON.parse(localStorage.getItem(key)); if (Scores.valid(s)) return s; } catch {}
  return Scores.create();
}
let g = loadGame();
let info;
const active = () => info.byId.get(g.active);
const nameOf = id => escapeText(info.byId.get(id).name);
function save(){
  try {localStorage.setItem(key,JSON.stringify(g)); $('storage-note').hidden = true;}
  catch { $('storage-note').hidden = false; }
}
let timer;
function toast(message) {
  clearTimeout(timer);
  $('toast').textContent = message;
  $('toast').hidden = false;
  timer = setTimeout(()=> { $('toast').hidden = true; },2400);
}
$('shortcuts').innerHTML = [1,2,3,4,5,6].map(n=>`<button data-action="step" data-value="${n}">+${n}</button>`).join('');
const playfield = $('players');
function renderPlayers(){
  const n = g.players.length;
  playfield.classList.toggle('many', n>4);
  playfield.style.setProperty('--count', n<=5?n:n===6?3:4);
  playfield.innerHTML = g.players.map(({id})=>{
    const p = info.byId.get(id), name = nameOf(id);
    const current = !g.ended && g.active === id;
    const winner = info.winners.includes(p) && (g.ended || p.total>0);
    return `<article class="player${current?' current':''}" style="--paper:${colors(id)[0]};--fill:${colors(id)[1]}">
      <button class="choose" data-action="choose" data-id="${id}" aria-label="${name}, ${p.total} points${g.ended?'':', sélectionner pour jouer'}" aria-pressed="${current}" ${g.ended?'disabled':''}>
        <span class="total d${String(p.total).length}">${p.total}<span>pts</span></span>${mascot(id)}
      </button>
      <button class="name" data-action="edit" data-id="${id}" aria-label="Modifier ${name}" ${g.ended?'disabled':''}><span>${name}</span>${g.ended?'':icon('pencil')}</button>
      ${winner?`<span class="lead" title="En tête">${icon('crown')}</span>`:''}
      ${current?'<svg class="rays" viewBox="0 0 36 34" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linecap="round"><path d="m27 13-1-11M16 18 6 8m5 19-9 1"/></svg>':''}
    </article>`;
  }).join('');
}
function renderHistory(){
  $('undo').hidden = g.ended;
  $('undo').disabled = !g.moves.length;
  const bonusRow = g.bonus === null ? '' : `<div class="history-row">${mascot(g.bonus,true)}<span class="who">${nameOf(g.bonus)}<small>Dernière tuile</small></span><b>+6</b></div>`;
  const rows = g.moves.map(({id,value,q},i) => {
    const details = [`Tour ${info.rounds[i]}`];
    if (!value) details.push('Tour passé');
    if (q) details.push((q>1?q+' Qwirkles':'Qwirkle'));
    return `<button data-action="correct" data-id="${i}" class="history-row" ${g.ended?'disabled':''} title="${g.ended?'Coup':'Corriger le coup'}">
      ${mascot(id,true)}
      <span class="who"><span>${nameOf(id)}</span><small>${details.join(' · ')}</small></span>
      <b>+${value}</b>${g.ended?'':icon('pencil')}</button>`;
  }).reverse().join('');
  $('history-content').innerHTML = bonusRow || rows ? `<div class="moves">${bonusRow}${rows}</div>` :
    '<div class="empty"><img alt="" src="history.svg" width="143" height="84"><strong>Aucun coup joué</strong><p>Les coups apparaîtront ici.</p></div>';
}
function renderResults(){
  const title = info.winners.length>1 ? 'Victoire partagée !' : nameOf(info.winners[0].id)+' gagne !';
  $('results').innerHTML = `<h2>${icon('trophy')}<span>${title}</span></h2>
    <ol>${info.rank.map(p=>`<li><b>${info.rank.findIndex(r=>r.total===p.total)+1}.</b>${mascot(p.id,true)}<span>${nameOf(p.id)}</span><strong>${p.total} pts</strong></li>`).join('')}</ol>
    <button class="primary" data-action="new">${icon('reset')}Rejouer</button>`;
}
function updatePoints() {
  $('points').value = g.pending;
  $('sizer').textContent = g.pending;
  document.querySelector('[data-value="-1"]').disabled = g.pending===0;
}
function render(persist = true) {
  info = Scores.summary(g);
  $('page-title').textContent = g.ended ? 'Scores finaux':'Tableau des scores';
  $('round').hidden = $('add-player').hidden = $('counter').hidden = g.ended;
  $('results').hidden = !g.ended;
  $('round').textContent = 'Tour ' + (active().turns+1);
  renderPlayers();
  if (g.ended) renderResults();
  $('current').innerHTML = mascot(g.active,true) + '<span>Au tour de '+ nameOf(g.active).replace(/ (\d+)$/,'&nbsp;$1') +'</span>';
  $('finish').innerHTML = g.ended ? icon('undo')+'Reprendre la partie' : icon('flag')+'Terminer la partie';
  renderHistory();
  updatePoints();
  if (persist) save();
}
function increment(n,q=false) {
  if(g.pending + n > 999) return toast('Maximum de 999 points par coup.');
  Scores.set(g,g.pending+n,g.q+Number(q));
  updatePoints(); save();
  $('announce').textContent = g.pending+' points à valider.';
}
function commit(skip = false) {
  if (!skip && !g.pending) {
    $('points').focus();
    $('points').select();
    return toast('Saisis un score ou choisis « Passer ».');
  }
  const msg = active().name + (skip ? ' passe son tour.' : ' marque '+g.pending+' points.');
  const q = g.q;
  Scores.play(g,skip);
  render();
  $('announce').textContent = msg+' Au tour de '+active().name+'.';
  if(!skip && q) celebrate();
}
function celebrate(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for(let i=0;i<32;i++){
    const dot = document.createElement('i');
    dot.className='confetti';
    dot.style.left = (5+Math.random()*90)+'%';
    dot.style.backgroundColor = colors(i)[1];
    document.body.append(dot);
    const a=dot.animate([{transform:'translate(0,-24px) rotate(0deg)'},{transform:`translate(${Math.random()*80-40}px,102vh) rotate(${360+Math.random()*400}deg)`}],{duration:900+Math.random()*700,delay:Math.random()*280,easing:'ease-in'});
    a.onfinish=()=>dot.remove();
  }
}

const modal = $('modal');
function openDialog(title, body, confirmLabel, action, extra='', danger=false) {
  modal.innerHTML = `<form>
    <div class="dialog-head"><h2 id="modal-heading">${title}</h2><button type="button" class="close" data-action="close" aria-label="Fermer">${icon('close')}</button></div>
    ${body}
    <div class="dialog-actions">${extra}<button type="submit" class="primary${danger?' danger':''}">${confirmLabel}</button></div>
  </form>`;
  modal.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const data = new FormData(e.target);
    if(action && action(data) === false) return;
    modal.close();
    if(action) render();
  };
  if(!modal.open) modal.showModal();
  const field = modal.querySelector('input[type="text"]');
  if (field) {field.focus(); field.select();}
}
const cancel = '<button type="button" class="outline" data-action="close">Annuler</button>';
function editPlayer(id) {
  const adding = id === undefined;
  if (adding) {
    id = 0;
    while(g.players.some(p=>p.id===id)) id++;
  }
  let n = g.players.length + 1;
  while(g.players.some(p=>p.name==='Joueur '+n)) n++;
  const name = adding ? 'Joueur '+n:nameOf(id);
  const del = g.players.length>2 && !adding ? `<button type="button" class="remove" data-action="remove" data-id="${id}" title="Retirer ce joueur" aria-label="Retirer ce joueur">${icon('trash')}</button>` : '';
  openDialog(adding?'Ajouter un joueur':'Modifier le joueur',
    `<label class="field-label" for="player-name">Prénom ou pseudo</label><div class="name-field">${mascot(id,true)}<input type="text" name="name" id="player-name" value="${name}" maxlength="24" autocomplete="off" required autofocus></div>`,
    adding?'Ajouter':'Enregistrer', data => {
      const value = data.get('name').trim();
      if(!value) { $('player-name').value=''; $('player-name').reportValidity(); return false; }
      if(adding) g.players.push({id,name:value});
      else g.players.find(p=>p.id===id).name = value;
    }, del+cancel);
}
function removePlayer(id){
  openDialog('Retirer '+nameOf(id)+' ?', '<p>Son score et tous ses coups seront supprimés de la partie.</p>', 'Retirer',()=>Scores.remove(g,id),cancel,true);
}
function newGame(){
  openDialog('Nouvelle partie',`<p>Les scores seront remis à zéro et l’historique de cette partie sera effacé.</p>
    <label class="checkbox"><input type="checkbox" name="keep" checked>Garder les ${g.players.length} joueurs</label>`,
    'Commencer',data=>{g=Scores.create(data.has('keep')?g.players:undefined);window.scrollTo(0,0);},cancel);
}
function correct(i){
  const m = g.moves[i];
  openDialog('Corriger le coup',
    `<label class="field-label" for="new-points">${nameOf(m.id)} · Tour ${info.rounds[i]}</label>
    <input type="text" name="points" inputmode="numeric" pattern="[0-9]{1,3}" id="new-points" value="${m.value}" maxlength="3" required autofocus>
    <p class="hint">Indique le total du coup, bonus Qwirkle inclus. Pour un tour passé, saisis 0.</p>`,
    'Enregistrer', data=>{m.value=Number(data.get('points')); m.q=Math.min(m.q,Math.floor(m.value/12));},cancel);
}
function finish(){
  if(g.ended){Scores.resume(g);render();return;}
  const proposed = g.pending || !g.moves.length ? g.active : g.moves.at(-1).id;
  openDialog('Terminer la partie',
    `${g.pending?`<p>Les <b>${g.pending} points</b> de ${nameOf(g.active)} seront ajoutés au score.</p>`:''}
    <p>Qui a posé sa dernière tuile une fois le sac vide ? Ce joueur reçoit <b>6 points de bonus</b>.</p>
    <label for="bonus" class="field-label">Bonus de fin de partie</label>
    <div class="select"><select name="bonus" id="bonus">${g.players.map(p=>`<option value="${p.id}" ${p.id===proposed?'selected':''}>${nameOf(p.id)} (+6)</option>`).join('')}<option value="">Sans bonus</option></select></div>`,
    'Voir le classement',data=>{const b=data.get('bonus'); Scores.finish(g,b===''?null:Number(b)); celebrate();window.scrollTo(0,0);},cancel);
}
function rules(){
  openDialog('Compter les points', `<div class="rules">
    <h3>Les lignes</h3><p>Compte 1 point par tuile dans chaque ligne créée ou prolongée. Une tuile à l’intersection compte dans les deux lignes. Pour des lignes de 3 et 4 tuiles, touche <b>+3</b> puis <b>+4</b>.</p>
    <h3>Qwirkle</h3><p>Une ligne complète de 6 vaut 12 points. Utilise <b>Qwirkle +12</b> une fois par ligne complète, sans ajouter les 6 tuiles une deuxième fois.</p>
    <h3>À chaque tour</h3><p>Touche le nombre au centre pour saisir un total. Valide pour passer au joueur suivant. En cas d’échange de tuiles, touche <b>Passer</b>. Pour changer de joueur, touche sa carte. Pour corriger un coup, touche-le dans l’historique.</p>
    <h3>Fin de partie</h3><p>Une fois le sac vide, la personne qui pose sa dernière tuile gagne 6 points de plus. Touche <b>Terminer la partie</b> pour attribuer ce bonus. En cas d’égalité, la victoire est partagée.</p>
    <p class="hint">La partie est enregistrée automatiquement dans ce navigateur.</p>
    </div>`, 'Compris');
}
function guardPending(title, label, action) {
  if(g.pending) openDialog(title, `<p>Les ${g.pending} points en cours de saisie seront effacés.</p>`,label,action,cancel);
  else {action();render();}
}
const actions = {
  rules, new:newGame, finish, close:()=>modal.close(), add:()=>editPlayer(), edit:editPlayer, remove:removePlayer,
  choose:id=>{
    if(g.active===id) return;
    g.active=id;
    render();
    $('announce').textContent='Au tour de '+active().name;
  },
  step:(_,btn)=>increment(Number(btn.dataset.value)), qwirkle:()=>increment(12,true),
  validate:()=>commit(), skip:()=>guardPending('Passer ce tour ?', 'Passer',()=>commit(true)),
  correct, undo:()=>guardPending('Annuler le dernier coup ?', 'Confirmer',()=>{Scores.undo(g);toast('Dernier coup annulé.');})
};
document.addEventListener('click',e=>{
  const btn = e.target.closest('button[data-action]');
  if(!btn || btn.disabled) return;
  actions[btn.dataset.action](Number(btn.dataset.id),btn);
});
modal.addEventListener('click',e=>{
  if(e.target!==modal) return;
  const r=modal.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) modal.close();
});
const points = $('points');
points.addEventListener('focus',()=>points.select());
points.addEventListener('click',()=>points.select());
points.addEventListener('input',()=>{
  const text = points.value.replace(/\D/g,'').slice(0,3);
  points.value=text;
  $('sizer').textContent=text||'0';
  Scores.set(g,Number(text));
  document.querySelector('[data-value="-1"]').disabled=!g.pending;
  save();
});
points.addEventListener('blur',updatePoints);
points.addEventListener('keydown',e=>{ if(e.key==='Enter'){e.preventDefault();points.blur();commit();} });
window.addEventListener('storage',e=>{
  if(e.key!==key || !e.newValue) return;
  try {
    const next=JSON.parse(localStorage.getItem(key));
    if(!Scores.valid(next)) return;
    g=next;modal.close();render(false);
  } catch {}
});
render();
