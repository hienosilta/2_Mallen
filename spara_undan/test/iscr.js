
// Leta upp formuläret
const formulär = document.getElementById("registrering");

// Leta även upp formuläret
const formulär = document.getElementById("mail")

// När användaren klickar på Spara 
formulär.addEventListener("submit", function(event) {

    // Stoppar normal formulärskickning
    event.preventDefault();

    // Hämtar värden
    const förnamn = document.getElementById("f_namn").value;
    const efternamn = document.getElementById("e_namn").value;
    const e_mail = document.getElementById("e_mail").value;

    // Skapar ett objekt
    const person = {
        förnamn: förnamn,
        efternamn: efternamn,
        e_mail: e_mail
    };

    // Sparar i localStorage
    localStorage.setItem(
        "användare",
        JSON.stringify(person)
    );

    alert("Uppgifterna sparades!");
});