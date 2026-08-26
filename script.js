const inputs = document.querySelectorAll('.controls input');

    function handleUpdate() {
      const suffix = this.dataset.sizing || '';
      document.documentElement.style.setProperty(`--${this.name}`, this.value + suffix);
    }

    inputs.forEach(input => input.addEventListener('change', handleUpdate));
    inputs.forEach(input => input.addEventListener('mousemove', handleUpdate));
const video = document.querySelector('.flex');
const playerButton = document.querySelector('.player__button');
const progress = document.querySelector('.progress');
const progressFilled = document.querySelector('.progress__filled');
const volume = document.querySelector('.volume');
const playbackRate = document.querySelector('.playbackRate');
const skipButtons = document.querySelectorAll('.skip');


// Play / Pause
function togglePlay() {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}


// Change button icon
function updateButton() {
    playerButton.textContent = video.paused ? '▶' : '❚❚';
}


// Update progress bar
function updateProgress() {
    const percent = (video.currentTime / video.duration) * 100;
    progressFilled.style.width = `${percent}%`;
}


// Change video volume
function handleVolume() {
    video.volume = this.value;
}


// Change playback speed
function handlePlaybackRate() {
    video.playbackRate = this.value;
}


// Skip forward / backward
function skip() {
    video.currentTime += Number(this.dataset.skip);
}


// Click progress bar to seek
function scrub(event) {
    const scrubTime =
        (event.offsetX / progress.offsetWidth) * video.duration;

    video.currentTime = scrubTime;
}


// Event listeners
playerButton.addEventListener('click', togglePlay);

video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
video.addEventListener('timeupdate', updateProgress);

volume.addEventListener('input', handleVolume);
playbackRate.addEventListener('input', handlePlaybackRate);

skipButtons.forEach(button => {
    button.addEventListener('click', skip);
});

progress.addEventListener('click', scrub);