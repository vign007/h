/* ============================================
   BIRTHDAY SURPRISE APP - Main Application JS
   ============================================ */

// === Memory Data ===
const defaultMemories = [
    {
        id: 1,
        image: 'assets/memory1.png',
        caption: 'The day we first held hands under the cherry blossoms 🌸',
        date: '2024-03-15',
        heart: true
    },
    {
        id: 2,
        image: 'assets/memory2.png',
        caption: 'Our sunset walk on the beach — pure magic ✨',
        date: '2024-06-22',
        heart: true
    },
    {
        id: 3,
        image: 'assets/memory3.png',
        caption: 'Stargazing together, finding our constellation 🌟',
        date: '2024-08-10',
        heart: true
    },
    {
        id: 4,
        image: 'assets/memory4.png',
        caption: 'The roses I surprised you with — your smile was priceless 🌹',
        date: '2024-09-14',
        heart: true
    },
    {
        id: 5,
        image: 'assets/memory5.png',
        caption: 'Dancing together like nobody was watching 💃',
        date: '2024-11-28',
        heart: true
    },
    {
        id: 6,
        image: 'assets/memory6.png',
        caption: 'Sharing an umbrella in the rain — my favorite memory 🌧️',
        date: '2025-01-05',
        heart: true
    }
];

let memories = [...defaultMemories];
let currentScreen = 'splashScreen';

// === Initialization ===
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // Load saved memories from localStorage
    const savedMemories = localStorage.getItem('birthdayMemories');
    if (savedMemories) {
        const parsed = JSON.parse(savedMemories);
        // Merge: keep defaults, add user-added ones
        const userMemories = parsed.filter(m => m.id > 100);
        memories = [...defaultMemories, ...userMemories];
    }

    // Render initial memories
    renderMemories();

    // Start splash animations
    startHeartAnimation('splashHearts');
    startSparkleAnimation('splashSparkles');

    // Auto-transition from splash after 3.5s
    setTimeout(() => {
        navigateTo('welcomeScreen');
    }, 3500);

    // Setup upload area
    setupUploadArea();

    // Setup memory modal
    createMemoryModal();

    // Init new screens
    initHome();
    initDailyPhotos();
}

// === Screen Navigation ===
function navigateTo(screenId) {
    const currentEl = document.getElementById(currentScreen);
    const nextEl = document.getElementById(screenId);

    if (!nextEl || currentScreen === screenId) return;

    // Exit current screen
    currentEl.classList.add('exiting');
    currentEl.classList.remove('active');

    // Enter new screen
    setTimeout(() => {
        currentEl.classList.remove('exiting');
        nextEl.classList.add('active');
        currentScreen = screenId;

        // Trigger screen-specific animations
        onScreenEnter(screenId);
    }, 400);
}

function onScreenEnter(screenId) {
    switch (screenId) {
        case 'welcomeScreen':
            startHeartAnimation('welcomeHearts');
            // Open envelope animation
            setTimeout(() => {
                const env = document.getElementById('welcomeEnvelope');
                if (env) env.classList.add('open');
            }, 800);
            break;

        case 'loveMessageScreen':
            startHeartAnimation('loveHearts');
            startSparkleAnimation('loveSparkles');
            break;

        case 'memoriesScreen':
            renderMemories();
            break;

        case 'promiseScreen':
            startHeartAnimation('promiseHearts');
            animatePromiseCards();
            break;

        case 'finalScreen':
            startHeartAnimation('finalHearts');
            startSparkleAnimation('finalSparkles');
            launchFireworks();
            startPetalRain();
            break;

        case 'homeScreen':
            startHeartAnimation('homeHearts');
            updateHomeDate();
            break;

        case 'cakeScreen':
            startSparkleAnimation('cakeSparkles');
            break;

        case 'dailyPhotosScreen':
            renderDailyFeed();
            break;
    }
}

