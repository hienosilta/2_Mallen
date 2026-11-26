 const idag = new Date();

const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
};

document.getElementById('dagens-datum').innerText =
    idag.toLocaleDateString('sv-SE', options);
 
 
 function goToTrans() {
    window.open("https://translate.google.com/?sl=auto&tl=sv&op=translate");
    
    
  }

  function goToW3Sc() {
    window.open("https://www.w3schools.com/howto/");
  }

function goToLearn() {
    window.open("l_index.html");
  }

function goToDesk() {
    window.open("http://localhost:5500/github_desktop.html");
   
  }

  function goToTop() {
    window.open("https://docs.github.com/en/desktop/overview/about-github-desktop");
   
  }

  function goToArkiv() {
    window.open("https://docs.github.com/en/get-started/using-git/about-git#about-repositories");
   
  }

  function goToUpps() {
    window.open("https://www.youtube.com/watch?v=HnVh4-h3gBw&t=1s");
   
  }

 function goToHuben() {
    window.open("github.html");
  }



  


  


  

