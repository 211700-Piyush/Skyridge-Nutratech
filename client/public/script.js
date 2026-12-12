(() => {
  const intro = document.getElementById("intro");
  const homepage = document.getElementById("homepage");
  const skipButton = document.getElementById("skipIntro");
  const replayButton = document.getElementById("replayIntro");
  const year = document.getElementById("year");
  const INTRO_DURATION = 3500;

  year.textContent = new Date().getFullYear();
  let introTimer;

  function showHomepage() {
    window.clearTimeout(introTimer);
    intro.classList.add("is-leaving");
    intro.style.transition = "opacity .7s ease, visibility .7s ease";
    intro.style.opacity = "0";
    intro.style.visibility = "hidden";
    window.setTimeout(() => {
      intro.classList.add("d-none");
      homepage.classList.remove("d-none");
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 720);
  }

  function playIntro() {
    homepage.classList.add("d-none");
    intro.classList.remove("d-none");
    intro.style.opacity = "1";
    intro.style.visibility = "visible";
    // Restart CSS animations each time the intro is replayed.
    intro.querySelector(".brand-logo").style.animation = "none";
    intro.querySelector(".tagline").style.animation = "none";
    intro.querySelector(".intro-vignette").style.animation = "none";
    intro.querySelector(".light-sweep").style.animation = "none";
    intro.querySelector(".intro-progress span").style.animation = "none";
    void intro.offsetWidth;
    intro.querySelector(".brand-logo").style.animation = "";
    intro.querySelector(".tagline").style.animation = "";
    intro.querySelector(".intro-vignette").style.animation = "";
    intro.querySelector(".light-sweep").style.animation = "";
    intro.querySelector(".intro-progress span").style.animation = "";
    introTimer = window.setTimeout(showHomepage, INTRO_DURATION);
  }

  skipButton.addEventListener("click", showHomepage);
  replayButton.addEventListener("click", playIntro);
  introTimer = window.setTimeout(showHomepage, INTRO_DURATION);
})();
