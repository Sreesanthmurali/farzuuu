// ===== Farzu Birthday — Premium Interactive Script =====
document.addEventListener('DOMContentLoaded', () => {
    initAutoPlayMusic();
    initFlowerConfetti();
    initScrollReveal();
    initGallery();
    initGiftBox();
    initCakeCutting();
    initBouquetReveal();
});

// ===== AUTO-PLAY MUSIC =====
function initAutoPlayMusic() {
    const audio = document.getElementById('bgMusic');
    let started = false;

    function tryPlay() {
        if (started) return;
        audio.play().then(() => { started = true; }).catch(() => {});
    }

    // Try immediately on load
    tryPlay();

    // Fallback: play on first user gesture
    const gestures = ['click', 'touchstart', 'scroll', 'keydown'];
    function onGesture() {
        tryPlay();
        if (started) gestures.forEach(g => document.removeEventListener(g, onGesture));
    }
    gestures.forEach(g => document.addEventListener(g, onGesture, { passive: true }));
}

// ===== FLOWER IMAGE CONFETTI =====
const FLOWER_IMGS = [
    'bouquet_assets/flowers/rose.png',
    'bouquet_assets/flowers/tulip.png',
    'bouquet_assets/flowers/daisy.png',
    'bouquet_assets/flowers/sunflower.png',
    'bouquet_assets/flowers/peony.png',
    'bouquet_assets/flowers/orchid.png',
    'bouquet_assets/flowers/dahlia.png',
    'bouquet_assets/flowers/lily.png',
    'bouquet_assets/flowers/carnation.png',
    'bouquet_assets/flowers/ranunculus.png',
    'bouquet_assets/flowers/zinnia.png',
    'bouquet_assets/flowers/anemone.png'
];

function initFlowerConfetti() {
    const container = document.getElementById('confetti');
    for (let i = 0; i < 12; i++) setTimeout(() => spawnPetal(container), i * 200);
    setInterval(() => { if (Math.random() > 0.4) spawnPetal(container); }, 1200);
}

function spawnPetal(container) {
    const el = document.createElement('img');
    el.className = 'petal';
    el.src = FLOWER_IMGS[Math.floor(Math.random() * FLOWER_IMGS.length)];
    const x = Math.random() * window.innerWidth;
    const dur = 5 + Math.random() * 5;
    const size = 20 + Math.random() * 25;
    el.style.left = x + 'px';
    el.style.top = '-50px';
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.style.animationDuration = dur + 's';
    el.style.opacity = String(0.5 + Math.random() * 0.5);
    container.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000);
}

function burstPetals(count) {
    const container = document.getElementById('confetti');
    for (let i = 0; i < count; i++) setTimeout(() => spawnPetal(container), i * 50);
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
    const sections = document.querySelectorAll('.section');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    sections.forEach(s => obs.observe(s));
    setTimeout(() => document.getElementById('hero').classList.add('visible'), 300);
}

// ===== GALLERY =====
function initGallery() {
    const grid = document.getElementById('galleryGrid');
    const photos = [
        'Snapchat-1367089437.jpg',
        'Snapchat-1749355093.jpg',
        'IMG20230310093242_01.jpg',
        'Snapchat-382635299.jpg',
        'Snapchat-438993843.jpg',
        'Snapchat-664272295.jpg',
        'Snapchat-765513650.jpg',
        'Snapchat-870627113.jpg',
        'Snapchat-746900945.jpg',
        'Snapchat-464639881 (1).jpg',
        'Snapchat-50875713.jpg',
        'Snapchat-365943801.jpg',
        'Snapchat-2011075299.jpg',
        'IMG-20220519-WA0075.jpg',
        'Screenshot 2026-04-29 212426.png',
        'Screenshot 2026-04-29 212438.png',
        'Screenshot 2026-04-29 213009.png',
        'Screenshot 2026-04-29 213042.png'
    ];
    photos.forEach((src, i) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'Memory ' + (i + 1);
        img.loading = 'lazy';
        item.appendChild(img);
        item.addEventListener('click', () => openLightbox(src));
        grid.appendChild(item);
    });
}

