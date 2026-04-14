const audio = document.getElementById("audio");
const PLAY_ICON = "►";
const PAUSE_ICON = "❚❚";
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
audio.addEventListener("play", () => {
  document.getElementById("playBtn").textContent = PAUSE_ICON;
});

audio.addEventListener("pause", () => {
  document.getElementById("playBtn").textContent = PLAY_ICON;
});
const songs=[
  {
    title: "One Less",
    file: "One Less.mp3",
    cover: "cover1.jpg"
  },
  {
    title: "Baby Came Home 2",
    file: "Baby Came Home 2.mp3",
    cover: "cover2.jpg"
  },
  { title: "Desire",
    file:  "Cole & Sophie - Desire.mp3",
    cover: "cover3.jpg"
  },
  {
   title: "Maldito Duende",
   file: "Maldito Duende.mp3",
   cover: "cover4.jpg"
  },
];
let currentIndex = 0;
let currentSong = 0;
let isShuffle = false;
const shuffleBtn = document.getElementById("shuffleBtn");
const progressBar = document.getElementById("progressBar");

audio.addEventListener("timeupdate", () => {
    let progress = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progress;
});

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
      let current = formatTime(audio.currentTime);
      let total = formatTime(audio.duration);

      document.getElementById("timeDisplay").textContent = `${current} / ${total}`;
  }
});
progressBar.addEventListener("input", () => {
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});
if (audio.duration) {
  let progress = (audio.currentTime / audio.duration) * 100;
  progressBar.value = progress;
}
audio.addEventListener("ended", nextSong);


function playMusic() {
    audio.play().catch(error => {
      console.log("Error:", error);
  });

  updateSongTitle();
}

function togglePlay() {
  if (!audio.src) {
      loadSong();
  }

  if (audio.paused) {
      audio.play();
  } else {
      audio.pause();
  }
}

function nextSong() {

  if (isShuffle) {
    let randomIndex;

    do {
      randomIndex = Math.floor(Math.random() * songs.length);
    } while (randomIndex === currentSong);

    currentSong = randomIndex;

  } else {
    currentSong++;

    if (currentSong >= songs.length) {
      currentSong = 0;
    }
  }

  audio.src = songs[currentSong].file;
  updateSongInfo();

  audio.play().catch(error => {
    console.log("No se pudo reproducir automáticamente:", error);
  });

  renderPlaylist();
}

function previousSong(){
  currentSong--;

  if (currentSong< 0) {
    currentSong =songs.length - 1;

    audio.src= songs[currentSong];
    updateSongInfo();

    audio.play().catch(error => {
      console.log("Error:", error);
    });
  }
  renderPlaylist();
}

function loadSong() {
  audio.src = songs[currentSong].file;
  updateSongInfo();
}

function formatTime(seconds) {
  let mins = Math.floor(seconds / 60);
  let secs = Math.floor(seconds % 60);

  if (secs < 10) secs = "0" + secs;

  return mins + ":" + secs;
}

function updateSongInfo() {
  document.getElementById("songTitle").textContent = songs[currentSong].title;
  document.getElementById("cover").src = songs[currentSong].cover;
}

function renderPlaylist() {
  const list = document.getElementById("playlist");
  list.innerHTML = "";

  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = song.title;

    if (index === currentSong) {
      li.style.background = "rgba(255,255,255,0.15)";
      li.style.borderRadius = "8px";
  }

    li.addEventListener("click", () => {
        currentSong = index;
        loadSong();
        audio.play();
    });

    list.appendChild(li);
});
}

renderPlaylist();

shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  console.log(isShuffle);

  shuffleBtn.classList.toggle("active", isShuffle);
});



