const origin = 'https://niat-clutch.vercel.app';
const games = [
  ['BGMI','bgmi','Battle royale','Team of 4','Drop into a shrinking battleground with three teammates. Clutch plays squads in third-person perspective.'],
  ['Free Fire MAX','free-fire-max','Battle royale','Team of 4','Prepare a four-player squad for the next Free Fire MAX edition. Check the tournament page for entry announcements.'],
  ['Call of Duty: Mobile','codm','Shooter','Team of 5','Coordinate a five-player squad and represent your campus in mobile multiplayer.'],
  ['Matiks','matiks','Mental math','Solo','Enter on your own and take on other students in head-to-head mental math duels.']
];
const $ = selector => document.querySelector(selector);
const cards = $('#cards');
function renderGames(filter) {
  cards.replaceChildren();
  games.forEach(([name,id,genre,format,description]) => {
    if (filter !== 'All' && !format.startsWith(filter)) return;
    const card = document.createElement('button');
    card.className = 'card';
    const soon = id === 'free-fire-max';
    card.innerHTML = `<img src="assets/${id}.webp" alt=""><span class="pill ${soon?'soon':''}">${soon?'COMING UP':'ENTRIES OPEN'}</span><span class="cardbody"><span class="cardmeta">${genre.toUpperCase()} · ${format.toUpperCase()}</span><strong class="cardtitle">${name}</strong></span>`;
    card.onclick = () => {
      $('#detailBody').innerHTML = `<img src="assets/${id}.webp" alt=""><div><span class="eyebrow accent">${genre.toUpperCase()} / ${format.toUpperCase()}</span><h3>${name}</h3><p>${description}</p><p>Entry availability depends on your city.</p><div class="actions"><a class="btn hot" href="${origin}/g/${id}">Tournament details</a>${soon?'':`<a class="btn ghost" href="${origin}/join">Register</a>`}</div></div>`;
      $('#detail').showModal();
    };
    cards.append(card);
  });
}
renderGames('All');
document.querySelectorAll('[data-filter]').forEach(button => {
  button.setAttribute('aria-pressed',button.classList.contains('selected'));
  button.onclick = () => {
    document.querySelectorAll('[data-filter]').forEach(other => {
      other.classList.toggle('selected',other === button);
      other.setAttribute('aria-pressed',other === button);
    });
    renderGames(button.dataset.filter);
  };
});
$('.close').onclick = () => $('#detail').close();
$('#detail').onclick = e => { if(e.target === $('#detail')) $('#detail').close(); };
const cities = ['Vizag Edition','Bangalore','Pune','Delhi NCR','Jaipur','Coimbatore','Kanyakumari','Nashik','Lucknow','Kolhapur','Vijaywada Edition','Hyderabad','Mangalore','Chennai'];
cities.forEach((city,i) => $('#city').add(new Option(city,i)));
function updateCity() {
  const i = Number($('#city').value);
  const status = i < 10 ? 'Live edition' : i === 10 ? 'Coming up' : 'Finished';
  const info = i === 0 ? 'Registration closes 1 December 2026 at 11:59 AM.' : i < 10 ? 'Entry windows vary by title.' : i === 10 ? 'Registration has yet to open.' : 'This city has completed its tournament.';
  $('#cityInfo').innerHTML = `<strong>${cities[i]} · ${status}</strong><p>${info}</p>`;
}
$('#city').onchange = updateCity;
updateCity();
const questions = [
  ['Who can compete?','Current NIAT students compete in their city edition. Every player in a team must belong to the same campus. Entry is free.'],
  ['How do I register my squad?','Use the registration link to verify your NIAT ID and the last four digits of your phone, then create your account. The captain registers the squad and shares its invite code. Each teammate joins with that code and enters their own game ID.'],
  ['Can I enter solo?','Matiks is a solo competition. Register with your own account. BGMI and Free Fire MAX require four players, and Call of Duty: Mobile requires five.'],
  ['When does my city open?','Check your city edition and the tournament details for your chosen game. Each game has its own registration window.'],
  ['Why is my in-game ID required?','Organisers match results to the account you actually play on. Your teammates can see your name, NIAT ID and game ID.']
];
$('#faq').innerHTML = questions.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');
const field = $('#field'), target = $('#target');
let points = 0, combo = 0, value = 100, timer, deadline = 0;
function placeTarget() {
  value = Math.random() < .16 ? 300 : 100;
  target.style.background = value === 300 ? '#ff2449' : '#ffffff';
  target.style.left = Math.random() * (field.clientWidth - 36) + 'px';
  target.style.top = Math.random() * (field.clientHeight - 36) + 'px';
}
function endRound() {
  clearInterval(timer);
  deadline = 0;
  target.hidden = true;
  $('#idle').hidden = false;
  $('#time').textContent = '0s';
  $('#result').textContent = 'Round complete · ' + points + ' points';
  $('#start').disabled = false;
  $('#start').textContent = 'Play again';
}
$('#start').onclick = () => {
  points = combo = 0;
  $('#points').textContent = '0 pts';
  $('#combo').textContent = '0× combo';
  $('#time').textContent = '15s';
  $('#result').textContent = '';
  $('#idle').hidden = true;
  target.hidden = false;
  $('#start').disabled = true;
  deadline = Date.now() + 15000;
  placeTarget();
  target.focus({preventScroll:true});
  timer = setInterval(() => {
    const left = Math.ceil((deadline-Date.now())/1000);
    if (left <= 0) endRound();
    else $('#time').textContent = left+'s';
  },100);
};
field.onclick = e => {
  if(!deadline) return;
  if(Date.now() >= deadline) return endRound();
  if(e.target === target) {
    points += value;
    combo++;
    $('#points').textContent = points+' pts';
    placeTarget();
  } else combo = 0;
  $('#combo').textContent = combo+'× combo';
};
const paths = {team:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>'};
document.querySelectorAll('[data-icon]').forEach(i => i.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">${paths[i.dataset.icon]}</svg>`);

const motionButton = document.querySelector('.motion');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
function setMotionPaused(paused) {
  document.body.classList.toggle('paused', paused);
  motionButton.setAttribute('aria-pressed', String(paused));
  motionButton.setAttribute('aria-label', paused ? 'Play animations' : 'Pause animations');
  motionButton.firstElementChild.textContent = paused ? '▷' : 'Ⅱ';
}
setMotionPaused(motionPreference.matches);
motionPreference.addEventListener('change', event => setMotionPaused(event.matches));
motionButton.addEventListener('click', () => setMotionPaused(!document.body.classList.contains('paused')));
