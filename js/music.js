/**
 * DateVerse Sound Architecture & Background Symphony Hub
 * Standardizes programmatic playback across individual application views.
 */

window.addEventListener('DOMContentLoaded', () => {
    const bgAudioNode = document.getElementById('bg-romantic-music');
    const toggleMusicBtn = document.getElementById('music-toggle');
    const volumeControlInput = document.getElementById('volume-slider');

    // Retrieve historical mute settings parameters
    let isMutedState = localStorage.getItem('dateverse-music-muted') === 'true';
    let globalVolumeSetting = parseFloat(localStorage.getItem('dateverse-music-volume') || '0.5');

    if (bgAudioNode) {
        bgAudioNode.volume = globalVolumeSetting;
        
        // Sync control indicators if nodes exist inside the active view DOM context
        if (volumeControlInput) volumeControlInput.value = globalVolumeSetting;
        if (isMutedState) {
            toggleMusicBtn?.classList.add('muted');
        }

        // Establish auto-ignition triggers upon core UX engagement
        const igniteSymphony = () => {
            if (!isMutedState) {
                bgAudioNode.play().catch(err => console.log("Awaiting configuration action engagement interaction trigger..."));
            }
            removeIgniteListeners();
        };

        const interactionEventsList = ['click', 'touchstart', 'keydown', 'mousemove'];
        interactionEventsList.forEach(evt => document.addEventListener(evt, igniteSymphony));

        function removeIgniteListeners() {
            interactionEventsList.forEach(evt => document.removeEventListener(evt, igniteSymphony));
        }
    }

    // Interactive element event listeners
    if (toggleMusicBtn && bgAudioNode) {
        toggleMusicBtn.addEventListener('click', () => {
            if (bgAudioNode.paused && isMutedState) {
                isMutedState = false;
                toggleMusicBtn.classList.remove('muted');
                bgAudioNode.play();
            } else {
                isMutedState = !isMutedState;
                if (isMutedState) {
                    bgAudioNode.pause();
                    toggleMusicBtn.classList.add('muted');
                } else {
                    bgAudioNode.play();
                    toggleMusicBtn.classList.remove('muted');
                }
            }
            localStorage.setItem('dateverse-music-muted', isMutedState);
        });
    }

    if (volumeControlInput && bgAudioNode) {
        volumeControlInput.addEventListener('input', (e) => {
            const currentVal = parseFloat(e.target.value);
            bgAudioNode.volume = currentVal;
            localStorage.setItem('dateverse-music-volume', currentVal);
        });
    }
});

// Helper utilities to play sound effects securely across execution layers
function playSoundEffect(elementId) {
    const soundNode = document.getElementById(elementId);
    if (soundNode) {
        soundNode.currentTime = 0;
        soundNode.play().catch(err => console.warn(`Sound asset context execution deferred: ${elementId}`));
    }
}