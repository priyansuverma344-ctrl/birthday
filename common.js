/* common.js - shared scripts for Kajal surprise pages */

// reusable gallery initializer - defined globally so pages can call it any time
function initGallery(galleryId, nextBtnId, backBtnId) {
    const gallery = document.getElementById(galleryId);
    if (!gallery) return;
    const cards = gallery.querySelectorAll('.memory-card');
    const nextBtn = document.getElementById(nextBtnId);
    const backBtn = document.getElementById(backBtnId);
    cards.forEach((card, index) => { setTimeout(()=>card.classList.add('visible'), index*200); });
    if (nextBtn) nextBtn.addEventListener('click', () => {
        gallery.scrollBy({ left: 320, behavior:'smooth' });
        confetti({ particleCount:50, spread:60, origin:{y:0.6} });
    });
    if (backBtn) backBtn.addEventListener('click', () => {
        gallery.scrollBy({ left: -320, behavior:'smooth' });
    });
    // add click confetti for cards
    cards.forEach(card => {
        card.addEventListener('click', () => {
            confetti({ particleCount:100, spread:80, origin:{y:0.6} });
        });
    });
}
// make sure it's reachable globally
window.initGallery = initGallery;

// everything else waits for DOMContentLoaded
    document.addEventListener('DOMContentLoaded', () => {
        // helper to autoplay audio if available
        const autoPlayAudio = (id, volume=0.5) => {
            const audio = document.getElementById(id);
            if (audio) {
                audio.volume = volume;
                audio.play().catch(e => console.log(e));
            }
        };

        // attempt to play both common audio ids
        autoPlayAudio('bg-music');
        autoPlayAudio('background-music');

        // floating hearts/stars (shared logic)
        const elements = ['❤️','💖','✨','🎈','🌸','⭐','💜','🌟'];
        const createFloating = (container=document.body) => {
            const elem = document.createElement('div');
            elem.classList.add('floating');
            elem.innerText = elements[Math.floor(Math.random()*elements.length)];
            elem.style.left = Math.random()*100+'vw';
            elem.style.top = '100vh';
            elem.style.fontSize = (15+Math.random()*30)+'px';
            container.appendChild(elem);
            const duration = 5 + Math.random()*5;
            elem.animate([
                { transform: 'translateY(0px) rotate(0deg)', opacity:0.8 },
                { transform: `translateY(-${window.innerHeight+50}px) rotate(${Math.random()*360}deg)`, opacity:0 }
            ], { duration:duration*1000, easing:'ease-out', iterations:1 });
            setTimeout(()=>elem.remove(), duration*1000);
        };

        const floatingContainer = document.getElementById('floating-container');
        const target = floatingContainer || document.body;
        setInterval(()=>createFloating(target), 400);

        // music toggle control
        const musicToggle = document.getElementById('music-toggle');
        if (musicToggle) {
            const allAudios = document.querySelectorAll('audio');
            let isPlaying = true;
            const icon = musicToggle.querySelector('i');
            musicToggle.addEventListener('click', () => {
                allAudios.forEach(a => {
                    if (isPlaying) a.pause(); else a.play().catch(e=>console.log(e));
                });
                if (icon) {
                    if (isPlaying) icon.classList.replace('fa-volume-up','fa-volume-mute');
                    else icon.classList.replace('fa-volume-mute','fa-volume-up');
                }
                isPlaying = !isPlaying;
            });
        }
    });