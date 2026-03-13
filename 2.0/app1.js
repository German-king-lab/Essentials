// ============================================
//  SwapCircle - Core Application Logic
// ============================================

// ---------- State ----------
let currentUser = null;
let currentFilter = 'all';
let uploadedImageData = null;
let avatarImageData = null;
let activeConversation = null;
let leafletMap = null;

// ---------- Demo Data ----------
const DEMO_ITEMS = [
  {
    id: 'd1',
    title: 'Vintage Denim Jacket',
    category: 'Clothes',
    type: 'swap',
    condition: 'Good',
    price: 0,
    description: 'Classic blue denim jacket from the 90s. Size M. Some natural fading that gives it character. Perfect for layering.',
    image: null,
    emoji: '🧥',
    owner: 'demo_emma',
    ownerName: 'Emma Wilson',
    location: 'Brooklyn, NY',
    lat: 40.6782,
    lng: -73.9442,
    createdAt: Date.now() - 86400000 * 2
  },
  {
    id: 'd2',
    title: 'Power Drill Set',
    category: 'Tools',
    type: 'rent',
    condition: 'Like New',
    price: 5,
    description: '18V cordless drill with 24-piece bit set. Battery lasts 4+ hours. Includes carrying case.',
    image: null,
    emoji: '🔧',
    owner: 'demo_jake',
    ownerName: 'Jake Chen',
    location: 'Manhattan, NY',
    lat: 40.7831,
    lng: -73.9712,
    createdAt: Date.now() - 86400000 * 5
  },
  {
    id: 'd3',
    title: 'Sapiens by Yuval Noah Harari',
    category: 'Books',
    type: 'swap',
    condition: 'Good',
    price: 0,
    description: 'Hardcover edition, excellent read about the history of humankind. Minor spine crease.',
    image: null,
    emoji: '📖',
    owner: 'demo_sofia',
    ownerName: 'Sofia Patel',
    location: 'Queens, NY',
    lat: 40.7282,
    lng: -73.7949,
    createdAt: Date.now() - 86400000
  },
  {
    id: 'd4',
    title: 'Mechanical Keyboard',
    category: 'Electronics',
    type: 'both',
    condition: 'Like New',
    price: 3,
    description: 'Cherry MX Blue switches, RGB backlight, USB-C. Used for 2 months, too clicky for my taste.',
    image: null,
    emoji: '⌨️',
    owner: 'demo_alex',
    ownerName: 'Alex Rivera',
    location: 'Hoboken, NJ',
    lat: 40.7440,
    lng: -74.0324,
    createdAt: Date.now() - 86400000 * 3
  },
  {
    id: 'd5',
    title: 'Yoga Mat (Premium)',
    category: 'Sports',
    type: 'swap',
    condition: 'Good',
    price: 0,
    description: '6mm thick, non-slip surface, eco-friendly TPE material. Comes with carrying strap.',
    image: null,
    emoji: '🧘',
    owner: 'demo_mia',
    ownerName: 'Mia Thompson',
    location: 'Jersey City, NJ',
    lat: 40.7178,
    lng: -74.0431,
    createdAt: Date.now() - 86400000 * 4
  },
  {
    id: 'd6',
    title: 'Instant Pot Duo 7-in-1',
    category: 'Other',
    type: 'rent',
    condition: 'Like New',
    price: 4,
    description: '6-quart electric pressure cooker. Used twice — we prefer stovetop cooking. All accessories included.',
    image: null,
    emoji: '🍳',
    owner: 'demo_emma',
    ownerName: 'Emma Wilson',
    location: 'Brooklyn, NY',
    lat: 40.6892,
    lng: -73.9857,
    createdAt: Date.now() - 86400000 * 6
  },
  {
    id: 'd7',
    title: 'Running Shoes Nike Air',
    category: 'Clothes',
    type: 'swap',
    condition: 'Fair',
    price: 0,
    description: 'Nike Air Zoom Pegasus 39, Size 10. Ran about 200 miles in them. Still have life left!',
    image: null,
    emoji: '👟',
    owner: 'demo_jake',
    ownerName: 'Jake Chen',
    location: 'Manhattan, NY',
    lat: 40.7589,
    lng: -73.9851,
    createdAt: Date.now() - 86400000 * 7
  },
  {
    id: 'd8',
    title: 'Camping Tent (2-Person)',
    category: 'Sports',
    type: 'rent',
    condition: 'Good',
    price: 8,
    description: 'Waterproof dome tent, easy setup, weighs only 4 lbs. Perfect for weekend trips.',
    image: null,
    emoji: '⛺',
    owner: 'demo_sofia',
    ownerName: 'Sofia Patel',
    location: 'Queens, NY',
    lat: 40.7500,
    lng: -73.8000,
    createdAt: Date.now() - 86400000 * 8
  },
  {
    id: 'd9',
    title: 'Acoustic Guitar (Yamaha)',
    category: 'Other',
    type: 'both',
    condition: 'Good',
    price: 6,
    description: 'Yamaha FG800 acoustic guitar. Beautiful warm tone. Comes with soft case and extra strings.',
    image: null,
    emoji: '🎸',
    owner: 'demo_alex',
    ownerName: 'Alex Rivera',
    location: 'Hoboken, NJ',
    lat: 40.7399,
    lng: -74.0283,
    createdAt: Date.now() - 86400000 * 10
  }
];

