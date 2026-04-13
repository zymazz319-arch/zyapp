document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('bg-audio');
    const audioBtn = document.getElementById('audio-toggle');
    let isPlaying = false;

    audio.volume = 0.2; 

    audioBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            audioBtn.textContent = 'Enable Audio';
            audioBtn.classList.remove('btn-primary');
            audioBtn.classList.add('btn-outline');
        } else {
            audio.play();
            audioBtn.textContent = 'Disable Audio';
            audioBtn.classList.remove('btn-outline');
            audioBtn.classList.add('btn-primary');
        }
        isPlaying = !isPlaying;
    });
});