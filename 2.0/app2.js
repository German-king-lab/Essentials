// ===== AI WASTE VALUE FINDER — APP.JS =====

// ===== STATE =====
let isLoggedIn = false;
let currentUser = null;
let scanHistory = [];
let dashStats = { scans: 0, value: 0, co2: 0 };

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initNavbar();
    initRevealAnimations();
    initCounters();
    initBarAnimations();
    initParallaxCards();
    initUploadZone();
    checkSession();

    // Show navbar after brief delay
    setTimeout(() => {
        document.getElementById('navbar').classList.add('visible');
    }, 300);
});

// ===== SCROLL PROGRESS BAR =====
function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = progress + '%';
    });
}

// ===== NAVBAR GLASS EFFECT =====
function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== REVEAL ANIMATIONS (Intersection Observer) =====
function initRevealAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;

                // Handle stagger delay
                if (el.classList.contains('stagger')) {
                    const delay = parseInt(el.getAttribute('data-delay') || 0);
                    el.style.setProperty('--stagger-delay', delay);
                }

                el.classList.add('revealed');
                observer.unobserve(el);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-scale').forEach(el => {
        observer.observe(el);
    });
}

// ===== NUMBER COUNTERS =====
function initCounters() {
    const counters = document.querySelectorAll('.counter');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el, target) {
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        el.textContent = formatNumber(current);

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = formatNumber(target);
        }
    }

    requestAnimationFrame(update);
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return num.toLocaleString('en-IN');
    }
    return num.toString();
}

// ===== BAR ANIMATIONS =====
function initBarAnimations() {
    // Impact bars
    const impactObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.getAttribute('data-width');
                bar.style.setProperty('--target-width', targetWidth + '%');
                setTimeout(() => bar.classList.add('animated'), 200);
                impactObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.impact-bar').forEach(bar => {
        impactObserver.observe(bar);
    });

    // Preview chart bars
    const chartObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.preview-bar');
                bars.forEach((bar, i) => {
                    const height = bar.getAttribute('data-height');
                    bar.style.height = height + 'px';
                    const fill = bar.querySelector('.bar-fill');
                    setTimeout(() => {
                        fill.classList.add('animated');
                    }, i * 100);
                });
                chartObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const previewBars = document.querySelector('.preview-bars');
    if (previewBars) chartObserver.observe(previewBars);
}

// ===== MOUSE PARALLAX TILT ON HERO CARDS =====
function initParallaxCards() {
    const heroSection = document.getElementById('hero');
    const cardStack = document.getElementById('cardStack');

    if (!heroSection || !cardStack) return;

    heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const rotateX = y * -15;
        const rotateY = x * 15;

        cardStack.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    heroSection.addEventListener('mouseleave', () => {
        cardStack.style.transform = 'rotateX(0) rotateY(0)';
    });
}

// ===== MOBILE MENU =====
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
}

// ===== AUTH MODAL =====
function openAuthModal(type) {
    const modal = document.getElementById('authModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    switchAuthTab(type);
}

function closeAuthModal() {
    const modal = document.getElementById('authModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function switchAuthTab(type) {
    const loginTab = document.getElementById('tab-login');
    const signupTab = document.getElementById('tab-signup');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (type === 'login') {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
    } else {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        signupForm.style.display = 'block';
        loginForm.style.display = 'none';
    }
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        closeAuthModal();
    }
});

// ===== AUTH HANDLERS =====
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Check localStorage for existing user
    const users = JSON.parse(localStorage.getItem('wastewise_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        loginUser(user);
    } else {
        // Demo: allow any login
        loginUser({ name: email.split('@')[0], email });
    }
}

function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    // Save user
    const users = JSON.parse(localStorage.getItem('wastewise_users') || '[]');
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('wastewise_users', JSON.stringify(users));

    loginUser(newUser);
}

function loginUser(user) {
    isLoggedIn = true;
    currentUser = user;
    localStorage.setItem('wastewise_session', JSON.stringify(user));

    // Load user's history
    const saved = localStorage.getItem('wastewise_history_' + user.email);
    if (saved) {
        scanHistory = JSON.parse(saved);
    }
    const savedStats = localStorage.getItem('wastewise_stats_' + user.email);
    if (savedStats) {
        dashStats = JSON.parse(savedStats);
    }

    closeAuthModal();
    showDashboard();
    showToast('Welcome back, ' + user.name + '! 🌿');
}

