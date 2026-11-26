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
    
    // Destructuring: plocka ut setup och punchline direkt ur 
    JSON-svaret
    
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


/*Här får du ett komplett litet startprojekt ("spanare") som du 
kan kopiera, klistra in och leka med direkt i en enkel 
HTML-fil. Det kombinerar Fetch, async/await, destructuring 
och DOM-manipulation utan att du behöver installera något 
eller skaffa API-nycklar.
Uppdraget: En enkel "Skämt- och faktahämtare"
Skapa en mapp på datorn med två filer: index.html och app.js.
1. index.html


Utmaningar att testa under veckan
    • Lägg till en "Ta bort"-knapp bredvid varje sparad 
    favorit så du får öva på .filter() och att uppdatera 
    localStorage.
    • Byt API: Testa att byta ut URL:en mot ett annat öppet 
    API (t.ex. https://adviceslip.comför livsråd) och anpassa 
    destructuring-raden efter det nya JSON-formatet.
    • Laddningsstatus: Gör så att "Hämta nytt skämt"-knappen 
    blir inaktiverad (disabled = true) medan anropet pågår så 
    man inte kan dubbelklicka.
    
Hör av dig nästa vecka med hur det gick med utmaningarna 
eller om du vill ha hjälp att felsökanågot i koden!

*/