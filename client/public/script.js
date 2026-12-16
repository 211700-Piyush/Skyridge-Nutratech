(() => {
  const intro = document.getElementById("intro");
  const homepage = document.getElementById("homepage");
  const skipButton = document.getElementById("skipIntro");
  const replayButton = document.getElementById("replayIntro");
  const year = document.getElementById("year");
  const INTRO_DURATION = 3500;

  if (!intro || !homepage || !skipButton || !replayButton) return;

  if (year) year.textContent = new Date().getFullYear();
  let introTimer;
  let transitionTimer;

  function showHomepage() {
    window.clearTimeout(introTimer);
    window.clearTimeout(transitionTimer);
    intro.classList.add("is-leaving");
    intro.style.transition = "opacity .7s ease, visibility .7s ease";
    intro.style.opacity = "0";
    intro.style.visibility = "hidden";
    transitionTimer = window.setTimeout(() => {
      intro.classList.add("d-none");
      homepage.classList.remove("d-none");
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 720);
  }

  function playIntro() {
    window.clearTimeout(introTimer);
    window.clearTimeout(transitionTimer);
    homepage.classList.add("d-none");
    intro.classList.remove("d-none", "is-leaving");
    intro.style.opacity = "1";
    intro.style.visibility = "visible";

    // Restart the text and cinematic background animations on every replay.
    const animated = [
      intro.querySelector(".brand-name"),
      intro.querySelector(".tagline"),
      intro.querySelector(".intro-vignette"),
      intro.querySelector(".light-sweep"),
      intro.querySelector(".intro-progress span")
    ].filter(Boolean);

    animated.forEach((element) => { element.style.animation = "none"; });
    void intro.offsetWidth;
    animated.forEach((element) => { element.style.animation = ""; });

    introTimer = window.setTimeout(showHomepage, INTRO_DURATION);
  }

  skipButton.addEventListener("click", showHomepage);
  replayButton.addEventListener("click", playIntro);
  introTimer = window.setTimeout(showHomepage, INTRO_DURATION);
})();
