const fades = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
  fades.forEach(fade => {
    const pos = fade.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      fade.classList.add('show');
    }
  });
});

const music = document.getElementById("bgMusic");
let playing = false;

function toggleMusic() {
  if (!playing) {
    music.play();
  } else {
    music.pause();
  }
  playing = !playing;
}