const DEMO_STORIES = [
  {
    avatar: 'EW',
    name: 'Emma Wilson',
    text: 'Swapped my old denim jacket for a beautiful scarf! Saved both items from going to a landfill. 🌿',
    time: '2 hours ago',
    userId: 'demo_emma'
  },
  {
    avatar: 'JC',
    name: 'Jake Chen',
    text: 'Rented a power drill instead of buying one for a weekend project. Saved $80 and storage space!',
    time: '5 hours ago',
    userId: 'demo_jake'
  },
  {
    avatar: 'SP',
    name: 'Sofia Patel',
    text: 'Started a book circle in my neighborhood through SwapCircle. 15 books shared so far, zero waste! 📚',
    time: '1 day ago',
    userId: 'demo_sofia'
  },
  {
    avatar: 'AR',
    name: 'Alex Rivera',
    text: 'My old keyboard found a new home and I got a webcam I needed. The circular economy at work!',
    time: '2 days ago',
    userId: 'demo_alex'
  },
  {
    avatar: 'MT',
    name: 'Mia Thompson',
    text: 'Rented camping gear for a trip instead of buying everything new. Saved money AND reduced my footprint. ⛺',
    time: '3 days ago',
    userId: 'demo_mia'
  }
];

const DEMO_COMMENTS = [
  { id: 'dc1', itemId: 'd1', userId: 'demo_sofia', userName: 'Sofia Patel', text: 'Love the vintage look! Is this still available for swap?', timestamp: Date.now() - 3600000 * 8 },
  { id: 'dc2', itemId: 'd1', userId: 'demo_alex', userName: 'Alex Rivera', text: 'Great jacket. I have a similar one — these last forever!', timestamp: Date.now() - 3600000 * 4 },
  { id: 'dc3', itemId: 'd2', userId: 'demo_mia', userName: 'Mia Thompson', text: 'Rented this last weekend for a shelf project. Works like a charm!', timestamp: Date.now() - 3600000 * 24 },
  { id: 'dc4', itemId: 'd3', userId: 'demo_emma', userName: 'Emma Wilson', text: 'Such a great read. Would love to swap for another book!', timestamp: Date.now() - 3600000 * 12 },
  { id: 'dc5', itemId: 'd4', userId: 'demo_jake', userName: 'Jake Chen', text: 'Those Cherry MX Blues are so satisfying. Good price for rent!', timestamp: Date.now() - 3600000 * 6 },
  { id: 'dc6', itemId: 'd5', userId: 'demo_emma', userName: 'Emma Wilson', text: 'Eco-friendly TPE is the way to go. How thick is it?', timestamp: Date.now() - 3600000 * 48 },
  { id: 'dc7', itemId: 'd6', userId: 'demo_alex', userName: 'Alex Rivera', text: 'Instant Pots are life-changers! Great listing.', timestamp: Date.now() - 3600000 * 30 },
  { id: 'dc8', itemId: 'd9', userId: 'demo_mia', userName: 'Mia Thompson', text: 'I learned guitar on a Yamaha FG800. Amazing instrument!', timestamp: Date.now() - 3600000 * 72 },
  { id: 'dc9', itemId: 'd2', userId: 'demo_emma', userName: 'Emma Wilson', text: 'How long does the battery really last? I need it for a full day.', timestamp: Date.now() - 3600000 * 16 },
  { id: 'dc10', itemId: 'd8', userId: 'demo_jake', userName: 'Jake Chen', text: 'Perfect for an upcoming camping trip! Is it waterproof enough for heavy rain?', timestamp: Date.now() - 3600000 * 36 },
];

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  initAuth();
  seedDemoItems();
  seedDemoComments();
  navigate(window.location.hash.slice(1) || 'landing');
  initNavbarScroll();
  updateHeroStats();
});

function initAuth() {
  const session = localStorage.getItem('sc_session');
  if (session) {
    currentUser = JSON.parse(session);
    updateNavForUser();
    updateNotificationBadge();
  }
}

function seedDemoItems() {
  if (!localStorage.getItem('sc_items_seeded')) {
    const existing = getItems();
    if (existing.length === 0) {
      localStorage.setItem('sc_items', JSON.stringify(DEMO_ITEMS));
      localStorage.setItem('sc_items_seeded', 'true');
    }
  }
}

function seedDemoComments() {
  if (!localStorage.getItem('sc_comments_seeded')) {
    const existing = JSON.parse(localStorage.getItem('sc_comments') || '[]');
    if (existing.length === 0) {
      localStorage.setItem('sc_comments', JSON.stringify(DEMO_COMMENTS));
      localStorage.setItem('sc_comments_seeded', 'true');
    }
  }
}

function initNavbarScroll() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    nav.classList.toggle('scrolled', window.scrollY > 30);
  });
}

// ---------- Hero Stats (Dynamic) ----------
function updateHeroStats() {
  const items = getItems();
  const baseItems = 12400;
  const baseCO2 = 8600;
  const totalItems = baseItems + items.length;
  const totalCO2 = baseCO2 + Math.round(items.length * 4.2);
  const el1 = document.getElementById('heroItemsShared');
  const el2 = document.getElementById('heroCO2Saved');
  if (el1) el1.textContent = totalItems.toLocaleString();
  if (el2) el2.textContent = totalCO2.toLocaleString() + ' kg';
}

// ---------- Navigation ----------
function navigate(page) {
  if (!page || page === '') page = 'landing';

  // Auth guard
  const authPages = ['upload', 'matches', 'profile', 'messages'];
  if (authPages.includes(page) && !currentUser) {
    openModal('login');
    showToast('Please log in to access this page', 'info');
    return;
  }

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.add('active');
    target.style.animation = 'none';
    target.offsetHeight;
    target.style.animation = '';
  }

  // Update nav links
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });

  // Close mobile nav
  document.querySelectorAll('.nav-links').forEach(n => n.classList.remove('mobile-open'));

  // Update hash
  window.location.hash = page;

  // Page-specific init
  if (page === 'marketplace') renderMarketplace();
  if (page === 'matches') generateMatches();
  if (page === 'impact') renderImpact();
  if (page === 'profile') renderProfile();
  if (page === 'messages') renderMessages();
  if (page === 'landing') updateHeroStats();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- Auth ----------
