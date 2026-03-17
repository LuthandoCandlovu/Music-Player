// ----- Data (replace with your own files) -----
const songs = [
    { title: "Song 1", artist: "Unknown", src: "audio/abangcwele_feat._bukeka_mp3_27231.mp3" },     { title: "Song 2", artist: "Unknown", src: "audio/dj_ace_melodies_of_heartbeat_mp3_48751.mp3" },     { title: "Song 3", artist: "Unknown", src: "audio/Saliwa-ft-Bahubhe-Kuphelile-Ukuzenzela.mp3" }
];

// ----- DOM Elements -----
const audio = new Audio();
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume');
const songNameEl = document.querySelector('.song-name');
const artistNameEl = document.querySelector('.artist-name');
const playlistEl = document.getElementById('playlist-items');

let songIndex = 0;
let isPlaying = false;

// ----- Helper Functions -----
function loadSong(index) {
    const song = songs[index];
    audio.src = song.src;
    songNameEl.textContent = song.title;
    artistNameEl.textContent = song.artist;
    updateActivePlaylist(index);
}

function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.textContent = '?';
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = '?';
}

function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songIndex);
    if (isPlaying) playSong();
    else pauseSong();
}

function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songIndex);
    if (isPlaying) playSong();
    else pauseSong();
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return ${mins}:;
}

function updateProgress() {
    const { currentTime, duration } = audio;
    if (duration) {
        progress.value = (currentTime / duration) * 100;
        currentTimeEl.textContent = formatTime(currentTime);
        durationEl.textContent = formatTime(duration);
    }
}

function setProgress(e) {
    const newTime = (e.target.value / 100) * audio.duration;
    audio.currentTime = newTime;
}

function setVolume() {
    audio.volume = volumeSlider.value;
}

// ----- Playlist UI -----
function renderPlaylist() {
    playlistEl.innerHTML = '';
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.textContent = ${song.title} - ;
        li.dataset.index = index;
        li.addEventListener('click', () => {
            songIndex = index;
            loadSong(songIndex);
            if (isPlaying) playSong();
        });
        playlistEl.appendChild(li);
    });
    updateActivePlaylist(songIndex);
}

function updateActivePlaylist(index) {
    const items = document.querySelectorAll('#playlist-items li');
    items.forEach((item, i) => {
        if (i === index) item.classList.add('active');
        else item.classList.remove('active');
    });
}

// ----- Autoplay (bonus) -----
audio.addEventListener('ended', () => {
    nextSong();
    playSong();
});

// ----- Event Listeners -----
playBtn.addEventListener('click', () => {
    if (isPlaying) pauseSong();
    else playSong();
});

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audio.duration);
});

progress.addEventListener('input', setProgress);

volumeSlider.addEventListener('input', setVolume);
audio.volume = volumeSlider.value;

// Load first song
loadSong(songIndex);
renderPlaylist();