// ===== LIGHTBOX =====
function openLightbox(src) {
    document.getElementById('lightboxImg').src = src;
    document.getElementById('lightbox').classList.add('show');
    document.body.style.overflow = 'hidden';
}
window.closeLightbox = function(e) {
    if (e) e.stopPropagation();
    document.getElementById('lightbox').classList.remove('show');
    document.body.style.overflow = '';
};

// ===== GIFT BOX =====
function initGiftBox() {
    const box = document.getElementById('giftBox');
    box.addEventListener('click', () => {
        if (box.classList.contains('opened')) return;
        box.classList.add('opened');
        burstPetals(25);
    });
}

// ===== CAKE CUTTING =====
function initCakeCutting() {
    const wrap = document.getElementById('cakeWrapper');
    const knife = document.getElementById('knifeCursor');
    const inst = document.getElementById('cakeInstruction');
    const celeb = document.getElementById('cakeCelebration');
    const slice = document.getElementById('cakeSlice');
    let cutting = false, hasCut = false, startY = null, clicks = 0;

    new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting && !hasCut) setTimeout(() => wrap.classList.add('cutting'), 1200); });
    }, { threshold: 0.3 }).observe(document.getElementById('cake'));

    const pos = e => e.touches && e.touches[0] ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : { x: e.clientX, y: e.clientY };
    wrap.addEventListener('mousedown', start); wrap.addEventListener('mousemove', move);
    wrap.addEventListener('mouseup', end); wrap.addEventListener('mouseleave', end);
    wrap.addEventListener('touchstart', start, { passive: true });
    wrap.addEventListener('touchmove', move, { passive: true });
    wrap.addEventListener('touchend', end);

    function start(e) {
        if (hasCut) return;
        cutting = true; startY = pos(e).y;
        clicks++; if (clicks >= 2) cut();
        setTimeout(() => clicks = 0, 800);
    }
    function move(e) {
        if (hasCut) return;
        const p = pos(e), r = wrap.getBoundingClientRect();
        knife.style.left = (p.x - r.left - 15) + 'px';
        knife.style.top = (p.y - r.top - 15) + 'px';
        if (cutting && p.y - startY > 40) cut();
    }
    function end() { cutting = false; startY = null; }
    function cut() {
        if (hasCut) return; hasCut = true; cutting = false;
        wrap.classList.add('cut');
        document.querySelectorAll('.flame').forEach((f, i) => {
            setTimeout(() => { f.style.opacity = '0'; f.style.transform = 'translateX(-50%) scale(0)'; }, i * 100);
        });
        setTimeout(() => slice.classList.add('separated'), 400);
        setTimeout(() => { inst.classList.add('hidden'); celeb.classList.add('show'); burstPetals(50); }, 800);
        setTimeout(() => wrap.classList.remove('cutting'), 1000);
    }
}