function openModal(type) {
  closeModals();
  if (type === 'login') {
    document.getElementById('loginModal').classList.add('active');
  } else if (type === 'signup') {
    document.getElementById('signupModal').classList.add('active');
  } else if (type === 'editProfile') {
    openEditProfile();
    document.getElementById('editProfileModal').classList.add('active');
  }
}

function closeModals() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) closeModals();
});

function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim().toLowerCase();
  const location = document.getElementById('signupLocation').value.trim();
  const password = document.getElementById('signupPassword').value;
  const errorEl = document.getElementById('signupError');

  const users = JSON.parse(localStorage.getItem('sc_users') || '[]');

  if (users.find(u => u.email === email)) {
    errorEl.textContent = 'An account with this email already exists';
    errorEl.classList.add('visible');
    return;
  }

  const user = {
    id: 'user_' + Date.now(),
    name,
    email,
    location,
    password,
    avatar: null,
    joinedAt: Date.now(),
    swaps: 0,
    itemsListed: 0
  };

  users.push(user);
  localStorage.setItem('sc_users', JSON.stringify(users));

  currentUser = { id: user.id, name: user.name, email: user.email, location: user.location, avatar: null };
  localStorage.setItem('sc_session', JSON.stringify(currentUser));

  updateNavForUser();
  closeModals();
  errorEl.classList.remove('visible');
  document.getElementById('signupForm').reset();
  showToast(`Welcome to SwapCircle, ${user.name.split(' ')[0]}! 🎉`, 'success');
  navigate('marketplace');
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;
  const errorEl = document.getElementById('loginError');

  const users = JSON.parse(localStorage.getItem('sc_users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    errorEl.textContent = 'Invalid email or password';
    errorEl.classList.add('visible');
    return;
  }

  currentUser = { id: user.id, name: user.name, email: user.email, location: user.location, avatar: user.avatar || null };
  localStorage.setItem('sc_session', JSON.stringify(currentUser));

  updateNavForUser();
  closeModals();
  errorEl.classList.remove('visible');
  document.getElementById('loginForm').reset();
  updateNotificationBadge();
  showToast(`Welcome back, ${user.name.split(' ')[0]}! 👋`, 'success');
  navigate('marketplace');
}

function logout() {
  currentUser = null;
  localStorage.removeItem('sc_session');
  updateNavForUser();
  showToast('Logged out successfully', 'info');
  navigate('landing');
}

function updateNavForUser() {
  const guestNav = document.getElementById('navGuest');
  const userNav = document.getElementById('navUser');
  if (currentUser) {
    guestNav.style.display = 'none';
    userNav.style.display = 'flex';
  } else {
    guestNav.style.display = 'flex';
    userNav.style.display = 'none';
  }
}

// ---------- Edit Profile ----------
function openEditProfile() {
  if (!currentUser) return;
  document.getElementById('editName').value = currentUser.name;
  document.getElementById('editLocation').value = currentUser.location || '';
  avatarImageData = currentUser.avatar || null;

  const preview = document.getElementById('avatarPreviewContent');
  if (currentUser.avatar) {
    preview.innerHTML = `<img src="${currentUser.avatar}" alt="Avatar">`;
  } else {
    const initials = currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();
    preview.textContent = initials;
  }
}

function previewAvatar(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (evt) => {
    avatarImageData = evt.target.result;
    const preview = document.getElementById('avatarPreviewContent');
    preview.innerHTML = `<img src="${avatarImageData}" alt="Avatar">`;
  };
  reader.readAsDataURL(file);
}

function handleEditProfile(e) {
  e.preventDefault();
  if (!currentUser) return;

  const name = document.getElementById('editName').value.trim();
  const location = document.getElementById('editLocation').value.trim();

  // Update users array
  const users = JSON.parse(localStorage.getItem('sc_users') || '[]');
  const idx = users.findIndex(u => u.id === currentUser.id);
  if (idx !== -1) {
    users[idx].name = name;
    users[idx].location = location;
    if (avatarImageData) users[idx].avatar = avatarImageData;
    localStorage.setItem('sc_users', JSON.stringify(users));
  }

  // Update session
  currentUser.name = name;
  currentUser.location = location;
  if (avatarImageData) currentUser.avatar = avatarImageData;
  localStorage.setItem('sc_session', JSON.stringify(currentUser));

  closeModals();
  showToast('Profile updated! ✨', 'success');
  renderProfile();
}

// ---------- Items CRUD ----------
function getItems() {
  return JSON.parse(localStorage.getItem('sc_items') || '[]');
}

function saveItems(items) {
  localStorage.setItem('sc_items', JSON.stringify(items));
}

function previewImage(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (evt) => {
    uploadedImageData = evt.target.result;
    const area = document.getElementById('imageUploadArea');
    area.innerHTML = `<img src="${uploadedImageData}" alt="Preview">`;
    area.classList.add('has-image');
  };
  reader.readAsDataURL(file);
}

