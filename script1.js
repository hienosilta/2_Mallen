// Funktion för att växla storlek på bild

const image = document.getElementById('zoomableImage');
        const overlay = document.getElementById('imageOverlay');

        // Funktion för att växla storlek
        function toggleZoom() {
            image.classList.toggle('enlarged');
            overlay.classList.toggle('active');
        }

        // Klicka på bilden för att förstora/förminska
        image.addEventListener('click', toggleZoom);

        // Klicka på den mörka bakgrunden för att stänga bilden
        overlay.addEventListener('click', toggleZoom);

        document.getElementById("demo").innerHTML = "<h2>Hello World</h2>";

        document.getElementById('dagens-datum')

        const idag = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('dagens-datum').innerText = idag.toLocaleDateString('sv-SE', options);
        console.log("Test");
        