// === Floating Hearts Animation ===
function startHeartAnimation(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Clear existing
    container.innerHTML = '';

    const heartEmojis = ['❤️', '💕', '💖', '💗', '💝', '🩷', '💘', '♥️'];

    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

        const startX = Math.random() * 100;
        const size = 14 + Math.random() * 16;
        const duration = 5 + Math.random() * 5;

        heart.style.cssText = `
            left: ${startX}%;
            bottom: -30px;
            font-size: ${size}px;
            animation-duration: ${duration}s;
            animation-delay: ${Math.random() * 2}s;
        `;

        container.appendChild(heart);

        // Remove after animation
        setTimeout(() => {
            if (heart.parentNode) heart.remove();
        }, (duration + 2) * 1000);
    }

    // Create initial batch
    for (let i = 0; i < 6; i++) {
        setTimeout(() => createHeart(), i * 400);
    }

    // Continue creating hearts
    const interval = setInterval(() => {
        if (!document.getElementById(containerId)) {
            clearInterval(interval);
            return;
        }
        // Only animate if the container's parent screen is active
        const screen = container.closest('.screen');
        if (screen && screen.classList.contains('active')) {
            createHeart();
        }
    }, 1200);

    // Store interval for cleanup
    container._heartInterval = interval;
}

// === Sparkle Animation ===
function startSparkleAnimation(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';

        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = 3 + Math.random() * 6;
        const duration = 1.5 + Math.random() * 2;
        const colors = ['#fbbf24', '#fcd34d', '#fff', '#fb7185', '#f9a8d4'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        sparkle.style.cssText = `
            left: ${x}%;
            top: ${y}%;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            animation-duration: ${duration}s;
            box-shadow: 0 0 ${size * 2}px ${color}, 0 0 ${size * 4}px rgba(251,191,36,0.2);
        `;

        container.appendChild(sparkle);

        setTimeout(() => {
            if (sparkle.parentNode) sparkle.remove();
        }, duration * 1000);
    }

    // Initial batch
    for (let i = 0; i < 8; i++) {
        setTimeout(() => createSparkle(), i * 200);
    }

    const interval = setInterval(() => {
        const screen = container.closest('.screen');
        if (screen && screen.classList.contains('active')) {
            createSparkle();
        }
    }, 500);

    container._sparkleInterval = interval;
}

// === Promise Cards Animation ===
function animatePromiseCards() {
    const cards = document.querySelectorAll('#promiseScreen .promise-card');
    cards.forEach((card, index) => {
        card.classList.remove('visible');
        setTimeout(() => {
            card.classList.add('visible');
        }, 200 + index * 180);
    });
}

// === Memory Gallery ===
function renderMemories() {
    const gallery = document.getElementById('memoriesGallery');
    if (!gallery) return;

    gallery.innerHTML = '';

    memories.forEach((memory, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.onclick = () => openMemoryModal(memory);

        card.innerHTML = `
            <div style="overflow:hidden;">
                <img src="${memory.image}" alt="${memory.caption}" class="memory-card-image" loading="lazy"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div style="display:none; width:100%; height:130px; align-items:center; justify-content:center; background: linear-gradient(135deg, rgba(238,49,104,0.2), rgba(168,85,247,0.2)); font-size:2.5rem;">📸</div>
            </div>
            <div class="memory-card-body">
                <p class="memory-card-caption">${memory.caption}</p>
                <div class="memory-card-heart">
                    ❤️ <span>${getRelativeDate(memory.date)}</span>
                </div>
            </div>
        `;

        gallery.appendChild(card);
    });
}

function getRelativeDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

// === Memory Modal ===
function createMemoryModal() {
    const overlay = document.createElement('div');
    overlay.className = 'memory-modal-overlay';
    overlay.id = 'memoryModal';
    overlay.onclick = (e) => {
        if (e.target === overlay) closeMemoryModal();
    };

    overlay.innerHTML = `
        <div class="memory-modal" style="position:relative;">
            <button class="memory-modal-close" onclick="closeMemoryModal()">✕</button>
            <img id="modalImage" class="memory-modal-image" src="" alt="Memory">
            <div class="memory-modal-body">
                <p id="modalCaption" class="memory-modal-caption"></p>
                <div class="memory-modal-heart">❤️</div>
            </div>
        </div>
    `;

    document.querySelector('.app-container').appendChild(overlay);
}