function handleUpload(e) {
  e.preventDefault();

  if (!currentUser) {
    openModal('login');
    return;
  }

  const title = document.getElementById('itemTitle').value.trim();
  const category = document.getElementById('itemCategory').value;
  const type = document.getElementById('itemType').value;
  const condition = document.getElementById('itemCondition').value;
  const price = parseFloat(document.getElementById('itemPrice').value) || 0;
  const desc = document.getElementById('itemDesc').value.trim();

  const emojiMap = {
    'Clothes': '👕', 'Tools': '🔧', 'Books': '📚',
    'Electronics': '💻', 'Sports': '⚽', 'Other': '📦'
  };

  const item = {
    id: 'item_' + Date.now(),
    title,
    category,
    type,
    condition,
    price,
    description: desc || 'No description provided.',
    image: uploadedImageData,
    emoji: emojiMap[category] || '📦',
    owner: currentUser.id,
    ownerName: currentUser.name,
    location: currentUser.location || 'Unknown',
    lat: null,
    lng: null,
    createdAt: Date.now()
  };

  // Try to get user's geolocation
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        item.lat = pos.coords.latitude;
        item.lng = pos.coords.longitude;
        saveItemAndFinish(item);
      },
      () => {
        // Fallback: generate a semi-random location near NYC for demo
        item.lat = 40.7128 + (Math.random() - 0.5) * 0.1;
        item.lng = -74.0060 + (Math.random() - 0.5) * 0.1;
        saveItemAndFinish(item);
      },
      { timeout: 5000 }
    );
  } else {
    item.lat = 40.7128 + (Math.random() - 0.5) * 0.1;
    item.lng = -74.0060 + (Math.random() - 0.5) * 0.1;
    saveItemAndFinish(item);
  }
}

function saveItemAndFinish(item) {
  const items = getItems();
  items.unshift(item);
  saveItems(items);

  updateUserStats('itemsListed');
  updateHeroStats();

  // Reset form
  document.getElementById('uploadForm').reset();
  uploadedImageData = null;
  const area = document.getElementById('imageUploadArea');
  area.classList.remove('has-image');
  area.innerHTML = `
    <div class="upload-icon">📷</div>
    <div class="upload-text">Click or drag to upload a photo</div>
    <div class="upload-hint">JPG, PNG up to 5MB</div>
    <input type="file" id="itemImage" accept="image/*" onchange="previewImage(event)">
  `;

  showToast('Item published successfully! 🎉', 'success');
  navigate('marketplace');
}

function updateUserStats(field) {
  const users = JSON.parse(localStorage.getItem('sc_users') || '[]');
  const idx = users.findIndex(u => u.id === currentUser.id);
  if (idx !== -1) {
    users[idx][field] = (users[idx][field] || 0) + 1;
    localStorage.setItem('sc_users', JSON.stringify(users));
  }
}