function handleLogout() {
    isLoggedIn = false;
    currentUser = null;
    localStorage.removeItem('wastewise_session');
    showHomePage();
    showToast('Logged out successfully');
}

function checkSession() {
    const session = localStorage.getItem('wastewise_session');
    if (session) {
        const user = JSON.parse(session);
        loginUser(user);
    }
}

// ===== PAGE SWITCHING =====
function showDashboard() {
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('navbar').style.display = 'none';
    document.getElementById('scroll-progress').style.display = 'none';
    document.getElementById('mobileMenu').style.display = 'none';
    document.getElementById('dashboardPage').style.display = 'block';
    document.getElementById('dashUserName').textContent = currentUser.name;
    updateDashStats();
    renderHistory();
    window.scrollTo(0, 0);
}

function showHomePage() {
    document.getElementById('homePage').style.display = 'block';
    document.getElementById('navbar').style.display = '';
    document.getElementById('scroll-progress').style.display = '';
    document.getElementById('mobileMenu').style.display = '';
    document.getElementById('dashboardPage').style.display = 'none';
    window.scrollTo(0, 0);
}

function goHome() {
    if (isLoggedIn) {
        showDashboard();
    } else {
        showHomePage();
    }
}

// ===== DASHBOARD =====
function updateDashStats() {
    document.getElementById('dashTotalScans').textContent = dashStats.scans;
    document.getElementById('dashTotalValue').textContent = '₹' + dashStats.value.toLocaleString('en-IN');
    document.getElementById('dashCO2').textContent = dashStats.co2.toFixed(1) + ' kg';
}

function renderHistory() {
    const list = document.getElementById('historyList');

    if (scanHistory.length === 0) {
        list.innerHTML = '<div class="history-empty"><span>No scans yet. Upload your first waste item above!</span></div>';
        return;
    }

    list.innerHTML = scanHistory.map(item => `
        <div class="history-item">
            <div class="history-icon">${item.emoji}</div>
            <div class="history-info">
                <span class="history-name">${item.object}</span>
                <span class="history-detail">${item.condition} · ${item.material}</span>
            </div>
            <span class="history-value">₹${item.value.toLocaleString('en-IN')}</span>
        </div>
    `).join('');
}

// ===== FILE UPLOAD =====
function initUploadZone() {
    const zone = document.getElementById('uploadZone');
    if (!zone) return;

    zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('dragover');
    });

    zone.addEventListener('dragleave', () => {
        zone.classList.remove('dragover');
    });

    zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            processFile(files[0]);
        }
    });
}

function handleFileUpload(e) {
    const file = e.target.files[0];
    if (file) processFile(file);
}

function processFile(file) {
    if (!file.type.startsWith('image/')) {
        showToast('Please upload an image file');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        const preview = document.getElementById('uploadPreview');
        const icon = document.getElementById('uploadIcon');
        const text = document.getElementById('uploadText');
        const hint = document.querySelector('.upload-hint');
        const scanBtn = document.getElementById('scanBtn');

        preview.src = e.target.result;
        preview.style.display = 'block';
        icon.style.display = 'none';
        text.textContent = file.name;
        hint.style.display = 'none';
        scanBtn.disabled = false;
    };
    reader.readAsDataURL(file);
}