function openMemoryModal(memory) {
    const modal = document.getElementById('memoryModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');

    modalImage.src = memory.image;
    modalCaption.textContent = memory.caption;
    modal.classList.add('show');
}

function closeMemoryModal() {
    const modal = document.getElementById('memoryModal');
    modal.classList.remove('show');
}

// === Add Memory ===
function setupUploadArea() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('imageUpload');
    const preview = document.getElementById('uploadPreview');

    if (!uploadArea || !fileInput) return;

    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                preview.src = ev.target.result;
                uploadArea.classList.add('has-image');
            };
            reader.readAsDataURL(file);
        }
    });
}

function saveMemory() {
    const preview = document.getElementById('uploadPreview');
    const caption = document.getElementById('captionInput');
    const dateInput = document.getElementById('dateInput');
    const uploadArea = document.getElementById('uploadArea');

    if (!uploadArea.classList.contains('has-image')) {
        showToast('Please upload a photo first 📸');
        return;
    }

    if (!caption.value.trim()) {
        showToast('Please add a sweet caption 💕');
        return;
    }

    const newMemory = {
        id: 100 + Date.now(),
        image: preview.src,
        caption: caption.value.trim(),
        date: dateInput.value || new Date().toISOString().split('T')[0],
        heart: true
    };

    memories.push(newMemory);

    // Save to localStorage
    localStorage.setItem('birthdayMemories', JSON.stringify(memories));

    // Reset form
    preview.src = '';
    uploadArea.classList.remove('has-image');
    caption.value = '';
    dateInput.value = '';
    document.getElementById('imageUpload').value = '';

    showToast('Memory saved with love! 💝');

    // Navigate back to memories after brief delay
    setTimeout(() => {
        navigateTo('memoriesScreen');
    }, 1200);
}

// === Toast Notification ===
function showToast(message) {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.querySelector('.app-container').appendChild(toast);

    // Trigger show
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    // Hide after 2.5s
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}

// === Fireworks on Final Screen ===
function launchFireworks() {
    const container = document.getElementById('finalFireworks');
    if (!container) return;
    container.innerHTML = '';

    const colors = ['#ff6b8a', '#fbbf24', '#f43f5e', '#f9a8d4', '#a78bfa', '#fff', '#fcd34d'];

    function createBurst(cx, cy) {
        const particleCount = 20 + Math.floor(Math.random() * 15);
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'firework-particle';

            const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.3;
            const distance = 60 + Math.random() * 100;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const size = 3 + Math.random() * 5;

            particle.style.cssText = `
                left: ${cx}px;
                top: ${cy}px;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                --tx: ${tx}px;
                --ty: ${ty}px;
                animation-duration: ${1 + Math.random() * 0.8}s;
                box-shadow: 0 0 ${size * 2}px ${color};
            `;

            container.appendChild(particle);

            setTimeout(() => {
                if (particle.parentNode) particle.remove();
            }, 2500);
        }
    }

    // Launch several bursts with delays
    const positions = [
        { x: 80, y: 200 },
        { x: 280, y: 150 },
        { x: 180, y: 100 },
        { x: 120, y: 300 },
        { x: 260, y: 280 },
        { x: 190, y: 180 }
    ];

    positions.forEach((pos, i) => {
        setTimeout(() => createBurst(pos.x, pos.y), i * 600);
    });

    // Repeat fireworks
    setInterval(() => {
        const screen = document.getElementById('finalScreen');
        if (screen && screen.classList.contains('active')) {
            const x = 60 + Math.random() * 260;
            const y = 80 + Math.random() * 250;
            createBurst(x, y);
        }
    }, 3000);
}

