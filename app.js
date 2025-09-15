
let deferredPrompt;
const installBanner = document.querySelector('.install-banner');
const btnInstall = document.getElementById('btnInstall');
const ageModal = document.getElementById('ageModal');
const enterBtn = document.getElementById('enterBtn');
const leaveBtn = document.getElementById('leaveBtn');
const grid = document.getElementById('grid');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');

// Fake content items (replace with your API or JSON)
const ITEMS = Array.from({length: 20}).map((_,i)=>({
  id:i+1,
  title:`Sample Category ${i+1}`,
  views: Math.floor(Math.random()*5000)+500,
  time: Date.now() - Math.floor(Math.random()*10)*86400000,
  src:'assets/placeholder.jpg'
}));

function render(items){
  grid.innerHTML = items.map(item => `
    <a class="card" href="#" data-id="${item.id}" rel="nofollow noopener">
      <img src="${item.src}" alt="thumb">
      <div class="p">
        <h3>${item.title}</h3>
        <div class="meta">
          <span>${Math.floor(item.views/100)/10}k views</span>
          <span>${new Date(item.time).toLocaleDateString()}</span>
        </div>
      </div>
    </a>
  `).join('');
}

function filterAndSort(){
  const q = (searchInput.value || '').toLowerCase();
  let list = ITEMS.filter(x => x.title.toLowerCase().includes(q));
  const s = sortSelect.value;
  if (s === 'new') list.sort((a,b)=>b.time - a.time);
  if (s === 'popular') list.sort((a,b)=>b.views - a.views);
  render(list);
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBanner.classList.add('show');
});

btnInstall?.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBanner.classList.remove('show');
  console.log('Install outcome:', outcome);
});

// Age gate
function showAgeGate(){
  const ok = localStorage.getItem('age_ok');
  if (ok === '1') return;
  ageModal.classList.add('active');
  document.body.style.overflow='hidden';
}
enterBtn?.addEventListener('click', ()=>{
  localStorage.setItem('age_ok','1');
  ageModal.classList.remove('active');
  document.body.style.overflow='';
});
leaveBtn?.addEventListener('click', ()=>{
  window.location.href = 'https://www.google.com';
});

// Init
window.addEventListener('DOMContentLoaded', ()=>{
  render(ITEMS);
  filterAndSort();
  showAgeGate();
  searchInput?.addEventListener('input', filterAndSort);
  sortSelect?.addEventListener('change', filterAndSort);
  // Register SW
  if ('serviceWorker' in navigator){
    navigator.serviceWorker.register('./sw.js').catch(console.warn);
  }
});