// ===== AI SCAN (Simulated) =====
const WASTE_ITEMS = [
    {
        object: 'Old Laptop',
        emoji: '💻',
        material: 'Electronics, Plastic, Metal',
        condition: 'Repairable',
        value: 2500,
        option: '🔧 Repair Center — 1.2 km',
        co2: 3.2,
        confidence: 98,
        bestWay: 'reuse',
        bestWayLabel: '🔧 Reuse by Repairing',
        howTo: [
            'Diagnose the issue — check if the screen, battery, or keyboard needs replacing',
            'Visit a local repair center or use online guides (iFixit) for DIY repairs',
            'Replace faulty RAM, hard drive, or battery yourself (cost: ₹500–₹1500)',
            'Reinstall OS for a fresh, fast system — ideal for donation or resale'
        ],
        tip: 'A repaired laptop can last 3-5 more years. Sell on OLX or donate to schools for maximum impact.'
    },
    {
        object: 'Plastic Bottles',
        emoji: '🧴',
        material: 'PET Plastic',
        condition: 'Recyclable',
        value: 15,
        option: '♻️ Recycling Center — 0.8 km',
        co2: 0.5,
        confidence: 95,
        bestWay: 'recycle',
        bestWayLabel: '♻️ Recycle',
        howTo: [
            'Rinse bottles thoroughly to remove any liquid residue',
            'Remove caps and labels — they are often made of different plastic types',
            'Crush bottles to save space and make collection easier',
            'Drop off at a nearby PET recycling center or kabadiwala'
        ],
        tip: 'PET plastic is melted and spun into polyester fiber for clothing. 5 bottles = enough fiber for 1 T-shirt!'
    },
    {
        object: 'Scrap Metal Pieces',
        emoji: '🔩',
        material: 'Iron, Aluminum',
        condition: 'Sellable',
        value: 800,
        option: '🏭 Scrap Dealer — 2.3 km',
        co2: 2.1,
        confidence: 92,
        bestWay: 'recycle',
        bestWayLabel: '♻️ Recycle',
        howTo: [
            'Separate ferrous metals (iron/steel) from non-ferrous (aluminum, copper) using a magnet',
            'Remove any non-metal attachments like plastic handles or rubber',
            'Collect a reasonable quantity for better per-kg rates from scrap dealers',
            'Sell to a local scrap dealer or schedule a pickup from a metal recycler'
        ],
        tip: 'Metal can be recycled infinitely without losing quality. Aluminum recycling uses 95% less energy than making new aluminum!'
    },
    {
        object: 'Old Wooden Chair',
        emoji: '🪑',
        material: 'Wood, Fabric',
        condition: 'Refurbishable',
        value: 1200,
        option: '🛠️ Furniture Restoration — 3.1 km',
        co2: 1.8,
        confidence: 89,
        bestWay: 'reuse',
        bestWayLabel: '🔧 Reuse by Repairing',
        howTo: [
            'Tighten loose joints with wood glue and clamps — let dry for 24 hours',
            'Sand down rough surfaces and old paint with 120-grit sandpaper',
            'Apply a fresh coat of wood stain, varnish, or paint for a new look',
            'Re-upholster the seat with new fabric if needed (cost: ₹200–₹500)'
        ],
        tip: 'Upcycled furniture is trending! A freshly painted vintage chair can sell for 3x its scrap value on Instagram marketplace.'
    },
    {
        object: 'Broken Smartphone',
        emoji: '📱',
        material: 'Glass, Metal, Lithium',
        condition: 'Parts Reusable',
        value: 600,
        option: '🔧 E-Waste Collection — 1.5 km',
        co2: 1.5,
        confidence: 96,
        bestWay: 'recycle',
        bestWayLabel: '♻️ Recycle',
        howTo: [
            'Back up any data and perform a factory reset before disposing',
            'Remove the SIM card and memory card for reuse',
            'Drop off at an authorized e-waste collection center — never throw in regular trash',
            'Precious metals (gold, silver, palladium) are recovered through certified recycling'
        ],
        tip: '1 ton of smartphones contains 300g of gold — 30x more concentrated than gold ore! Always recycle e-waste responsibly.'
    },
    {
        object: 'Cardboard Boxes',
        emoji: '📦',
        material: 'Corrugated Cardboard',
        condition: 'Recyclable',
        value: 25,
        option: '♻️ Paper Recycler — 0.5 km',
        co2: 0.3,
        confidence: 99,
        bestWay: 'recycle',
        bestWayLabel: '♻️ Recycle',
        howTo: [
            'Flatten all boxes to reduce volume and ease transport',
            'Remove tape, staples, and any plastic packaging material',
            'Keep cardboard dry — wet cardboard is harder to recycle',
            'Sell to your local kabadiwala or drop at a paper recycling center'
        ],
        tip: 'Recycling 1 ton of cardboard saves 17 trees, 7,000 gallons of water, and 4,000 kWh of electricity!'
    },
    {
        object: 'Old Clothes Bundle',
        emoji: '👕',
        material: 'Cotton, Polyester',
        condition: 'Donatable',
        value: 200,
        option: '🏪 Donation Center — 1.8 km',
        co2: 0.8,
        confidence: 94,
        bestWay: 'reuse',
        bestWayLabel: '🔧 Reuse by Donating',
        howTo: [
            'Wash and fold clothes neatly — clean donations are more likely to be reused',
            'Separate by condition: wearable items for donation, torn items for textile recycling',
            'Donate to NGOs, orphanages, or drop at clothing donation bins',
            'Torn/stained clothes can be given to textile recyclers who shred them into industrial rags or insulation'
        ],
        tip: 'The fashion industry produces 10% of global CO₂ emissions. Extending a garment\'s life by 9 months reduces its carbon footprint by 30%!'
    },
    {
        object: 'Used Car Battery',
        emoji: '🔋',
        material: 'Lead-Acid',
        condition: 'Recyclable',
        value: 450,
        option: '🏭 Battery Recycler — 4.2 km',
        co2: 4.5,
        confidence: 97,
        bestWay: 'recycle',
        bestWayLabel: '♻️ Recycle',
        howTo: [
            '⚠️ Handle with care — wear gloves and avoid contact with acid',
            'Never open, puncture, or dispose in regular trash — lead is highly toxic',
            'Store upright in a cool, dry place until ready to drop off',
            'Return to an authorized battery dealer or certified lead recycler for safe processing'
        ],
        tip: 'Lead-acid batteries are 99% recyclable! The lead, plastic casing, and acid are all recovered and reused in new batteries.'
    },
    {
        object: 'Glass Bottles',
        emoji: '🍾',
        material: 'Soda-Lime Glass',
        condition: 'Recyclable',
        value: 10,
        option: '♻️ Glass Recycler — 1.1 km',
        co2: 0.4,
        confidence: 98,
        bestWay: 'recycle',
        bestWayLabel: '♻️ Recycle',
        howTo: [
            'Rinse bottles to remove residue — labels can stay on',
            'Separate by color if possible (clear, green, brown) for better recycling quality',
            'Avoid mixing with ceramics, mirrors, or window glass — they have different melting points',
            'Drop off at a glass recycling point or sell to local bottle collectors'
        ],
        tip: 'Glass is 100% recyclable and can be recycled endlessly without losing quality. Recycling glass uses 40% less energy than making new glass!'
    },
    {
        object: 'Old CRT Monitor',
        emoji: '🖥️',
        material: 'Glass, Plastic, Lead',
        condition: 'Hazardous - Special Handling',
        value: 150,
        option: '⚠️ E-Waste Facility — 5.0 km',
        co2: 5.2,
        confidence: 91,
        bestWay: 'recycle',
        bestWayLabel: '⚠️ Recycle (Hazardous)',
        howTo: [
            '⚠️ Do NOT break the screen — CRT glass contains 2-4 kg of lead',
            'Never dispose in regular trash or informal e-waste workers',
            'Contact a certified e-waste facility for safe pickup and dismantling',
            'Professionals safely extract lead, copper, and other materials in controlled environments'
        ],
        tip: 'CRT monitors are classified as hazardous waste in most countries. Always use government-certified recyclers to prevent lead contamination in soil and water.'
    }
];

