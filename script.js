/**
 * FOR MAYA - FULLSCREEN ROMANTIC SCRAPBOOK & MUSIC EXPERIENCE
 * Features:
 * - 3D Foldable Envelope with Ruby Wax Seal
 * - Opening envelope automatically shows Page 1: Love Letter first
 * - Page 2 combines Scrapbook Memories & Photo Gallery
 * - Floating side navigation arrows & buttons to flip between Page 1 and Page 2
 * - Automatic music playback upon opening: "Từ ngày em đến" (Da LAB)
 * - Queue list: "in love" (Vũ.) & "và thế giới đã mất đi một người cô đơn" (Marzuz ft. Gill)
 * - Collapsible Right-Side Music Player Drawer (slide in/out with arrow button)
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // PLAYLIST DATA
  // ==========================================================================
  const playlist = [
    {
      title: "Từ ngày em đến",
      artist: "Da LAB",
      file: "assets/tu-ngay-em-den.mp3",
      cover: "assets/maya-portrait.jpg"
    },
    {
      title: "in love",
      artist: "Vũ.",
      file: "assets/in-love.mp3",
      cover: "assets/bouquet.jpg"
    },
    {
      title: "và thế giới đã mất đi một người cô đơn",
      artist: "Marzuz ft. Gill",
      file: "assets/the-gioi-da-mat-di-mot-nguoi-co-don.mp3",
      cover: "assets/facetime-1.jpg"
    },
    {
      title: "Để dành cho em",
      artist: "Hoàng Dũng",
      file: "assets/de-danh-cho-em.mp3",
      cover: "assets/facetime-2.jpg"
    }
  ];

  let currentTrackIndex = 0;
  let isPlaying = false;
  let isMuted = false;
  let currentPage = 1; // 1 = Love Letter, 2 = Combined Memories & Gallery

  // ==========================================================================
  // DOM REFERENCES
  // ==========================================================================
  const audio = document.getElementById('bg-audio');

  // Screens & Navigation
  const envelopeScreen = document.getElementById('envelope-screen');
  const insideScreen = document.getElementById('inside-screen');
  const fullscreenHeader = document.getElementById('fullscreen-header');
  const envelopeInteractive = document.getElementById('envelope-interactive');
  const waxSeal = document.getElementById('wax-seal');
  const openEnvelopeBtn = document.getElementById('open-envelope-btn');
  const refoldEnvelopeBtn = document.getElementById('refold-envelope-btn');

  // Pages & Header Tabs
  const pageLetter = document.getElementById('page-letter');
  const pageMemories = document.getElementById('page-memories');
  const pillPage1 = document.getElementById('pill-page-1');
  const pillPage2 = document.getElementById('pill-page-2');
  const btnGoToMemories = document.getElementById('btn-go-to-memories');
  const btnBackToLetter = document.getElementById('btn-back-to-letter');

  // Header Mute Button
  const quickMuteBtn = document.getElementById('quick-mute-btn');
  const headerSoundOn = document.getElementById('header-sound-on');
  const headerSoundOff = document.getElementById('header-sound-off');
  const soundLabel = document.getElementById('sound-label');

  // Collapsible Sidebar Music Player
  const sidebarMusicPlayer = document.getElementById('sidebar-music-player');
  const sidebarMusicToggle = document.getElementById('sidebar-music-toggle');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const playerCoverImg = document.getElementById('player-album-cover');
  const songTitleEl = document.getElementById('player-song-title');
  const songArtistEl = document.getElementById('player-song-artist');
  const progressContainer = document.getElementById('player-progress-container');
  const progressFill = document.getElementById('player-progress-fill');
  const progressThumb = document.getElementById('player-progress-thumb');
  const timeCurrentEl = document.getElementById('time-current');
  const timeRemainingEl = document.getElementById('time-remaining');
  const playPauseBtn = document.getElementById('ctrl-play-pause-btn');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  const prevBtn = document.getElementById('ctrl-prev-btn');
  const nextBtn = document.getElementById('ctrl-next-btn');
  const volumeSlider = document.getElementById('volume-slider');
  const queueListContainer = document.getElementById('sidebar-queue-list');
  const queueCountPill = document.getElementById('queue-count-pill');

  // Interactive Hearts & Postcards
  const sendLoveHeartBtn = document.getElementById('send-love-heart-btn');
  const postcardInteractive = document.getElementById('postcard-interactive');
  const particleContainer = document.getElementById('particle-container');


  // ==========================================================================
  // PAGE MANAGEMENT (Page 1 = Bức Thư, Page 2 = Kỷ Niệm & Kho Ảnh)
  // ==========================================================================

  function goToPage(pageNum) {
    currentPage = pageNum;

    if (pageNum === 1) {
      // Show Page 1: Love Letter
      pageLetter.classList.add('active-page');
      pageMemories.classList.remove('active-page');

      pillPage1.classList.add('active');
      pillPage2.classList.remove('active');
    } else {
      // Show Page 2: Combined Memories & Gallery
      pageLetter.classList.remove('active-page');
      pageMemories.classList.add('active-page');

      pillPage1.classList.remove('active');
      pillPage2.classList.add('active');
    }

    // Scroll smoothly to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Header Pill Listeners
  pillPage1.addEventListener('click', () => goToPage(1));
  pillPage2.addEventListener('click', () => goToPage(2));

  // On-Page Button Listeners
  if (btnGoToMemories) {
    btnGoToMemories.addEventListener('click', () => goToPage(2));
  }
  if (btnBackToLetter) {
    btnBackToLetter.addEventListener('click', () => goToPage(1));
  }

  // Keyboard Navigation: Left/Right Arrow Keys
  document.addEventListener('keydown', (e) => {
    if (!insideScreen.classList.contains('active-screen')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      goToPage(2);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      goToPage(1);
    }
  });


  // ==========================================================================
  // WEB AUDIO API SPARKLE SOUND (Magical Opening)
  // ==========================================================================
  function playSparkleSound() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51];
      freqs.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.08);

        gain.gain.setValueAtTime(0, ctx.currentTime + index * 0.08);
        gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + index * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.08 + 0.45);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + index * 0.08);
        osc.stop(ctx.currentTime + index * 0.08 + 0.5);
      });
    } catch (e) {
      // AudioContext not permitted or supported
    }
  }


  // ==========================================================================
  // AUDIO ENGINE & QUEUE LIST
  // ==========================================================================

  function loadTrack(index) {
    if (index < 0) index = playlist.length - 1;
    if (index >= playlist.length) index = 0;
    currentTrackIndex = index;

    const track = playlist[currentTrackIndex];
    audio.src = track.file;
    audio.load();

    // Update Player UI
    songTitleEl.textContent = track.title;
    songArtistEl.textContent = track.artist;
    playerCoverImg.src = track.cover;
    progressFill.style.width = '0%';
    progressThumb.style.left = '0%';
    timeCurrentEl.textContent = '0:00';
    timeRemainingEl.textContent = '--:--';

    renderQueueList();
  }

  function playTrack(index) {
    if (index !== undefined && index !== currentTrackIndex) {
      loadTrack(index);
    }
    
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        isPlaying = true;
        updatePlayPauseUI(true);
      }).catch(err => {
        console.warn('Audio play restricted by browser policy:', err);
        isPlaying = false;
        updatePlayPauseUI(false);
      });
    }
  }

  function pauseTrack() {
    audio.pause();
    isPlaying = false;
    updatePlayPauseUI(false);
  }

  function togglePlayPause() {
    if (isPlaying) {
      pauseTrack();
    } else {
      if (!audio.src || audio.src === '') {
        loadTrack(currentTrackIndex);
      }
      playTrack();
    }
  }

  function playNextTrack() {
    const nextIndex = (currentTrackIndex + 1) % playlist.length;
    playTrack(nextIndex);
  }

  function playPrevTrack() {
    const prevIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    playTrack(prevIndex);
  }

  function updatePlayPauseUI(playing) {
    if (playing) {
      iconPlay.style.display = 'none';
      iconPause.style.display = 'block';
      sidebarMusicPlayer.classList.add('playing');
      soundLabel.textContent = 'Tắt nhạc';
      headerSoundOn.style.display = 'block';
      headerSoundOff.style.display = 'none';
    } else {
      iconPlay.style.display = 'block';
      iconPause.style.display = 'none';
      sidebarMusicPlayer.classList.remove('playing');
      soundLabel.textContent = 'Bật nhạc';
    }
  }

  function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  // Audio Events
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    const current = audio.currentTime;
    const duration = audio.duration;
    const pct = (current / duration) * 100;
    
    progressFill.style.width = `${pct}%`;
    progressThumb.style.left = `${pct}%`;

    timeCurrentEl.textContent = formatTime(current);
    const remaining = duration - current;
    timeRemainingEl.textContent = `-${formatTime(remaining)}`;
  });

  audio.addEventListener('ended', () => {
    // Automatically advance to the next song in the queue
    playNextTrack();
  });

  audio.addEventListener('loadedmetadata', () => {
    timeRemainingEl.textContent = `-${formatTime(audio.duration)}`;
  });

  // Seeking on Scrubber
  function seekAudio(e) {
    const rect = progressContainer.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const pct = Math.max(0, Math.min(1, clickX / width));
    
    if (audio.duration) {
      audio.currentTime = pct * audio.duration;
      progressFill.style.width = `${pct * 100}%`;
      progressThumb.style.left = `${pct * 100}%`;
    }
  }

  progressContainer.addEventListener('click', seekAudio);

  // Buttons
  playPauseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePlayPause();
  });

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    playNextTrack();
  });

  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    playPrevTrack();
  });

  // Volume Slider
  if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
      audio.volume = parseFloat(e.target.value);
    });
  }

  // Header Quick Mute Toggle
  quickMuteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    audio.muted = isMuted;
    if (isMuted) {
      headerSoundOn.style.display = 'none';
      headerSoundOff.style.display = 'block';
      soundLabel.textContent = 'Bật tiếng';
    } else {
      headerSoundOn.style.display = 'block';
      headerSoundOff.style.display = 'none';
      soundLabel.textContent = isPlaying ? 'Tắt nhạc' : 'Bật nhạc';
    }
  });


  // ==========================================================================
  // QUEUE LIST RENDERING
  // ==========================================================================
  function renderQueueList() {
    queueCountPill.textContent = `${playlist.length} bài`;
    queueListContainer.innerHTML = '';

    playlist.forEach((track, idx) => {
      const isCurrent = (idx === currentTrackIndex);
      const row = document.createElement('div');
      row.className = `queue-row ${isCurrent ? 'active-track' : ''}`;
      
      row.innerHTML = `
        <img src="${track.cover}" alt="${track.title}" class="queue-thumb">
        <div class="queue-text-wrap">
          <p class="queue-track-name">${track.title}</p>
          <p class="queue-track-artist">${track.artist}</p>
        </div>
        <span class="queue-track-tag">${isCurrent ? 'Đang phát ♫' : `#${idx + 1}`}</span>
      `;

      row.addEventListener('click', () => {
        playTrack(idx);
      });

      queueListContainer.appendChild(row);
    });
  }


  // ==========================================================================
  // COLLAPSIBLE RIGHT-SIDE MUSIC PLAYER
  // ==========================================================================
  function toggleSidebarPlayer() {
    sidebarMusicPlayer.classList.toggle('collapsed');
  }

  function openSidebarPlayer() {
    sidebarMusicPlayer.classList.remove('collapsed');
  }

  function closeSidebarPlayer() {
    sidebarMusicPlayer.classList.add('collapsed');
  }

  sidebarMusicToggle.addEventListener('click', toggleSidebarPlayer);
  drawerCloseBtn.addEventListener('click', closeSidebarPlayer);


  // ==========================================================================
  // ENVELOPE OPENING ANIMATION & TRANSITION
  // ==========================================================================
  let isEnvelopeOpened = false;

  function openEnvelope() {
    if (isEnvelopeOpened) return;
    isEnvelopeOpened = true;

    // 1. Play magical chime
    playSparkleSound();

    // 2. Animate 3D envelope opening
    envelopeInteractive.classList.add('envelope-open');

    // 3. Heart particle explosion from wax seal
    const rect = waxSeal.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 28);

    // 4. Automatically start playing Track 0 ("Từ ngày em đến")
    loadTrack(0);
    playTrack(0);

    // 5. Transition to Fullscreen Inside Screen & Land on Page 1 (Love Letter)
    setTimeout(() => {
      envelopeScreen.classList.remove('active-screen');
      insideScreen.classList.add('active-screen');
      fullscreenHeader.style.display = 'flex';

      // Always show Page 1 (The Letter) first!
      goToPage(1);

      // Briefly open music player for 3 seconds then tuck away to right
      openSidebarPlayer();
      setTimeout(() => {
        closeSidebarPlayer();
      }, 3500);
    }, 850);
  }

  function closeEnvelope() {
    isEnvelopeOpened = false;
    envelopeInteractive.classList.remove('envelope-open');

    insideScreen.classList.remove('active-screen');
    fullscreenHeader.style.display = 'none';

    envelopeScreen.classList.add('active-screen');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  envelopeInteractive.addEventListener('click', openEnvelope);
  openEnvelopeBtn.addEventListener('click', openEnvelope);
  waxSeal.addEventListener('click', (e) => {
    e.stopPropagation();
    openEnvelope();
  });

  refoldEnvelopeBtn.addEventListener('click', closeEnvelope);


  // ==========================================================================
  // INTERACTIVE HEART SENDER & TOAST
  // ==========================================================================
  const sweetMessages = [
    "Yêu em bé Quỳnh Anh nhất trên đời! 💕",
    "Từ ngày em đến, mọi khoảnh khắc đều ngọt ngào hơn ✨",
    "Nụ cười của Quỳnh Anh là điều tuyệt vời nhất trần đời ❤️",
    "Mãi mãi hạnh phúc bên nhau Quỳnh Anh ơi! 🥰",
    "Everything about you is perfect to me 🌸",
    "Gửi Quỳnh Anh ngàn cái ôm ấm áp và nụ hôn ngọt ngào! 🥰"
  ];

  let messageIdx = 0;

  if (sendLoveHeartBtn) {
    sendLoveHeartBtn.addEventListener('click', (e) => {
      const rect = sendLoveHeartBtn.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);

      const msg = sweetMessages[messageIdx % sweetMessages.length];
      messageIdx++;
      showToast(msg);
    });
  }

  if (postcardInteractive) {
    postcardInteractive.addEventListener('click', (e) => {
      const rect = postcardInteractive.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 14);
      showToast("Gửi Quỳnh Anh: Chúc em bé luôn rạng rỡ và ngập tràn hạnh phúc! 💌");
    });
  }

  // Interactive Click on Cluster Photo Cards (4-box layout) & Extra Memories
  const clusterCards = document.querySelectorAll('.cluster-card, .extra-polaroid-card');
  clusterCards.forEach(card => {
    card.addEventListener('click', (e) => {
      const rect = card.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
      const title = card.getAttribute('title') || 'Kỷ niệm ngọt ngào';
      showToast(`Khoảnh khắc tuyệt vời: ${title} ❤️`);
    });
  });

  function showToast(text) {
    const existing = document.querySelector('.sweet-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'sweet-toast';
    toast.textContent = text;
    toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: rgba(255, 77, 109, 0.96);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 30px;
      font-size: 14px;
      font-weight: 700;
      box-shadow: 0 8px 25px rgba(255, 77, 109, 0.35);
      z-index: 2000;
      opacity: 0;
      transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      pointer-events: none;
      white-space: nowrap;
    `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(10px)';
      setTimeout(() => toast.remove(), 350);
    }, 2500);
  }


  // ==========================================================================
  // PARTICLES: CONTINUOUS FALLING PETALS & CLICK BURSTS
  // ==========================================================================
  const heartIcons = ['💖', '💕', '💗', '🌸', '✨', '❤️'];

  function createAmbientPetal() {
    if (!particleContainer) return;

    const petal = document.createElement('div');
    petal.className = 'floating-petal';
    
    const isEmoji = Math.random() > 0.4;
    if (isEmoji) {
      petal.textContent = heartIcons[Math.floor(Math.random() * heartIcons.length)];
      petal.style.fontSize = `${Math.floor(Math.random() * 12) + 12}px`;
    } else {
      petal.style.width = `${Math.floor(Math.random() * 10) + 8}px`;
      petal.style.height = `${Math.floor(Math.random() * 14) + 10}px`;
      petal.style.backgroundColor = 'rgba(255, 182, 193, 0.75)';
      petal.style.borderRadius = '50% 0 50% 50%';
    }

    const startX = Math.random() * window.innerWidth;
    const duration = Math.random() * 5 + 6;

    petal.style.left = `${startX}px`;
    petal.style.top = `-20px`;
    petal.style.animation = `fallDrift ${duration}s linear infinite`;

    particleContainer.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, duration * 1000);
  }

  setInterval(createAmbientPetal, 1400);
  for (let i = 0; i < 8; i++) {
    setTimeout(createAmbientPetal, i * 350);
  }

  function spawnBurst(x, y, count = 14) {
    for (let i = 0; i < count; i++) {
      const heart = document.createElement('div');
      heart.className = 'click-burst-heart';
      heart.textContent = heartIcons[Math.floor(Math.random() * heartIcons.length)];

      const angle = (i / count) * 2 * Math.PI + (Math.random() * 0.4 - 0.2);
      const distance = Math.random() * 80 + 40;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;
      const rot = (Math.random() * 60 - 30) + 'deg';

      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;
      heart.style.setProperty('--dx', `${dx}px`);
      heart.style.setProperty('--dy', `${dy}px`);
      heart.style.setProperty('--rot', rot);
      heart.style.fontSize = `${Math.floor(Math.random() * 10) + 18}px`;

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 1050);
    }
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('button') || e.target.closest('.queue-row') || e.target.closest('#wax-seal')) {
      return;
    }
    spawnBurst(e.clientX, e.clientY, 5);
  });

  // Preload track 0
  loadTrack(0);

});
