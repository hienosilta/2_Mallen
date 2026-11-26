 
  document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    const nyckel = "sparade_identiteter";
    const tabellHuvud = document.getElementById("tabell-huvud");
    const tabellKropp = document.getElementById("tabell-kropp");
    const rensaBtn = document.getElementById("rensa-btn");

    // Funktion som hämtar data från localStorage och bygger tabellen
    function uppdateraTabell() {
      const data = JSON.parse(localStorage.getItem(nyckel)) || [];
      tabellHuvud.innerHTML = "";
      tabellKropp.innerHTML = "";

      if (data.length === 0) {
        tabellKropp.innerHTML = "<tr><td style='padding: 8px;'>Inga registreringar sparade ännu.</td></tr>";
        return;
      }

      // Skapa rubriker automatiskt utifrån fälten i den första registreringen
      // (Hoppar över 'sparad_tidpunkt' eftersom datum och klockslag redan visas separat)
      const kolumner = Object.keys(data[0]).filter(k => k !== "sparad_tidpunkt");

      kolumner.forEach(kolumn => {
        const th = document.createElement("th");
        th.style.padding = "8px";
        // Gör rubriken snyggare (t.ex. "full_name" -> "Full name")
        th.textContent = kolumn.replace(/_/g, " ").replace(/^\w/, c => c.toUpperCase());
        tabellHuvud.appendChild(th);
      });

      // Fyll på med en rad för varje registrering
      data.forEach(rad => {
        const tr = document.createElement("tr");
        kolumner.forEach(kolumn => {
          const td = document.createElement("td");
          td.style.padding = "8px";
          td.textContent = rad[kolumn] || "-";
          tr.appendChild(td);
        });
        tabellKropp.appendChild(tr);
      });
    }

    // Lyssna på när formuläret skickas in
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const formData = new FormData(form);
      const dataObj = {};

      formData.forEach((value, key) => {
        if (value instanceof File) {
          dataObj[key] = value.name ? value.name : "Ingen fil vald";
        } else {
          dataObj[key] = value;
        }
      });

      const nu = new Date();
      dataObj.registreringsdatum = nu.toLocaleDateString("sv-SE");
      dataObj.registreringsklockslag = nu.toLocaleTimeString("sv-SE");
      dataObj.sparad_tidpunkt = nu.toLocaleString("sv-SE");

      const befintligData = JSON.parse(localStorage.getItem(nyckel)) || [];
      befintligData.push(dataObj);
      localStorage.setItem(nyckel, JSON.stringify(befintligData));

      alert(`Tack! Din registrering sparades den ${dataObj.registreringsdatum} kl. ${dataObj.registreringsklockslag}.`);
      form.reset();

      // Rita om tabellen direkt med den nya raden
      uppdateraTabell();
    });

    // Knapp för att rensa all data
    rensaBtn.addEventListener("click", function () {
      if (confirm("Är du säker på att du vill radera alla sparade registreringar?")) {
        localStorage.removeItem(nyckel);
        uppdateraTabell();
      }
    });

    // Visa eventuella tidigare registreringar direkt när sidan laddas
    uppdateraTabell();
  });