function performScan() {
    const scanBtn = document.getElementById('scanBtn');
    const scanBtnText = document.getElementById('scanBtnText');
    const scanSection = document.querySelector('.dash-scan-section');

    scanBtn.disabled = true;
    scanBtnText.innerHTML = '🔍 Scanning<span class="loading-dots"></span>';
    scanSection.classList.add('scanning');

    // Simulate AI processing
    setTimeout(() => {
        const item = WASTE_ITEMS[Math.floor(Math.random() * WASTE_ITEMS.length)];
        showScanResult(item);

        scanBtnText.textContent = '🧠 Analyze with AI';
        scanSection.classList.remove('scanning');
        scanBtn.disabled = false;

        // Update stats
        dashStats.scans++;
        dashStats.value += item.value;
        dashStats.co2 += item.co2;
        updateDashStats();

        // Save to history
        scanHistory.unshift(item);
        if (scanHistory.length > 20) scanHistory.pop();
        renderHistory();

        // Persist
        if (currentUser) {
            localStorage.setItem('wastewise_history_' + currentUser.email, JSON.stringify(scanHistory));
            localStorage.setItem('wastewise_stats_' + currentUser.email, JSON.stringify(dashStats));
        }

        showToast('✅ Scan complete! Value found: ₹' + item.value.toLocaleString('en-IN'));
    }, 2500);
}

