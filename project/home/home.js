
window.addEventListener("scroll", function () {
  const nav = document.querySelector("nav");
  if (!nav) return;
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});


(function () {
  const track = document.getElementById("testTrack");
  if (!track) return;

  let current = 0;
  const cards = track.querySelectorAll(".test-card");
  const total = cards.length;

 
  setInterval(function () {
    current = (current + 1) % total;
    const cardWidth = cards[0].offsetWidth + 25; 
    track.style.transform = `translateX(-${current * cardWidth}px)`;
  }, 4000);
})();
