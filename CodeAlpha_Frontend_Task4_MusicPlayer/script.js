let songs = [
  { name: "Relaxing Beats", file: "songs/song1.mp3" },
  { name: "Soft Melody", file: "songs/song1.mp3" },
  { name: "LoFi Music", file: "songs/song1.mp3" }
];

let index = 0;
let audio = document.getElementById("audio");
let title = document.getElementById("title");
let progress = document.getElementById("progress");

loadSong(index);

function loadSong(i) {
  title.value = songs[i].name;
  audio.src = songs[i].file;
}

function playPause() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

function nextSong() {
  index++;
  if (index >= songs.length) index = 0;
  loadSong(index);
  audio.play();
}

function prevSong() {
  index--;
  if (index < 0) index = songs.length - 1;
  loadSong(index);
  audio.play();
}

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value * audio.duration) / 100;
});