// ---------- Marketplace ----------
function renderMarketplace() {
  const items = getItems();
  const grid = document.getElementById('itemsGrid');
  const search = document.getElementById('searchInput').value.toLowerCase();

  const filtered = items.filter(item => {
    const matchCategory = currentFilter === 'all' || item.category === currentFilter;
    const matchSearch = !search ||
      item.title.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">🔍</div>
        <h3>No items found</h3>
        <p>Try adjusting your filters or upload something!</p>
        <button class="btn btn-primary btn-sm" onclick="navigate('upload')">Upload Item</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="item-card glass" onclick="viewItem('${item.id}')">
      <div class="item-card-img">
        ${item.image
          ? `<img src="${item.image}" alt="${item.title}">`
          : item.emoji
        }
      </div>
      <div class="item-card-body">
        <span class="item-category">${item.category}</span>
        <h3>${item.title}</h3>
        <div class="item-meta">
          <span>📍 ${item.location}</span>
          <span class="item-type-badge badge-${item.type}">${item.type === 'swap' ? '🔄 Swap' : item.type === 'rent' ? '💰 $' + item.price + '/day' : '🤝 Both'}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function setFilter(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderMarketplace();
}

function filterItems() {
  renderMarketplace();
}

// ---------- Item Detail ----------
function viewItem(id) {
  const items = getItems();
  const item = items.find(i => i.id === id);
  if (!item) return;

  const content = document.getElementById('itemDetailContent');
  const timeAgo = getTimeAgo(item.createdAt);

  content.innerHTML = `
    <div class="item-detail-img glass">
      ${item.image
        ? `<img src="${item.image}" alt="${item.title}">`
        : item.emoji
      }
    </div>
    <div class="item-detail-info">
      <h1>${item.title}</h1>
      <div class="item-detail-meta">
        <span class="item-category">${item.category}</span>
        <span class="item-type-badge badge-${item.type}">${item.type === 'swap' ? '🔄 Swap' : item.type === 'rent' ? '💰 Rent' : '🤝 Both'}</span>
      </div>
      <p class="item-description">${item.description}</p>
      <div class="detail-stats">
        <div class="detail-stat">
          <div class="stat-label">Condition</div>
          <div class="stat-value">${item.condition}</div>
        </div>
        <div class="detail-stat">
          <div class="stat-label">Listed by</div>
          <div class="stat-value">${item.ownerName}</div>
        </div>
        <div class="detail-stat">
          <div class="stat-label">Location</div>
          <div class="stat-value">📍 ${item.location}</div>
        </div>
        <div class="detail-stat">
          <div class="stat-label">Listed</div>
          <div class="stat-value">${timeAgo}</div>
        </div>
      </div>
      <div class="item-detail-actions">
        ${item.type !== 'rent' ? `<button class="btn btn-primary" onclick="requestSwap('${item.id}')">🔄 Request Swap</button>` : ''}
        ${item.type !== 'swap' ? `<button class="btn btn-secondary" onclick="requestRent('${item.id}')">💰 Rent ($${item.price}/day)</button>` : ''}
        <button class="btn btn-secondary" onclick="openMessageTo('${item.owner}', '${item.ownerName.replace(/'/g, "\\'")}', '${item.id}')">💬 Message</button>
      </div>
      <div class="map-container" id="leafletMapContainer">
        <div id="leafletMap" style="width:100%;height:250px;"></div>
      </div>
    </div>
  `;

  // Render comments
  renderComments(item.id);

  // Show AI matches for this item
  renderItemMatches(item);

  // Navigate
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-detail').classList.add('active');
  window.location.hash = 'detail';
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Initialize Leaflet map
  setTimeout(() => initItemMap(item), 100);
}

function initItemMap(item) {
  const mapEl = document.getElementById('leafletMap');
  if (!mapEl) return;

  // Destroy old map if exists
  if (leafletMap) {
    leafletMap.remove();
    leafletMap = null;
  }

  const lat = item.lat || 40.7128;
  const lng = item.lng || -74.0060;

  leafletMap = L.map('leafletMap').setView([lat, lng], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(leafletMap);

  // Add marker for this item
  L.marker([lat, lng]).addTo(leafletMap)
    .bindPopup(`<b>${item.title}</b><br>${item.location}`)
    .openPopup();

  // Add markers for nearby items
  const allItems = getItems().filter(i => i.id !== item.id && i.lat && i.lng);
  allItems.forEach(other => {
    const otherMarker = L.marker([other.lat, other.lng], {
      opacity: 0.7
    }).addTo(leafletMap);
    otherMarker.bindPopup(`<b>${other.title}</b><br>${other.location}<br><small>${other.category}</small>`);
  });
}

function requestSwap(itemId) {
  if (!currentUser) { openModal('login'); return; }
  const items = getItems();
  const item = items.find(i => i.id === itemId);
  if (!item) return;

  updateUserStats('swaps');

  // Create notification for item owner
  addNotification({
    type: 'swap_request',
    toUser: item.owner,
    fromUser: currentUser.id,
    fromName: currentUser.name,
    itemId: item.id,
    itemTitle: item.title,
    message: `${currentUser.name} wants to swap for your "${item.title}"!`
  });

  // Create a message
  sendMessage(item.owner, item.ownerName, `Hey! I'd love to swap for your "${item.title}". Are you interested?`, itemId);

  showToast('Swap request sent! The owner will be notified. 🔄', 'success');
}

function requestRent(itemId) {
  if (!currentUser) { openModal('login'); return; }
  const items = getItems();
  const item = items.find(i => i.id === itemId);
  if (!item) return;

  // Create notification for item owner
  addNotification({
    type: 'rent_request',
    toUser: item.owner,
    fromUser: currentUser.id,
    fromName: currentUser.name,
    itemId: item.id,
    itemTitle: item.title,
    message: `${currentUser.name} wants to rent your "${item.title}" ($${item.price}/day)!`
  });

  sendMessage(item.owner, item.ownerName, `Hi! I'd like to rent your "${item.title}" at $${item.price}/day. When would it be available?`, itemId);

  showToast('Rental request sent! Check your messages for confirmation. 💰', 'success');
}

// ---------- Comments ----------
function getComments() {
  return JSON.parse(localStorage.getItem('sc_comments') || '[]');
}

function saveComments(comments) {
  localStorage.setItem('sc_comments', JSON.stringify(comments));
}

function renderComments(itemId) {
  const container = document.getElementById('itemComments');
  const comments = getComments().filter(c => c.itemId === itemId).sort((a, b) => b.timestamp - a.timestamp);

  const commentForm = currentUser ? `
    <form class="comment-form" onsubmit="addComment(event, '${itemId}')">
      <div class="comment-input-wrap">
        <div class="comment-avatar-small">${currentUser.avatar ? `<img src="${currentUser.avatar}">` : currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase()}</div>
        <input type="text" id="commentInput" placeholder="Add a comment..." required>
        <button type="submit" class="btn btn-primary btn-sm">Post</button>
      </div>
    </form>
  ` : '<p class="comment-login-hint">🔒 <a onclick="openModal(\'login\')">Log in</a> to leave a comment</p>';

  container.innerHTML = `
    <div class="comments-wrap">
      <h3>💬 Comments (${comments.length})</h3>
      ${commentForm}
      <div class="comments-list">
        ${comments.length > 0 ? comments.map(c => `
          <div class="comment-item">
            <div class="comment-avatar-small">${c.userName.split(' ').map(n => n[0]).join('').toUpperCase()}</div>
            <div class="comment-body">
              <div class="comment-header">
                <strong>${c.userName}</strong>
                <span class="comment-time">${getTimeAgo(c.timestamp)}</span>
              </div>
              <p>${c.text}</p>
            </div>
          </div>
        `).join('') : '<p class="no-comments">No comments yet. Be the first to comment!</p>'}
      </div>
    </div>
  `;
}

function addComment(e, itemId) {
  e.preventDefault();
  if (!currentUser) return;

  const input = document.getElementById('commentInput');
  const text = input.value.trim();
  if (!text) return;

  const comments = getComments();
  comments.push({
    id: 'comment_' + Date.now(),
    itemId,
    userId: currentUser.id,
    userName: currentUser.name,
    text,
    timestamp: Date.now()
  });
  saveComments(comments);

  // Notify item owner
  const items = getItems();
  const item = items.find(i => i.id === itemId);
  if (item && item.owner !== currentUser.id) {
    addNotification({
      type: 'comment',
      toUser: item.owner,
      fromUser: currentUser.id,
      fromName: currentUser.name,
      itemId,
      itemTitle: item.title,
      message: `${currentUser.name} commented on your "${item.title}": "${text.substring(0, 50)}..."`
    });
  }

  renderComments(itemId);
  showToast('Comment posted! 💬', 'success');
}

// ---------- Notifications ----------
function getNotifications() {
  return JSON.parse(localStorage.getItem('sc_notifications') || '[]');
}

function saveNotifications(notifs) {
  localStorage.setItem('sc_notifications', JSON.stringify(notifs));
}

function addNotification({ type, toUser, fromUser, fromName, itemId, itemTitle, message }) {
  const notifs = getNotifications();
  notifs.unshift({
    id: 'notif_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    type,
    toUser,
    fromUser,
    fromName,
    itemId,
    itemTitle,
    message,
    read: false,
    timestamp: Date.now()
  });
  saveNotifications(notifs);
}

function updateNotificationBadge() {
  if (!currentUser) return;
  const notifs = getNotifications().filter(n => n.toUser === currentUser.id && !n.read);
  const badge = document.getElementById('notifBadge');
  if (badge) {
    if (notifs.length > 0) {
      badge.style.display = 'flex';
      badge.textContent = notifs.length > 9 ? '9+' : notifs.length;
    } else {
      badge.style.display = 'none';
    }
  }
}

function toggleNotifDropdown(e) {
  e.stopPropagation();
  const dropdown = document.getElementById('notifDropdown');
  dropdown.classList.toggle('show');
  if (dropdown.classList.contains('show')) {
    renderNotifList();
  }
}

// Close dropdown when clicking elsewhere
document.addEventListener('click', () => {
  const dd = document.getElementById('notifDropdown');
  if (dd) dd.classList.remove('show');
});

function renderNotifList() {
  if (!currentUser) return;
  const notifs = getNotifications().filter(n => n.toUser === currentUser.id).slice(0, 20);
  const container = document.getElementById('notifList');

  if (notifs.length === 0) {
    container.innerHTML = '<div class="notif-empty">No notifications yet</div>';
    return;
  }

  const iconMap = {
    swap_request: '🔄',
    rent_request: '💰',
    message: '💬',
    comment: '💬'
  };

  container.innerHTML = notifs.map(n => `
    <div class="notif-item ${n.read ? '' : 'unread'}" onclick="handleNotifClick('${n.id}', '${n.itemId || ''}')">
      <span class="notif-type-icon">${iconMap[n.type] || '🔔'}</span>
      <div class="notif-content">
        <p>${n.message}</p>
        <span class="notif-time">${getTimeAgo(n.timestamp)}</span>
      </div>
    </div>
  `).join('');
}

function handleNotifClick(notifId, itemId) {
  // Mark as read
  const notifs = getNotifications();
  const n = notifs.find(x => x.id === notifId);
  if (n) {
    n.read = true;
    saveNotifications(notifs);
    updateNotificationBadge();
  }

  // Navigate to relevant page
  const dd = document.getElementById('notifDropdown');
  dd.classList.remove('show');

  if (itemId) {
    viewItem(itemId);
  }
}

function markAllRead() {
  if (!currentUser) return;
  const notifs = getNotifications();
  notifs.forEach(n => {
    if (n.toUser === currentUser.id) n.read = true;
  });
  saveNotifications(notifs);
  updateNotificationBadge();
  renderNotifList();
  showToast('All notifications marked as read', 'info');
}

// ---------- Messaging ----------
function getMessages() {
  return JSON.parse(localStorage.getItem('sc_messages') || '[]');
}

function saveMessages(msgs) {
  localStorage.setItem('sc_messages', JSON.stringify(msgs));
}

function getConversationId(userId1, userId2) {
  return [userId1, userId2].sort().join('_');
}

function sendMessage(toUserId, toUserName, text, relatedItemId) {
  if (!currentUser) return;

  const messages = getMessages();
  const convId = getConversationId(currentUser.id, toUserId);

  messages.push({
    id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    conversationId: convId,
    from: currentUser.id,
    fromName: currentUser.name,
    to: toUserId,
    toName: toUserName,
    text,
    relatedItemId: relatedItemId || null,
    timestamp: Date.now()
  });

  saveMessages(messages);

  // Notification
  addNotification({
    type: 'message',
    toUser: toUserId,
    fromUser: currentUser.id,
    fromName: currentUser.name,
    itemId: relatedItemId || '',
    itemTitle: '',
    message: `New message from ${currentUser.name}: "${text.substring(0, 60)}${text.length > 60 ? '...' : ''}"`
  });
}

function openMessageTo(toUserId, toUserName, relatedItemId) {
  if (!currentUser) { openModal('login'); return; }
  if (toUserId === currentUser.id) {
    showToast('You can\'t message yourself!', 'info');
    return;
  }

  activeConversation = {
    otherUserId: toUserId,
    otherUserName: toUserName,
    convId: getConversationId(currentUser.id, toUserId)
  };

  navigate('messages');
  setTimeout(() => renderChatView(), 100);
}

function renderMessages() {
  if (!currentUser) return;

  const messages = getMessages();
  const convList = document.getElementById('conversationsList');

  // Group by conversation
  const convMap = {};
  messages.forEach(m => {
    if (m.from !== currentUser.id && m.to !== currentUser.id) return;
    if (!convMap[m.conversationId]) {
      convMap[m.conversationId] = {
        convId: m.conversationId,
        otherUserId: m.from === currentUser.id ? m.to : m.from,
        otherUserName: m.from === currentUser.id ? m.toName : m.fromName,
        lastMessage: m,
        messages: []
      };
    }
    convMap[m.conversationId].messages.push(m);
    if (m.timestamp > convMap[m.conversationId].lastMessage.timestamp) {
      convMap[m.conversationId].lastMessage = m;
    }
  });

  const conversations = Object.values(convMap).sort((a, b) => b.lastMessage.timestamp - a.lastMessage.timestamp);

  if (conversations.length === 0) {
    convList.innerHTML = `
      <div class="conv-empty">
        <p>No conversations yet</p>
        <p style="font-size:0.8rem;color:var(--text-muted);">Browse the marketplace and message sellers!</p>
      </div>
    `;
    return;
  }

  convList.innerHTML = conversations.map(c => {
    const initials = c.otherUserName.split(' ').map(n => n[0]).join('').toUpperCase();
    const lastMsg = c.lastMessage;
    const isActive = activeConversation && activeConversation.convId === c.convId;

    return `
      <div class="conv-item ${isActive ? 'active' : ''}" onclick="openConversation('${c.otherUserId}', '${c.otherUserName.replace(/'/g, "\\'")}')">
        <div class="conv-avatar">${initials}</div>
        <div class="conv-info">
          <div class="conv-name">${c.otherUserName}</div>
          <div class="conv-preview">${lastMsg.text.substring(0, 40)}${lastMsg.text.length > 40 ? '...' : ''}</div>
        </div>
        <div class="conv-time">${getTimeAgo(lastMsg.timestamp)}</div>
      </div>
    `;
  }).join('');

  // If activeConversation is set, render chat
  if (activeConversation) {
    renderChatView();
  }
}

function openConversation(userId, userName) {
  activeConversation = {
    otherUserId: userId,
    otherUserName: userName,
    convId: getConversationId(currentUser.id, userId)
  };
  renderMessages();
}

function renderChatView() {
  if (!activeConversation || !currentUser) return;

  const chatArea = document.getElementById('chatArea');
  const messages = getMessages().filter(m => m.conversationId === activeConversation.convId)
    .sort((a, b) => a.timestamp - b.timestamp);

  const initials = activeConversation.otherUserName.split(' ').map(n => n[0]).join('').toUpperCase();

  chatArea.innerHTML = `
    <div class="chat-header">
      <div class="conv-avatar">${initials}</div>
      <h4>${activeConversation.otherUserName}</h4>
    </div>
    <div class="chat-messages" id="chatMessages">
      ${messages.map(m => `
        <div class="chat-bubble ${m.from === currentUser.id ? 'sent' : 'received'}">
          <p>${m.text}</p>
          <span class="chat-time">${getTimeAgo(m.timestamp)}</span>
        </div>
      `).join('')}
    </div>
    <form class="chat-input-area" onsubmit="sendChatMessage(event)">
      <input type="text" id="chatInput" placeholder="Type a message..." required>
      <button type="submit" class="btn btn-primary btn-sm">Send</button>
    </form>
  `;

  // Scroll to bottom
  const chatMsgs = document.getElementById('chatMessages');
  if (chatMsgs) chatMsgs.scrollTop = chatMsgs.scrollHeight;
}

function sendChatMessage(e) {
  e.preventDefault();
  if (!currentUser || !activeConversation) return;

  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;

  sendMessage(activeConversation.otherUserId, activeConversation.otherUserName, text, null);
  renderChatView();
  renderMessages();
}

// ---------- AI Matches ----------
function generateMatches() {
  const items = getItems();
  const container = document.getElementById('matchesContainer');

  if (items.length < 2) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🤖</div>
        <h3>Not enough items for matching</h3>
        <p>Upload items or wait for more community listings</p>
      </div>
    `;
    return;
  }

  const shuffled = [...items].sort(() => Math.random() - 0.5);
  const matches = [];

  for (let i = 0; i < Math.min(shuffled.length, 8); i++) {
    const item = shuffled[i];
    const score = Math.floor(Math.random() * 30 + 70);
    const reasons = [
      `Same category as your interests`,
      `Located near you`,
      `Matches your swap preferences`,
      `Popular in your area`,
      `Trending item this week`,
      `Similar to items you've viewed`
    ];
    matches.push({
      ...item,
      matchScore: score,
      matchReason: reasons[Math.floor(Math.random() * reasons.length)]
    });
  }

  matches.sort((a, b) => b.matchScore - a.matchScore);

  container.innerHTML = matches.map(m => `
    <div class="match-card glass" onclick="viewItem('${m.id}')">
      <div class="match-card-img">
        ${m.image ? `<img src="${m.image}" alt="${m.title}">` : m.emoji}
      </div>
      <div class="match-card-info">
        <h4>${m.title}</h4>
        <p>📍 ${m.location} · ${m.matchReason}</p>
      </div>
      <span class="match-score">${m.matchScore}% match</span>
    </div>
  `).join('');
}

function renderItemMatches(currentItem) {
  const items = getItems().filter(i => i.id !== currentItem.id);
  const container = document.getElementById('itemMatches');

  const matches = items
    .map(item => {
      let score = Math.floor(Math.random() * 20 + 60);
      if (item.category === currentItem.category) score += 20;
      if (item.location === currentItem.location) score += 10;
      return { ...item, matchScore: Math.min(score, 99) };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 4);

  if (matches.length === 0) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    <h2>🤖 Similar Items You Might Like</h2>
    <p class="section-desc">AI-powered recommendations based on this item</p>
    ${matches.map(m => `
      <div class="match-card glass" onclick="viewItem('${m.id}')">
        <div class="match-card-img">
          ${m.image ? `<img src="${m.image}" alt="${m.title}">` : m.emoji}
        </div>
        <div class="match-card-info">
          <h4>${m.title}</h4>
          <p>📍 ${m.location} · ${m.category}</p>
        </div>
        <span class="match-score">${m.matchScore}%</span>
      </div>
    `).join('')}
  `;
}

// ---------- Impact Page ----------
function renderImpact() {
  const items = getItems();
  const totalItems = items.length;
  const co2 = Math.round(totalItems * 4.2);
  const water = totalItems * 320;
  const score = Math.min(totalItems * 12 + 150, 9999);

  // Animated count-up
  animateCount('impactItems', totalItems);
  animateCount('impactCO2', co2, ' kg');
  animateCount('impactWater', water, ' L');
  animateCount('impactScore', score);

  // Show/hide story form
  const storyForm = document.getElementById('addStoryForm');
  if (storyForm) {
    storyForm.style.display = currentUser ? 'block' : 'none';
  }

  // Render stories (demo + user)
  renderStories();
}

function renderStories() {
  const container = document.getElementById('storiesContainer');
  const userStories = JSON.parse(localStorage.getItem('sc_user_stories') || '[]');

  const allStories = [
    ...userStories.map(s => ({
      avatar: s.userName.split(' ').map(n => n[0]).join('').toUpperCase(),
      name: s.userName,
      text: s.text,
      time: getTimeAgo(s.timestamp),
      isUser: true,
      avatarImg: s.userAvatar || null
    })),
    ...DEMO_STORIES.map(s => ({ ...s, isUser: false, avatarImg: null }))
  ];

  container.innerHTML = allStories.map(s => `
    <div class="story-card glass">
      <div class="story-avatar">${s.avatarImg ? `<img src="${s.avatarImg}" alt="${s.name}">` : s.avatar}</div>
      <div class="story-content">
        <h4>${s.name} ${s.isUser ? '<span class="story-user-badge">You</span>' : ''}</h4>
        <p>${s.text}</p>
        <span class="story-time">${s.time}</span>
      </div>
    </div>
  `).join('');
}

function addUserStory(e) {
  e.preventDefault();
  if (!currentUser) return;

  const textEl = document.getElementById('storyText');
  const text = textEl.value.trim();
  if (!text) return;

  const stories = JSON.parse(localStorage.getItem('sc_user_stories') || '[]');
  stories.unshift({
    id: 'story_' + Date.now(),
    userId: currentUser.id,
    userName: currentUser.name,
    userAvatar: currentUser.avatar || null,
    text,
    timestamp: Date.now()
  });
  localStorage.setItem('sc_user_stories', JSON.stringify(stories));

  textEl.value = '';
  renderStories();
  showToast('Your impact story has been shared! 🌱', 'success');
}

function animateCount(elementId, target, suffix = '') {
  const el = document.getElementById(elementId);
  if (!el) return;
  const duration = 1500;
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (target - start) * eased);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ---------- Profile Page ----------
function renderProfile() {
  if (!currentUser) return;

  const users = JSON.parse(localStorage.getItem('sc_users') || '[]');
  const user = users.find(u => u.id === currentUser.id) || currentUser;
  const items = getItems().filter(i => i.owner === currentUser.id);
  const initials = currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();

  const avatarHtml = currentUser.avatar
    ? `<img src="${currentUser.avatar}" alt="Avatar" class="profile-avatar-img">`
    : initials;

  const container = document.getElementById('profileContent');
  container.innerHTML = `
    <div class="profile-header">
      <div class="profile-avatar">${avatarHtml}</div>
      <div class="profile-info">
        <h1>${currentUser.name}</h1>
        <p>📍 ${currentUser.location || 'No location set'} · 📧 ${currentUser.email}</p>
        <div class="profile-stats">
          <span class="pstat"><strong>${items.length}</strong> items listed</span>
          <span class="pstat"><strong>${user.swaps || 0}</strong> swaps made</span>
          <span class="pstat"><strong>${getTimeAgo(user.joinedAt || Date.now())}</strong> member</span>
        </div>
      </div>
    </div>

    <div class="profile-section">
      <div class="section-header">
        <h2>My Listed Items</h2>
        <button class="btn btn-primary btn-sm" onclick="navigate('upload')">+ Upload New</button>
      </div>
      ${items.length > 0
        ? `<div class="items-grid">${items.map(item => `
            <div class="item-card glass" onclick="viewItem('${item.id}')">
              <div class="item-card-img">
                ${item.image ? `<img src="${item.image}" alt="${item.title}">` : item.emoji}
              </div>
              <div class="item-card-body">
                <span class="item-category">${item.category}</span>
                <h3>${item.title}</h3>
                <div class="item-meta">
                  <span>${item.condition}</span>
                  <button class="btn btn-danger btn-sm" onclick="event.stopPropagation();deleteItem('${item.id}')">Delete</button>
                </div>
              </div>
            </div>
          `).join('')}</div>`
        : `<div class="empty-state">
            <div class="empty-icon">📦</div>
            <h3>No items yet</h3>
            <p>Upload your first item to start swapping!</p>
            <button class="btn btn-primary btn-sm" onclick="navigate('upload')">Upload Item</button>
          </div>`
      }
    </div>

    <div class="profile-section">
      <h2>⚙️ Account</h2>
      <div style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap;">
        <button class="btn btn-secondary btn-sm" onclick="openModal('editProfile')">✏️ Edit Profile</button>
        <button class="btn btn-danger btn-sm" onclick="deleteAccount()">Delete Account</button>
      </div>
    </div>
  `;
}

function deleteItem(id) {
  const items = getItems().filter(i => i.id !== id);
  saveItems(items);
  showToast('Item removed', 'info');
  renderProfile();
  updateHeroStats();
}

function deleteAccount() {
  if (!confirm('Are you sure you want to delete your account? This cannot be undone.')) return;

  const users = JSON.parse(localStorage.getItem('sc_users') || '[]');
  const filtered = users.filter(u => u.id !== currentUser.id);
  localStorage.setItem('sc_users', JSON.stringify(filtered));

  const items = getItems().filter(i => i.owner !== currentUser.id);
  saveItems(items);

  logout();
  showToast('Account deleted', 'info');
}

// ---------- Toast ----------
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ---------- Helpers ----------
function getTimeAgo(timestamp) {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 30) return `${days}d ago`;
  return `${Math.floor(days / 30)} months ago`;
}

function toggleMobileNav() {
  const activeNav = currentUser
    ? document.getElementById('navUser')
    : document.getElementById('navGuest');
  activeNav.classList.toggle('mobile-open');
}

// ---------- Hash Navigation ----------
window.addEventListener('hashchange', () => {
  const page = window.location.hash.slice(1);
  if (page && page !== 'detail') {
    navigate(page);
  }
});
