const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const pauseBtn = document.getElementById('pause');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volume = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');

// Playlist
const songs = [
  {
    title: "Big God",
    artist: "Tim Godfrey X Fearless Community ft. Anderson",
    src: "songs/Big God - Tim Godfrey X Fearless Community ft. Anderson(M4A_128K).m4a"
  },
  {
    title: "I'll Be There",
    artist: "Gabriela Bee",
    src: "songs/Gabriela Bee - I’ll Be There (Lyrics) _ Highs and lows(M4A_128K).m4a"
  },
  {
    title: "Ruzhowa",
    artist: "Jah Prayzah",
    src: "songs/Jah Prayzah - Ruzhowa(M4A_128K).m4a"
  }
];


let currentIndex = 0;

// Load song
function loadSong(index) {
  const song = songs[index];
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
}

// Play/Pause
playBtn.addEventListener('click', () => audio.play());
pauseBtn.addEventListener('click', () => audio.pause());

// Next/Prev
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  audio.play();
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  audio.play();
});

// Progress bar update
audio.addEventListener('timeupdate', () => {
  progress.max = audio.duration;
  progress.value = audio.currentTime;

  let currentMinutes = Math.floor(audio.currentTime / 60);
  let currentSeconds = Math.floor(audio.currentTime % 60);
  currentTimeEl.textContent = `${currentMinutes}:${currentSeconds < 10 ? '0' : ''}${currentSeconds}`;

  let durationMinutes = Math.floor(audio.duration / 60);
  let durationSeconds = Math.floor(audio.duration % 60);
  durationEl.textContent = `${durationMinutes}:${durationSeconds < 10 ? '0' : ''}${durationSeconds}`;
});

// Seek
progress.addEventListener('input', () => {
  audio.currentTime = progress.value;
});

// Volume control
volume.addEventListener('input', () => {
  audio.volume = volume.value;
});

// Playlist UI
songs.forEach((song, index) => {
  const li = document.createElement('li');
  li.textContent = `${song.title} - ${song.artist}`;
  li.addEventListener('click', () => {
    currentIndex = index;
    loadSong(currentIndex);
    audio.play();
  });
  playlistEl.appendChild(li);
});

// Autoplay next song
audio.addEventListener('ended', () => {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  audio.play();
});

// Initialize
loadSong(currentIndex);
