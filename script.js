
const chapters = ['home', 'hello', 'promise', 'flowers', 'memories', 'song', 'letter', 'ending'];
let currentChapter = null;

function showChapter(id) {
  const target = document.getElementById(id);
  if (!target || id === currentChapter) return;

  const curtain = document.getElementById('sceneCurtain');

  if (curtain) {
    curtain.classList.remove('play');
    void curtain.offsetWidth;
    curtain.classList.add('play');
  }

  chapters.forEach(chapterId => {
    const section = document.getElementById(chapterId);
    if (section) {
      section.classList.toggle('active', chapterId === id);
    }
  });

  currentChapter = id;

  const index = Math.max(0, chapters.indexOf(id));
  const progress = document.getElementById('progressFill');

  if (progress) {
    progress.style.width = `${((index + 1) / chapters.length) * 100}%`;
  }

  document.querySelectorAll('[data-go]').forEach(link => {
    link.classList.toggle('active-link', link.dataset.go === id);
  });

  target.scrollTop = 0;
}

// Chapter navigation
document.querySelectorAll('[data-next]').forEach(button => {
  button.addEventListener('click', () => {
    showChapter(button.dataset.next);
  });
});

document.querySelectorAll('[data-go]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    showChapter(link.dataset.go);
  });
});

// Distance cards
document.querySelectorAll('.distance-card').forEach(card => {
  card.addEventListener('click', () => {
    const expanded = card.classList.toggle('expanded');

    card.setAttribute('aria-expanded', String(expanded));

    const hint = card.querySelector('.tap-hint');
    if (hint) {
      hint.textContent = expanded
        ? 'TAP TO CLOSE ↑'
        : 'TAP TO REVEAL ↗';
    }
  });
});

// Bouquet animation
const bloomButton = document.getElementById('bloomButton');

if (bloomButton) {
  bloomButton.addEventListener('click', () => {
    const stage = document.querySelector('.bouquet-stage');

    if (!stage) return;

    stage.classList.remove('bloom');
    void stage.offsetWidth;
    stage.classList.add('bloom');
  });
}

// Letter overlay
const overlay = document.getElementById('letterOverlay');
const openLetter = document.getElementById('openLetter');
const closeLetterButton = document.getElementById('closeLetter');

if (overlay && openLetter && closeLetterButton) {
  openLetter.addEventListener('click', () => {
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
  });

  function closeLetter() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  closeLetterButton.addEventListener('click', closeLetter);

  overlay.addEventListener('click', event => {
    if (event.target === overlay) closeLetter();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeLetter();
  });
}

// Keyboard chapter navigation
document.addEventListener('keydown', event => {
  if (overlay && overlay.classList.contains('open')) return;

  const index = chapters.indexOf(currentChapter);

  if (event.key === 'ArrowRight' && index < chapters.length - 1) {
    showChapter(chapters[index + 1]);
  }

  if (event.key === 'ArrowLeft' && index > 0) {
    showChapter(chapters[index - 1]);
  }
});

// Music player
const audio = document.getElementById('songAudio');
const playButton = document.getElementById('playButton');
const record = document.querySelector('.record');

function updateMusicUI(playing) {
  // Update Play / Pause button
  if (playButton) {
    playButton.innerHTML = playing
      ? 'Pause our song <span>Ⅱ</span>'
      : 'Play our song <span>▶</span>';
  }

  // Pause and resume vinyl animation without resetting its position
  if (record) {
    if (playing) {
      record.classList.add('playing');
      record.style.animationPlayState = 'running';
    } else if (record.classList.contains('playing')) {
      record.style.animationPlayState = 'paused';
    }
  }

  // Reveal song title and cover after the first play.
  // Keep them visible even when the song is paused.
  const songContent = document.querySelector('.song-content');

  if (songContent && playing) {
    songContent.classList.add('music-playing');
  }
}

if (audio && playButton) {
  playButton.addEventListener('click', async () => {
    try {
      if (audio.paused) {
        await audio.play();
      } else {
        audio.pause();
      }
    } catch (error) {
      alert('Could not play the song. Please check music/our-song.mp3.');
    }
  });

  audio.addEventListener('play', () => updateMusicUI(true));
  audio.addEventListener('pause', () => updateMusicUI(false));
  audio.addEventListener('ended', () => updateMusicUI(false));
}

// INITIALIZE FIRST CHAPTER
showChapter('home');
