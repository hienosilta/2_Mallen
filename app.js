avascript
const display = document.querySelector('#display');
const fetchBtn = document.querySelector('#fetch-btn');
const saveBtn = document.querySelector('#save-btn');
const favList = document.querySelector('#favorites');

let currentJoke = '';

// 1. Asynkron funktion som hämtar data från ett öppet API
async function getJoke() {
  display.textContent = 'Laddar...';
  
  try {
    const response = await fetch('https://appspot.com');
    
    if (!response.ok) throw new Error('Nätverksfel vid hämtning');
    
    // Destructuring: plocka ut setup och punchline direkt ur JSON-svaret
    const { setup, punchline } = await response.json();
    
    currentJoke = `${setup} — ${punchline}`;
    display.textContent = currentJoke;
  } catch (error) {
    display.textContent = `Något gick snett: ${error.message}`;
  }
}

// 2. Spara till LocalStorage och rita ut listan
function saveFavorite() {
  if (!currentJoke) return;
  
  // Hämta befintliga favoriter eller starta en tom array
  const saved = JSON.parse(localStorage.getItem('jokes')) || [];
  
  if (!saved.includes(currentJoke)) {
    saved.push(currentJoke);
    localStorage.setItem('jokes', JSON.stringify(saved));
    renderFavorites();
  }
}

function renderFavorites() {
  const saved = JSON.parse(localStorage.getItem('jokes')) || [];
  favList.innerHTML = saved.map(joke => `<li>${joke}</li>`).join('');
}

// Koppla händelser och ladda sparade favoriter vid start
fetchBtn.addEventListener('click', getJoke);
saveBtn.addEventListener('click', saveFavorite);
renderFavorites();