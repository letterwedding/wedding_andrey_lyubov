var mustrack = 'assets/audio/wedding-song.mp3';
var mus = false;
var playing = false;
var audioPlayPromise = null;
var invitationAudio = null;
var soundToggle = null;

function syncSoundToggle() {
    if (!soundToggle || !invitationAudio) return;
    playing = !invitationAudio.paused && !invitationAudio.ended;
    soundToggle.classList.toggle('active', playing);
    soundToggle.setAttribute('aria-pressed', String(playing));
    soundToggle.setAttribute('aria-label', playing ? 'Выключить музыку' : 'Включить музыку');
}
function removeFirstInteractionListeners() {
    document.removeEventListener('click', firstMusicInteraction, true);
    document.removeEventListener('keydown', firstMusicInteraction, true);
}
function playAudio() {
    if (!invitationAudio) return Promise.resolve(false);
    if (audioPlayPromise) return audioPlayPromise;
    // Start inside the first user gesture, including on phones.
    audioPlayPromise = Promise.resolve(invitationAudio.play()).then(function () {
        mus = true;
        removeFirstInteractionListeners();
        syncSoundToggle();
        return true;
    }).catch(function () {
        syncSoundToggle();
        return false;
    }).finally(function () { audioPlayPromise = null; });
    return audioPlayPromise;
}
function startAudio() { return playAudio(); }
function firstMusicInteraction(event) {
    if (event.target.closest && event.target.closest('.sm-sound_toggle')) return;
    if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
    playAudio();
}
function initializeInvitationAudio() {
    invitationAudio = document.getElementById('audio');
    soundToggle = document.querySelector('.sm-sound_toggle');
    if (!invitationAudio) return;
    invitationAudio.preload = 'auto';
    invitationAudio.addEventListener('playing', syncSoundToggle);
    invitationAudio.addEventListener('pause', syncSoundToggle);
    invitationAudio.addEventListener('ended', syncSoundToggle);
    document.addEventListener('click', firstMusicInteraction, true);
    document.addEventListener('keydown', firstMusicInteraction, true);
    if (!soundToggle) return;
    soundToggle.setAttribute('role', 'button');
    soundToggle.setAttribute('tabindex', '0');
    soundToggle.addEventListener('click', function () {
        if (!invitationAudio.paused) invitationAudio.pause();
        else playAudio();
    });
    soundToggle.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            soundToggle.click();
        }
    });
    syncSoundToggle();
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeInvitationAudio, {once: true});
} else {
    initializeInvitationAudio();
}
