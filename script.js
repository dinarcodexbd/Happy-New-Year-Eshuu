/* =================================
   HAPPY NEW YEAR ESHUU
   MAIN JAVASCRIPT
================================= */

document.addEventListener("DOMContentLoaded", () => {

  const video = document.getElementById("fireworksVideo");

  const welcomeText = document.getElementById("welcomeText");

  const introControls = document.getElementById("introControls");

  const startIntro = document.getElementById("startIntro");

  const skipIntro = document.getElementById("skipIntro");

  const replayIntro = document.getElementById("replayIntro");

  const scrollHint = document.getElementById("scrollHint");

  const mySong = document.getElementById("mySong");

  const lyricLines = document.querySelectorAll(".lyric-line");


  /* ===============================
     INTRO TEXT REVEAL
  =============================== */

  let introFinished = false;

  function showWelcomeText() {

    if (introFinished) return;

    introFinished = true;

    welcomeText.classList.add("show");

    introControls.style.display = "none";

    skipIntro.hidden = true;

    replayIntro.hidden = false;

    setTimeout(() => {
      scrollHint.classList.add("show");
    }, 1800);

  }


  /* ===============================
     START INTRO VIDEO
  =============================== */

  function playIntro() {

    welcomeText.classList.remove("show");

    scrollHint.classList.remove("show");

    introFinished = false;

    introControls.style.display = "none";

    replayIntro.hidden = true;

    skipIntro.hidden = false;

    video.currentTime = 0;

video.muted = false;
video.volume = 1;

video.play().then(() => {

    introControls.style.display = "none";

}).catch((error) => {

    console.error("Video playback failed:", error);

    introControls.style.display = "flex";

    startIntro.textContent = "Try Again";

});

  


  /* ===============================
     VIDEO EVENTS
  =============================== */

  video.addEventListener("ended", () => {

    showWelcomeText();

  });


  video.addEventListener("error", () => {

    introControls.style.display = "flex";

    startIntro.textContent = "Video Not Found";

  });


  startIntro.addEventListener("click", () => {

    playIntro();

  });


  skipIntro.addEventListener("click", () => {

    video.pause();

    showWelcomeText();

  });


  replayIntro.addEventListener("click", () => {

    playIntro();

  });



/* ==============================
   INITIAL VIDEO STATE
============================== */

video.pause();

video.muted = false;

video.volume = 1;

introControls.style.display = "flex";

skipIntro.hidden = true;

replayIntro.hidden = true;
  


  /* ===============================
     SYNCHRONIZED LYRICS
  =============================== */

  mySong.addEventListener("timeupdate", () => {

    const currentTime = mySong.currentTime;

    let activeIndex = -1;

    lyricLines.forEach((line, index) => {

      const startTime = Number(line.dataset.time);

      const nextLine = lyricLines[index + 1];

      const nextTime = nextLine
        ? Number(nextLine.dataset.time)
        : Infinity;

      if (currentTime >= startTime && currentTime < nextTime) {

        activeIndex = index;

      }

      line.classList.remove("active");

    });


    if (activeIndex !== -1) {

      lyricLines[activeIndex].classList.add("active");

    }

  });


  /* ===============================
     RESET LYRICS
  =============================== */

  mySong.addEventListener("ended", () => {

    lyricLines.forEach(line => {

      line.classList.remove("active");

    });

  });


  /* ===============================
     AUDIO ERROR HANDLING
  =============================== */

  document.querySelectorAll("audio").forEach(audio => {

    audio.addEventListener("error", () => {

      console.warn("Audio file could not be loaded:", audio.currentSrc);

    });

  });


});  


/* =====================================
   THREE SONG PLAYER
===================================== */

const songItems = document.querySelectorAll(".song-item");
const songPlayer = document.getElementById("mySong");
const currentSongTitle = document.getElementById("currentSongTitle");
const currentSongArtist = document.getElementById("currentSongArtist");
const playerDisc = document.getElementById("playerDisc");

songItems.forEach((item) => {

  item.addEventListener("click", () => {

    const songPath = item.dataset.song;
    const songTitle = item.dataset.title;
    const songArtist = item.dataset.artist;

    // Stop the previous song
    songPlayer.pause();
    songPlayer.currentTime = 0;

    // Update selected card
    songItems.forEach((song) => {
      song.classList.remove("selected");

      const indicator = song.querySelector(".select-indicator");

      if (indicator) {
        indicator.textContent = "SELECT SONG";
      }
    });

    item.classList.add("selected");

    const indicator = item.querySelector(".select-indicator");

    if (indicator) {
      indicator.textContent = "NOW SELECTED";
    }

    // Update player information
    currentSongTitle.textContent = songTitle;
    currentSongArtist.textContent = songArtist;

    // Load selected audio
    songPlayer.src = songPath;
    songPlayer.load();

    playerDisc.classList.remove("playing");

  });

});


// Disc animation while playing

songPlayer.addEventListener("play", () => {
  playerDisc.classList.add("playing");
});

songPlayer.addEventListener("pause", () => {
  playerDisc.classList.remove("playing");
});

songPlayer.addEventListener("ended", () => {
  playerDisc.classList.remove("playing");
});


/* =====================================
   FINAL VOICE MESSAGE PLAYER
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const voiceMessage =
    document.getElementById("voiceMessage");

  const voicePlayButton =
    document.getElementById("voicePlayButton");

  const voicePlayLabel =
    document.getElementById("voicePlayLabel");

  const voiceStatus =
    document.getElementById("voiceStatus");

  if (!voiceMessage || !voicePlayButton || !voicePlayLabel) {
    return;
  }

  function updatePlayingState() {

    voicePlayButton.classList.add("is-playing");

    voicePlayButton.setAttribute(
      "aria-label",
      "Pause voice message"
    );

    voicePlayLabel.textContent = "Pause voice message";

    if (voiceStatus) {
      voiceStatus.textContent =
        "Now playing your voice message.";
    }

  }

  function updatePausedState() {

    voicePlayButton.classList.remove("is-playing");

    voicePlayButton.setAttribute(
      "aria-label",
      "Play voice message"
    );

    voicePlayLabel.textContent = "Play voice message";

    if (voiceStatus) {
      voiceStatus.textContent =
        "Your voice message is ready.";
    }

  }

  voicePlayButton.addEventListener("click", async () => {

    if (voiceMessage.paused) {

      try {

        await voiceMessage.play();

      } catch (error) {

        console.error(
          "Voice playback error:",
          error
        );

        if (voiceStatus) {
          voiceStatus.textContent =
            "Unable to play audio. Please try again.";
        }

      }

    } else {

      voiceMessage.pause();

    }

  });

  voiceMessage.addEventListener(
    "play",
    updatePlayingState
  );

  voiceMessage.addEventListener(
    "pause",
    updatePausedState
  );

  voiceMessage.addEventListener(
    "ended",
    updatePausedState
  );

  voiceMessage.addEventListener("error", () => {

    if (voiceStatus) {
      voiceStatus.textContent =
        "Audio could not be loaded. Please check the audio file.";
    }

    console.error(
      "Audio source error:",
      voiceMessage.currentSrc
    );

  });

});

