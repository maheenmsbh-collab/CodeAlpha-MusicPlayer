const songs = [
  { 
    title: "Alan Walker - Fade", 
    artist: "Alan Walker", 
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://i.scdn.co/image/ab67616d0000b2731b7c0f77f07f6fb1a25d8f5f"
  },
  { 
    title: "Electronic Vibes", 
    artist: "SoundHelix", 
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://i.scdn.co/image/ab67616d0000b273b52b3d2c8f3d0fcae31d4b23"
  },
  { 
    title: "Calm Piano", 
    artist: "SoundHelix", 
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://i.scdn.co/image/ab67616d0000b27385bb04f97ce2739b6b9d3d05"
  },
  { 
    title: "Soft Guitar", 
    artist: "SoundHelix", 
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    cover: "https://i.scdn.co/image/ab67616d0000b2735fef8a0f9b0674f7e4d2c98c"
  },
  { 
    title: "Chill Beats", 
    artist: "SoundHelix", 
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    cover: "https://i.scdn.co/image/ab67616d0000b273d34bcd2db88f497f2cb2e977"
  }
];

let songIndex = 0;

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");
const cover = document.getElementById("cover");

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
  cover.src = song.cover;
  highlightActiveSong();
}

function playSong() {
  audio.play();
  playBtn.textContent = "⏸️";
  cover.classList.add("playing");
}

function pauseSong() {
  audio.pause();
  playBtn.textContent = "▶️";
  cover.classList.remove("playing");
}

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});

nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
});

prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
});

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});


songs.forEach((song, index) => {
  const li = document.createElement("li");
  li.textContent = `${song.title} - ${song.artist}`;
  li.addEventListener("click", () => {
    songIndex = index;
    loadSong(songs[songIndex]);
    playSong();
  });
  playlistEl.appendChild(li);
});

function highlightActiveSong() {
  const items = playlistEl.querySelectorAll("li");
  items.forEach((item, i) => {
    item.classList.remove("active");
    if (i === songIndex) {
      item.classList.add("active");
    }
  });
}


loadSong(songs[songIndex]);
