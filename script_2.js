//Funktion för att fånga upp det som skrivs i textruta


javascript
// Hämta elementen från HTML-sidan
const textRuta = document.getElementById('minText');
const sparaKnapp = document.getElementById('sparaKnapp');
const rensaKnapp = document.getElementById('rensaKnapp');

// 1. HÄMTA: Körs direkt när sidan laddas
const sparadText = localStorage.getItem('minAnteckning');
if (sparadText) {
  textRuta.value = sparadText;
}

// 2. SPARA: Körs när man klickar på "Spara text"
sparaKnapp.addEventListener('click', () => {
  localStorage.setItem('minAnteckning', textRuta.value);


  alert('Texten är sparad!');
});

// 3. RENSA: Tar bort texten från både rutan och localStorage
rensaKnapp.addEventListener('click', () => {
  localStorage.removeItem('minAnteckning');
  textRuta.value = '';
});

// 4. Provar kopplingen