// ===== PRE-MADE BOUQUET REVEAL =====
function initBouquetReveal() {
    // Each friend's pre-made bouquet config
    const FRIENDS = {
        sreesanth: {
            name: 'Sreesanth',
            note: 'Happy Birthday Farzu! You\'re the most amazing person and the best friend anyone could ask for. Keep being you!',
            flowers: ['rose', 'sunflower', 'peony', 'tulip', 'lily', 'dahlia', 'orchid', 'rose']
        },
        adwaith: {
            name: 'Adwaith',
            note: 'Happiest birthday to the coolest future doctor! Your kindness is unmatched. Wishing you everything beautiful.',
            flowers: ['carnation', 'ranunculus', 'daisy', 'zinnia', 'anemone', 'tulip', 'lily']
        },
        sherin: {
            name: 'Sherin',
            note: 'Happy Birthday dear Farzu! You light up every room you walk into. Love you so much, bestie!',
            flowers: ['peony', 'rose', 'orchid', 'dahlia', 'sunflower', 'ranunculus', 'carnation', 'daisy', 'tulip']
        }
    };

    const reveal = document.getElementById('bouquetReveal');
    let activeFriend = null;

    document.querySelectorAll('.friend-card').forEach(card => {
        card.addEventListener('click', () => {
            const friendKey = card.dataset.friend;
            const friend = FRIENDS[friendKey];
            if (!friend) return;

            // If clicking the same friend, toggle off
            if (activeFriend === friendKey) {
                card.classList.remove('revealed');
                reveal.classList.remove('show');
                activeFriend = null;
                return;
            }

            // Reset previous
            document.querySelectorAll('.friend-card').forEach(c => c.classList.remove('revealed'));
            activeFriend = friendKey;
            card.classList.add('revealed');

            // Burst confetti
            burstPetals(40);

            // Build bouquet
            reveal.innerHTML = '';
            reveal.classList.remove('show');

            // Bouquet container
            const wrap = document.createElement('div');
            wrap.className = 'bouquet-result-wrap';

            // Bush background
            const bushBg = document.createElement('img');
            bushBg.src = 'bouquet_assets/bush/bush-1.png';
            bushBg.className = 'bush-layer bush-bg';
            wrap.appendChild(bushBg);

            // Flowers area
            const flowersArea = document.createElement('div');
            flowersArea.className = 'flowers-area';

            friend.flowers.forEach((flowerName, index) => {
                const total = friend.flowers.length;
                const spreadAngle = 130;
                const startAngle = -spreadAngle / 2;
                const step = total > 1 ? spreadAngle / (total - 1) : 0;
                const angle = startAngle + step * index;
                const rad = angle * Math.PI / 180;

                const radius = 55;
                const cx = 50 + Math.sin(rad) * (radius * 0.55);
                const cy = 40 - Math.cos(rad) * (radius * 0.32);
                const size = 55 + Math.random() * 18;
                const rotation = angle * 0.35 + (Math.random() - 0.5) * 15;

                const el = document.createElement('div');
                el.className = 'bouquet-flower';
                el.style.cssText = `
                    position:absolute;
                    left:${cx}%;top:${cy}%;
                    transform:translate(-50%,-50%) rotate(${rotation}deg);
                    width:${size}px;height:${size}px;
                    z-index:${10 + index};
                    animation:flowerPop .6s cubic-bezier(.68,-.55,.265,1.55) ${index * 0.08}s both;
                `;
                const img = document.createElement('img');
                img.src = `bouquet_assets/flowers/${flowerName}.png`;
                img.alt = flowerName;
                img.style.cssText = 'width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.3))';
                el.appendChild(img);
                flowersArea.appendChild(el);
            });
            wrap.appendChild(flowersArea);

            // Bush top layer
            const bushTop = document.createElement('img');
            bushTop.src = 'bouquet_assets/bush/bush-1-top.png';
            bushTop.className = 'bush-layer bush-top';
            wrap.appendChild(bushTop);

            reveal.appendChild(wrap);

            // Note card
            const noteCard = document.createElement('div');
            noteCard.className = 'bouquet-note-card';
            noteCard.innerHTML = `
                <p class="note-from">a message from ${friend.name}</p>
                <p class="note-text">${friend.note}</p>
                <p class="note-sign">&mdash; ${friend.name}</p>
            `;
            reveal.appendChild(noteCard);

            // Trigger animation
            requestAnimationFrame(() => {
                reveal.classList.add('show');
            });
        });
    });
}

// ===== LETTER MODAL =====
window.openLetterModal = function() {
    document.getElementById('letterModal').classList.add('show');
    document.body.style.overflow = 'hidden';
    burstPetals(15);
};
window.closeLetterModal = function() {
    document.getElementById('letterModal').classList.remove('show');
    document.body.style.overflow = '';
};