// === Petal Rain on Final Screen ===
function startPetalRain() {
    const screen = document.getElementById('finalScreen');
    if (!screen) return;

    const petalColors = [
        'rgba(238, 49, 104, 0.6)',
        'rgba(251, 113, 133, 0.5)',
        'rgba(244, 63, 94, 0.4)',
        'rgba(249, 168, 212, 0.5)',
        'rgba(253, 164, 175, 0.5)'
    ];

    function createPetal() {
        const petal = document.createElement('div');
        petal.className = 'petal';

        const x = Math.random() * 100;
        const size = 8 + Math.random() * 10;
        const duration = 4 + Math.random() * 4;
        const color = petalColors[Math.floor(Math.random() * petalColors.length)];

        petal.style.cssText = `
            left: ${x}%;
            top: -20px;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            animation-duration: ${duration}s;
            animation-delay: ${Math.random() * 2}s;
            z-index: 1;
        `;

        screen.appendChild(petal);

        setTimeout(() => {
            if (petal.parentNode) petal.remove();
        }, (duration + 2) * 1000);
    }

    // Initial petals
    for (let i = 0; i < 10; i++) {
        setTimeout(() => createPetal(), i * 200);
    }

    setInterval(() => {
        if (screen.classList.contains('active')) {
            createPetal();
        }
    }, 700);
}

// === Restart App ===
function restartApp() {
    const allScreens = document.querySelectorAll('.screen');
    allScreens.forEach(s => {
        s.classList.remove('active', 'exiting');
    });

    const splash = document.getElementById('splashScreen');
    splash.classList.add('active');
    currentScreen = 'splashScreen';

    startHeartAnimation('splashHearts');
    startSparkleAnimation('splashSparkles');

    setTimeout(() => {
        navigateTo('welcomeScreen');
    }, 3500);
}

/* ============================================
   HOME SCREEN
   ============================================ */
function initHome() {
    updateHomeDate();
}

function updateHomeDate() {
    const dateEl = document.getElementById('homeDate');
    if (!dateEl) return;
    const now = new Date();
    const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    dateEl.textContent = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;
}




/* ============================================
   DAILY PHOTOS
   ============================================ */
let dailyPhotos = [];

const defaultDailyPhotos = [
    {
        id: 1,
        image: 'assets/memory1.png',
        caption: 'Our beautiful day together 🌸 #couplegoals',
        sender: 'You',
        avatar: '💑',
        time: '2 hours ago',
        liked: true
    },
    {
        id: 2,
        image: 'assets/memory3.png',
        caption: 'Stargazing date night 🌟 The sky looked magical!',
        sender: 'Nikitha',
        avatar: '👸🏻',
        time: '5 hours ago',
        liked: true
    },
    {
        id: 3,
        image: 'assets/memory5.png',
        caption: 'Dancing in the living room at midnight 💃🕺',
        sender: 'You',
        avatar: '💑',
        time: 'Yesterday',
        liked: false
    },
    {
        id: 4,
        image: 'assets/memory4.png',
        caption: 'She loved the flowers! 🌹 Her smile is everything',
        sender: 'You',
        avatar: '💑',
        time: 'Yesterday',
        liked: true
    }
];

function initDailyPhotos() {
    // Load saved or use defaults
    const saved = localStorage.getItem('birthdayDailyPhotos');
    if (saved) {
        dailyPhotos = JSON.parse(saved);
    } else {
        dailyPhotos = [...defaultDailyPhotos];
    }

    // Setup upload trigger
    const trigger = document.getElementById('dailyUploadTrigger');
    if (trigger) {
        trigger.addEventListener('click', () => {
            const panel = document.getElementById('dailyUploadPanel');
            panel.classList.toggle('show');
        });
    }

    // Setup photo upload area
    const uploadArea = document.getElementById('dailyUploadArea');
    const fileInput = document.getElementById('dailyPhotoInput');
    const preview = document.getElementById('dailyPreview');
    const panel = document.getElementById('dailyUploadPanel');

    if (uploadArea && fileInput) {
        uploadArea.addEventListener('click', () => fileInput.click());

        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    preview.src = ev.target.result;
                    panel.classList.add('has-image');
                };
                reader.readAsDataURL(file);
            }
        });
    }
}