function showScanResult(item) {
    const result = document.getElementById('scanResult');
    const preview = document.getElementById('uploadPreview');

    document.getElementById('resultImage').src = preview.src;
    document.getElementById('resultConfidence').textContent = item.confidence + '% Match';
    document.getElementById('resultObject').textContent = item.emoji + ' ' + item.object;
    document.getElementById('resultMaterial').textContent = item.material;
    document.getElementById('resultCondition').textContent = item.condition;
    document.getElementById('resultValue').textContent = '₹' + item.value.toLocaleString('en-IN');
    document.getElementById('resultOption').textContent = item.option;
    document.getElementById('resultCO2').textContent = item.co2 + ' kg saved';

    // Build recommendation section
    const recoSection = document.getElementById('resultRecommendation');
    const isReuse = item.bestWay === 'reuse';

    const stepsHTML = item.howTo.map((step, i) => `
        <div class="reco-step">
            <div class="reco-step-number">${i + 1}</div>
            <div class="reco-step-text">${step}</div>
        </div>
    `).join('');

    recoSection.innerHTML = `
        <div class="reco-card ${isReuse ? 'reco-reuse' : 'reco-recycle'}">
            <div class="reco-header">
                <div class="reco-badge ${isReuse ? 'badge-reuse' : 'badge-recycle'}">${item.bestWayLabel}</div>
                <span class="reco-subtitle">Recommended for <strong>${item.object}</strong></span>
            </div>
            <div class="reco-steps-title">
                <span class="reco-steps-icon">${isReuse ? '🛠️' : '♻️'}</span>
                <span>How to ${isReuse ? 'Reuse / Repair' : 'Recycle Properly'}</span>
            </div>
            <div class="reco-steps">
                ${stepsHTML}
            </div>
            <div class="reco-tip">
                <span class="reco-tip-icon">💡</span>
                <span class="reco-tip-text">${item.tip}</span>
            </div>
        </div>
    `;
    recoSection.style.display = 'block';

    result.style.display = 'block';
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetScan() {
    document.getElementById('scanResult').style.display = 'none';
    document.getElementById('uploadPreview').style.display = 'none';
    document.getElementById('uploadIcon').style.display = 'block';
    document.getElementById('uploadText').textContent = 'Click to upload or drag & drop';
    document.querySelector('.upload-hint').style.display = 'block';
    document.getElementById('scanBtn').disabled = true;
    document.getElementById('fileInput').value = '';

    const reco = document.getElementById('resultRecommendation');
    if (reco) {
        reco.style.display = 'none';
        reco.innerHTML = '';
    }

    document.querySelector('.dash-scan-section').scrollIntoView({ behavior: 'smooth' });
}

// ===== TOAST =====
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// ===== CURSOR PARTICLES (subtle effect) =====
let particleThrottle = 0;
document.addEventListener('mousemove', (e) => {
    if (Date.now() - particleThrottle < 80) return;
    particleThrottle = Date.now();

    // Only on home page
    if (document.getElementById('dashboardPage').style.display !== 'none') return;

    const particle = document.createElement('div');
    particle.className = 'cursor-particle';
    particle.style.left = e.clientX + 'px';
    particle.style.top = e.clientY + 'px';

    const colors = ['#00d4aa', '#7c5cfc', '#00b4d8', '#ff6b9d'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 800);
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAuthModal();
        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu.classList.contains('active')) toggleMobileMenu();
    }
});
