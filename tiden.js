// Funktion med villkorssatser för tidsstyrda visdomsord

const timme = new Date().getHours();

let fraga = "";

if      (timme >= 6 && timme < 11) {
    fraga = "Vad är dagens viktigaste uppgift?";
}
else if (timme >= 11 && timme < 18) {
    fraga = "Hur går det med dagens viktigaste uppgift?";
}

else if (timme >= 18 && timme < 22) {
    fraga = "Vad har du lärt dig idag? Du sköter väl dagboken?";
}
 
else {
    fraga = "Gå och lägg dig.   Sömnen är viktig!";
}

document.getElementById("fraga").innerText = fraga;

//***********************************************
// Funktion för datumutskrift

 const idag = new Date();

const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
};

document.getElementById('dagens-datum').innerText =
    idag.toLocaleDateString('sv-SE', options);