function renderDailyFeed() {
    const feed = document.getElementById('dailyFeed');
    if (!feed) return;

    feed.innerHTML = '';

    if (dailyPhotos.length === 0) {
        feed.innerHTML = `
            <div class="empty-state">
                <span class="empty-state-icon">🌅</span>
                <p class="empty-state-text">No photos yet! Share your first daily photo together 💕</p>
            </div>
        `;
        return;
    }

    dailyPhotos.forEach((photo, index) => {
        const post = document.createElement('div');
        post.className = 'daily-post';
        post.style.animationDelay = `${index * 0.1}s`;

        post.innerHTML = `
            <div class="daily-post-header">
                <div class="daily-post-avatar">${photo.avatar}</div>
                <span class="daily-post-name">${photo.sender}</span>
                <span class="daily-post-time">${photo.time}</span>
            </div>
            <img src="${photo.image}" alt="${photo.caption}" class="daily-post-image" loading="lazy"
                 onerror="this.style.height='100px'; this.style.background='linear-gradient(135deg, rgba(238,49,104,0.2), rgba(168,85,247,0.2))';">
            <div class="daily-post-actions">
                <button class="daily-action-btn ${photo.liked ? 'liked' : ''}" onclick="toggleDailyLike(${photo.id}, this)">
                    ${photo.liked ? '❤️' : '🤍'}
                </button>
                <button class="daily-action-btn" onclick="showToast('Comment sent! 💕')">💬</button>
                <button class="daily-action-btn" onclick="showToast('Shared! 📤')">📤</button>
            </div>
            <div class="daily-post-caption">
                <strong>${photo.sender}</strong>
                <span>${photo.caption}</span>
            </div>
        `;

        feed.appendChild(post);
    });
}

function toggleDailyLike(photoId, btn) {
    const photo = dailyPhotos.find(p => p.id === photoId);
    if (photo) {
        photo.liked = !photo.liked;
        btn.innerHTML = photo.liked ? '❤️' : '🤍';
        if (photo.liked) btn.classList.add('liked');
        else btn.classList.remove('liked');
        localStorage.setItem('birthdayDailyPhotos', JSON.stringify(dailyPhotos));
    }
}

function saveDailyPhoto() {
    const preview = document.getElementById('dailyPreview');
    const caption = document.getElementById('dailyCaption');
    const panel = document.getElementById('dailyUploadPanel');
    const fileInput = document.getElementById('dailyPhotoInput');

    if (!panel.classList.contains('has-image')) {
        showToast('Please add a photo first 📷');
        return;
    }

    const newPhoto = {
        id: 100 + Date.now(),
        image: preview.src,
        caption: caption.value.trim() || 'A beautiful moment 💕',
        sender: 'You',
        avatar: '💑',
        time: 'Just now',
        liked: false
    };

    dailyPhotos.unshift(newPhoto);
    localStorage.setItem('birthdayDailyPhotos', JSON.stringify(dailyPhotos));

    // Reset
    preview.src = '';
    caption.value = '';
    panel.classList.remove('has-image', 'show');
    fileInput.value = '';

    renderDailyFeed();
    showToast('Photo shared with love! 💖');
}

/* ============================================
   CAKE CUTTING
   ============================================ */
function cutCake() {
    const wholeCake = document.getElementById('wholeCake');
    const slicedCake = document.getElementById('slicedCake');
    const cakeMessage = document.getElementById('cakeMessage');
    const cutBtn = document.getElementById('cutCakeBtn');

    if (!wholeCake || wholeCake.classList.contains('hidden')) return;

    // Hide whole cake, show slices
    wholeCake.classList.add('hidden');
    slicedCake.classList.remove('hidden');

    // Trigger slice animation
    setTimeout(() => {
        slicedCake.classList.add('animate');
    }, 50);

    // Show message
    setTimeout(() => {
        cakeMessage.classList.remove('hidden');
        showToast('Happy Birthday babe doll! 👸🏻❤️🎉');
        
        // Add some sparkles around
        for(let i=0; i<15; i++) {
            setTimeout(() => {
                const container = document.getElementById('cakeSparkles');
                if(!container) return;
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.style.cssText = `
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    width: 8px; height: 8px;
                    background: #fcd34d;
                    box-shadow: 0 0 10px #fbbf24;
                    animation-duration: 1s;
                `;
                container.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 1000);
            }, i * 100);
        }
    }, 600);

    cutBtn.style.display = 'none';
}
