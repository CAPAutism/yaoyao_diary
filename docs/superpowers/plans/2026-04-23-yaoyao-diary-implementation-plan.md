# 瑶瑶的日志 - Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a mobile diary app prototype with 4 screens (Home, Add, Calendar, Profile) using HTML/CSS/JS + LocalStorage.

**Architecture:** Single-page app with screen navigation via CSS class toggling. Data persisted in LocalStorage. Pure vanilla JS, no frameworks.

**Tech Stack:** HTML5, CSS3, Vanilla JavaScript, LocalStorage, Capacitor (for packaging)

---

## File Structure

```
yaoyao-diary/
├── index.html              # Main entry point
├── css/
│   ├── reset.css           # CSS reset (minimal)
│   ├── variables.css       # CSS custom properties (colors, spacing)
│   └── app.css             # Main styles
├── js/
│   ├── app.js              # Main app logic, screen navigation
│   ├── data.js             # LocalStorage CRUD operations
│   └── screens/
│       ├── home.js         # Home screen logic
│       ├── add.js          # Add entry form logic
│       ├── calendar.js     # Calendar logic
│       └── profile.js      # Profile screen
└── capacitor.config.js     # Capacitor configuration
```

---

## Task 1: Project Setup - File Structure & CSS Reset

**Files:**
- Create: `yaoyao-diary/css/reset.css`
- Create: `yaoyao-diary/css/variables.css`
- Create: `yaoyao-diary/index.html`

- [ ] **Step 1: Create CSS reset**

Create `yaoyao-diary/css/reset.css`:
```css
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
  -webkit-text-size-adjust: 100%;
  -webkit-tap-highlight-color: transparent;
}

button {
  font: inherit;
  cursor: pointer;
  border: none;
  background: none;
}

input, textarea {
  font: inherit;
  border: none;
  outline: none;
}

img, video {
  max-width: 100%;
  display: block;
}
```

- [ ] **Step 2: Create CSS variables**

Create `yaoyao-diary/css/variables.css`:
```css
:root {
  /* Colors */
  --bg: #ffffff;
  --bg-secondary: #f5f5f7;
  --text-primary: #1d1d1f;
  --text-secondary: #6e6e73;
  --text-tertiary: #86868b;
  --accent: #0066cc;
  --accent-hover: #0077ed;
  --border: #d2d2d7;
  --border-light: #e8e8ed;
  --food-accent: #ff6b35;
  --scenery-accent: #34c759;
  --daily-accent: #af52de;

  /* Spacing */
  --page-padding: 28px;
  --gap-sm: 8px;
  --gap-md: 12px;
  --gap-lg: 16px;
  --gap-xl: 24px;
  --gap-xxl: 28px;

  /* Radius */
  --radius-sm: 12px;
  --radius-md: 14px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 2px 8px rgba(0,0,0,0.04);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.06);
  --shadow-lg: 0 8px 24px rgba(0,0,0,0.08);

  /* Typography */
  --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif;
  --font-size-xs: 11px;
  --font-size-sm: 12px;
  --font-size-base: 14px;
  --font-size-md: 16px;
  --font-size-lg: 18px;
  --font-size-xl: 19px;
  --font-size-2xl: 22px;
  --font-size-3xl: 28px;
  --font-size-4xl: 34px;

  /* Layout */
  --phone-width: 375px;
  --phone-height: 812px;
  --status-bar-height: 47px;
  --bottom-nav-height: 83px;
}
```

- [ ] **Step 3: Create HTML shell**

Create `yaoyao-diary/index.html`:
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>瑶瑶的日志</title>
  <link rel="stylesheet" href="css/reset.css">
  <link rel="stylesheet" href="css/variables.css">
  <link rel="stylesheet" href="css/app.css">
</head>
<body>
  <div class="phone-frame">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">📶 📡 🔋</div>
    </div>

    <!-- Screens will be inserted here -->

    <nav class="bottom-nav">
      <div class="nav-item active" data-screen="home">
        <span class="nav-icon">🏠</span>
        <span class="nav-label">首页</span>
      </div>
      <div class="nav-item" data-screen="calendar">
        <span class="nav-icon">📅</span>
        <span class="nav-label">日历</span>
      </div>
      <div class="nav-item" data-screen="add">
        <span class="nav-icon">➕</span>
        <span class="nav-label">添加</span>
      </div>
      <div class="nav-item" data-screen="profile">
        <span class="nav-icon">👤</span>
        <span class="nav-label">我的</span>
      </div>
    </nav>
  </div>

  <script src="js/data.js"></script>
  <script src="js/screens/home.js"></script>
  <script src="js/screens/add.js"></script>
  <script src="js/screens/calendar.js"></script>
  <script src="js/screens/profile.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
```

- [ ] **Step 4: Create basic app.css shell**

Create `yaoyao-diary/css/app.css`:
```css
body {
  font-family: var(--font-family);
  background: #f5f5f7;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: 40px 0;
}

.phone-frame {
  width: var(--phone-width);
  height: var(--phone-height);
  background: var(--bg);
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  border-radius: 40px;
}

.status-bar {
  height: var(--status-bar-height);
  padding: 14px var(--page-padding) 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: var(--font-size-sm);
  font-weight: 600;
}

.status-icons {
  display: flex;
  gap: 4px;
}

.screen {
  display: none;
  width: 100%;
  height: calc(100% - var(--status-bar-height) - var(--bottom-nav-height));
  position: absolute;
  top: var(--status-bar-height);
  left: 0;
  flex-direction: column;
  overflow: hidden;
}

.screen.active {
  display: flex;
}

.bottom-nav {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: var(--bottom-nav-height);
  background: var(--bg);
  border-top: 1px solid var(--border-light);
  display: flex;
  justify-content: space-around;
  align-items: flex-start;
  padding-top: 8px;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 20px;
  border-radius: var(--radius-md);
  color: var(--text-tertiary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.nav-item:hover {
  background: var(--bg-secondary);
}

.nav-item.active {
  color: var(--accent);
}

.nav-icon {
  font-size: 24px;
}

.nav-label {
  font-size: 10px;
  font-weight: 500;
}
```

- [ ] **Step 5: Commit**

```bash
cd yaoyao-diary
git init
git add .
git commit -m "feat: project setup with file structure and CSS foundation"
```

---

## Task 2: Data Layer - LocalStorage CRUD

**Files:**
- Create: `yaoyao-diary/js/data.js`

- [ ] **Step 1: Write tests for data layer**

Create `yaoyao-diary/js/data.js`:
```javascript
// Entry data model:
// {
//   id: string,
//   type: 'food' | 'scenery' | 'daily' | 'vlog',
//   title: string,
//   description: string,
//   location: string,
//   amount: number | null,
//   photos: string[],
//   createdAt: ISO string,
//   updatedAt: ISO string
// }

const STORAGE_KEY = 'yaoyao_diary_entries';

/**
 * Generate unique ID
 * @returns {string}
 */
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

/**
 * Get all entries from storage
 * @returns {Entry[]}
 */
export function getAllEntries() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

/**
 * Get entries filtered by type
 * @param {string} type - 'food' | 'scenery' | 'daily' | 'vlog' | null (all)
 * @returns {Entry[]}
 */
export function getEntriesByType(type) {
  const entries = getAllEntries();
  if (!type) return entries;
  return entries.filter(e => e.type === type);
}

/**
 * Get entries for a specific date
 * @param {number} year
 * @param {number} month - 0-indexed
 * @param {number} day
 * @returns {Entry[]}
 */
export function getEntriesByDate(year, month, day) {
  const entries = getAllEntries();
  return entries.filter(e => {
    const date = new Date(e.createdAt);
    return date.getFullYear() === year &&
           date.getMonth() === month &&
           date.getDate() === day;
  });
}

/**
 * Get entries for a specific month
 * @param {number} year
 * @param {number} month - 0-indexed
 * @returns {Entry[]}
 */
export function getEntriesByMonth(year, month) {
  const entries = getAllEntries();
  return entries.filter(e => {
    const date = new Date(e.createdAt);
    return date.getFullYear() === year && date.getMonth() === month;
  });
}

/**
 * Get entry by ID
 * @param {string} id
 * @returns {Entry | null}
 */
export function getEntryById(id) {
  const entries = getAllEntries();
  return entries.find(e => e.id === id) || null;
}

/**
 * Create new entry
 * @param {Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>} data
 * @returns {Entry}
 */
export function createEntry(data) {
  const entries = getAllEntries();
  const now = new Date().toISOString();
  const entry = {
    ...data,
    id: generateId(),
    createdAt: now,
    updatedAt: now
  };
  entries.unshift(entry); // Add to beginning
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  return entry;
}

/**
 * Update existing entry
 * @param {string} id
 * @param {Partial<Entry>} data
 * @returns {Entry | null}
 */
export function updateEntry(id, data) {
  const entries = getAllEntries();
  const index = entries.findIndex(e => e.id === id);
  if (index === -1) return null;

  entries[index] = {
    ...entries[index],
    ...data,
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  return entries[index];
}

/**
 * Delete entry by ID
 * @param {string} id
 * @returns {boolean}
 */
export function deleteEntry(id) {
  const entries = getAllEntries();
  const filtered = entries.filter(e => e.id !== id);
  if (filtered.length === entries.length) return false;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
}

/**
 * Get entry count by type
 * @returns {{ food: number, scenery: number, daily: number, vlog: number }}
 */
export function getEntryCountByType() {
  const entries = getAllEntries();
  return {
    food: entries.filter(e => e.type === 'food').length,
    scenery: entries.filter(e => e.type === 'scenery').length,
    daily: entries.filter(e => e.type === 'daily').length,
    vlog: entries.filter(e => e.type === 'vlog').length
  };
}

/**
 * Seed sample data for testing
 */
export function seedSampleData() {
  if (getAllEntries().length > 0) return;

  const sampleEntries = [
    {
      id: generateId(),
      type: 'food',
      title: '周末早午餐',
      description: '咖啡店的班戴戴面，超级推荐！',
      location: '上海市静安区',
      amount: 68,
      photos: ['🍝', '☕', '🥐'],
      createdAt: new Date(2024, 3, 15, 10, 30).toISOString(),
      updatedAt: new Date(2024, 3, 15, 10, 30).toISOString()
    },
    {
      id: generateId(),
      type: 'scenery',
      title: '外滩日落',
      description: '终于等到一个好天气，去看了外滩日落',
      location: '上海市外滩',
      amount: null,
      photos: ['🌅', '🏛️'],
      createdAt: new Date(2024, 3, 15, 16, 20).toISOString(),
      updatedAt: new Date(2024, 3, 15, 16, 20).toISOString()
    },
    {
      id: generateId(),
      type: 'daily',
      title: '猫咪日记',
      description: '团子今天学会了握手',
      location: '家里',
      amount: null,
      photos: ['🐱'],
      createdAt: new Date(2024, 3, 20, 14, 0).toISOString(),
      updatedAt: new Date(2024, 3, 20, 14, 0).toISOString()
    },
    {
      id: generateId(),
      type: 'food',
      title: '生日蛋糕',
      description: '给自己买的生日蛋糕',
      location: '上海市徐汇区',
      amount: 188,
      photos: ['🎂'],
      createdAt: new Date(2024, 3, 22, 18, 30).toISOString(),
      updatedAt: new Date(2024, 3, 22, 18, 30).toISOString()
    }
  ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleEntries));
}
```

- [ ] **Step 2: Commit**

```bash
git add js/data.js
git commit -m "feat: add LocalStorage data layer with CRUD operations"
```

---

## Task 3: App Shell - Navigation & Screen Management

**Files:**
- Modify: `yaoyao-diary/js/app.js`

- [ ] **Step 1: Write app.js - screen navigation**

Create `yaoyao-diary/js/app.js`:
```javascript
import { seedSampleData } from './data.js';

// State
let currentScreen = 'home';
let currentMonth = new Date();

// DOM Elements
const screens = {
  home: document.getElementById('screen-home'),
  add: document.getElementById('screen-add'),
  calendar: document.getElementById('screen-calendar'),
  dayDetail: document.getElementById('screen-day-detail'),
  profile: document.getElementById('screen-profile')
};

/**
 * Navigate to a specific screen
 * @param {string} screenName
 */
export function navigateTo(screenName) {
  // Update current screen state
  currentScreen = screenName;

  // Hide all screens
  Object.values(screens).forEach(screen => {
    if (screen) screen.classList.remove('active');
  });

  // Show target screen
  const targetScreen = screens[screenName];
  if (targetScreen) {
    targetScreen.classList.add('active');
  }

  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(item => {
    if (item.dataset.screen === screenName) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Trigger screen-specific init
  if (screenName === 'calendar') {
    window.calendarInit && window.calendarInit();
  } else if (screenName === 'home') {
    window.homeInit && window.homeInit();
  } else if (screenName === 'profile') {
    window.profileInit && window.profileInit();
  }
}

/**
 * Get current screen name
 * @returns {string}
 */
export function getCurrentScreen() {
  return currentScreen;
}

/**
 * Get current month for calendar
 * @returns {Date}
 */
export function getCurrentMonth() {
  return currentMonth;
}

/**
 * Set current month
 * @param {Date} date
 */
export function setCurrentMonth(date) {
  currentMonth = date;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Seed sample data for demo
  seedSampleData();

  // Setup nav click handlers
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const screen = item.dataset.screen;
      if (screen) {
        navigateTo(screen);
      }
    });
  });

  // Initial navigation to home
  navigateTo('home');
});
```

- [ ] **Step 2: Update HTML with screen containers**

Modify `yaoyao-diary/index.html` to add screen containers inside `.phone-frame`:
```html
    <!-- Add before bottom-nav -->
    <div id="screen-home" class="screen active">
      <div class="screen-content"></div>
    </div>
    <div id="screen-add" class="screen">
      <div class="screen-content"></div>
    </div>
    <div id="screen-calendar" class="screen">
      <div class="screen-content"></div>
    </div>
    <div id="screen-day-detail" class="screen">
      <div class="screen-content"></div>
    </div>
    <div id="screen-profile" class="screen">
      <div class="screen-content"></div>
    </div>
```

- [ ] **Step 3: Add screen content styles to app.css**

Add to `yaoyao-diary/css/app.css`:
```css
.screen-content {
  flex: 1;
  overflow-y: auto;
  padding: 0 var(--page-padding);
}
```

- [ ] **Step 4: Commit**

```bash
git add js/app.js css/app.css index.html
git commit -m "feat: add screen navigation shell"
```

---

## Task 4: Home Screen

**Files:**
- Create: `yaoyao-diary/js/screens/home.js`
- Modify: `yaoyao-diary/css/app.css`

- [ ] **Step 1: Add home screen styles**

Add to `yaoyao-diary/css/app.css`:
```css
/* Home Screen */
.home-title {
  padding: 32px 0 28px;
}

.home-title h1 {
  font-size: var(--font-size-4xl);
  font-weight: 700;
  letter-spacing: -0.5px;
  color: var(--text-primary);
}

.home-title p {
  font-size: var(--font-size-md);
  color: var(--text-tertiary);
  margin-top: 6px;
  font-weight: 400;
}

/* Filter Row */
.filter-row {
  display: flex;
  gap: var(--gap-sm);
  margin-bottom: var(--gap-xxl);
}

.filter-chip {
  padding: 10px 18px;
  border-radius: var(--radius-full);
  font-size: var(--font-size-base);
  font-weight: 500;
  background: var(--bg-secondary);
  color: var(--text-secondary);
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

.filter-chip:hover {
  background: #e8e8ed;
}

.filter-chip.active {
  background: var(--text-primary);
  color: white;
}

/* Entry Card */
.entry-card {
  padding: var(--gap-xl) 0;
  border-bottom: 1px solid var(--border-light);
}

.entry-card:last-child {
  border-bottom: none;
}

.entry-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--gap-md);
}

.entry-type-tag {
  font-size: var(--font-size-sm);
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 18px;
  background: #fff0e6;
  color: var(--food-accent);
}

.entry-type-tag.scenery {
  background: #e6f9ed;
  color: var(--scenery-accent);
}

.entry-type-tag.daily,
.entry-type-tag.vlog {
  background: #f5e6ff;
  color: var(--daily-accent);
}

.entry-time {
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
}

.entry-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
  letter-spacing: -0.2px;
}

.entry-desc {
  font-size: var(--font-size-base);
  color: var(--text-secondary);
  line-height: 1.5;
}

.entry-info {
  display: flex;
  gap: var(--gap-xl);
  margin-top: var(--gap-md);
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
}

.entry-info span {
  display: flex;
  align-items: center;
  gap: 5px;
}

.entry-amount {
  color: var(--food-accent);
  font-weight: 600;
}

.entry-photos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--gap-sm);
  margin-top: var(--gap-lg);
}

.entry-photo {
  aspect-ratio: 1;
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
}

.entry-card-empty {
  text-align: center;
  padding: 60px 0;
  color: var(--text-tertiary);
  font-size: var(--font-size-md);
}
```

- [ ] **Step 2: Write home screen logic**

Create `yaoyao-diary/js/screens/home.js`:
```javascript
import { getEntriesByType, getAllEntries } from '../data.js';
import { navigateTo } from '../app.js';

// State
let currentFilter = null; // null = all

// DOM cache
let homeContent = null;
let filterRow = null;

/**
 * Get type display name in Chinese
 * @param {string} type
 * @returns {string}
 */
function getTypeName(type) {
  const names = {
    food: '美食',
    scenery: '美景',
    daily: '日常',
    vlog: 'Vlog'
  };
  return names[type] || type;
}

/**
 * Get icon for entry type
 * @param {string} type
 * @returns {string}
 */
function getTypeIcon(type) {
  const icons = {
    food: '🍜',
    scenery: '🏞️',
    daily: '📷',
    vlog: '🎬'
  };
  return icons[type] || '📝';
}

/**
 * Format relative time
 * @param {string} isoString
 * @returns {string}
 */
function formatRelativeTime(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return '今天';
  if (diffDays === 1) return '昨天';
  if (diffDays < 7) return `${diffDays}天前`;

  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

/**
 * Render entry card HTML
 * @param {object} entry
 * @returns {string}
 */
function renderEntryCard(entry) {
  const photosHtml = entry.photos && entry.photos.length > 0
    ? `<div class="entry-photos">
        ${entry.photos.map(p => `<div class="entry-photo">${p}</div>`).join('')}
       </div>`
    : '';

  const amountHtml = entry.amount
    ? `<span class="entry-amount">💰 ¥${entry.amount}</span>`
    : '';

  return `
    <div class="entry-card" data-id="${entry.id}">
      <div class="entry-card-top">
        <span class="entry-type-tag ${entry.type}">${getTypeName(entry.type)}</span>
        <span class="entry-time">${formatRelativeTime(entry.createdAt)}</span>
      </div>
      <div class="entry-title">${entry.title}</div>
      <div class="entry-desc">${entry.description}</div>
      <div class="entry-info">
        <span>📍 ${entry.location || '未知地点'}</span>
        ${amountHtml}
      </div>
      ${photosHtml}
    </div>
  `;
}

/**
 * Render home screen content
 */
function render() {
  if (!homeContent) return;

  const entries = currentFilter
    ? getEntriesByType(currentFilter)
    : getAllEntries();

  if (entries.length === 0) {
    homeContent.innerHTML = `
      <div class="home-title">
        <h1>瑶瑶的日志</h1>
        <p>记录生活每一刻</p>
      </div>
      <div class="filter-row">
        ${renderFilterChips()}
      </div>
      <div class="entry-card-empty">还没有记录，开始添加吧</div>
    `;
  } else {
    homeContent.innerHTML = `
      <div class="home-title">
        <h1>瑶瑶的日志</h1>
        <p>记录生活每一刻</p>
      </div>
      <div class="filter-row">
        ${renderFilterChips()}
      </div>
      ${entries.map(renderEntryCard).join('')}
    `;
  }

  // Attach filter click handlers
  homeContent.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      currentFilter = filter === 'all' ? null : filter;
      render();
    });
  });
}

/**
 * Render filter chips HTML
 * @returns {string}
 */
function renderFilterChips() {
  const filters = [
    { key: 'all', label: '全部' },
    { key: 'food', label: '美食' },
    { key: 'scenery', label: '美景' },
    { key: 'daily', label: '日常' }
  ];

  return filters.map(f => `
    <button class="filter-chip${currentFilter === (f.key === 'all' ? null : f.key) ? ' active' : ''}" data-filter="${f.key}">
      ${f.label}
    </button>
  `).join('');
}

/**
 * Initialize home screen
 */
export function homeInit() {
  // Get or create home screen container
  let screenHome = document.getElementById('screen-home');
  homeContent = screenHome.querySelector('.screen-content');

  if (!homeContent) {
    homeContent = document.createElement('div');
    homeContent.className = 'screen-content';
    screenHome.insertBefore(homeContent, screenHome.querySelector('.bottom-nav'));
  }

  render();
}

// Make available globally for app.js
window.homeInit = homeInit;
```

- [ ] **Step 3: Update HTML structure**

Update `yaoyao-diary/index.html` screen containers to include content wrapper:
```html
    <div id="screen-home" class="screen active">
      <div class="screen-content"></div>
    </div>
```

- [ ] **Step 4: Commit**

```bash
git add js/screens/home.js css/app.css
git commit -m "feat: implement home screen with filtering"
```

---

## Task 5: Add Screen (Entry Form)

**Files:**
- Create: `yaoyao-diary/js/screens/add.js`
- Modify: `yaoyao-diary/css/app.css`

- [ ] **Step 1: Add add screen styles**

Add to `yaoyao-diary/css/app.css`:
```css
/* Add Screen */
.add-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--gap-xl) 0;
}

.add-header h2 {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  letter-spacing: -0.3px;
}

.close-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-secondary);
  font-size: 18px;
  transition: all 0.2s;
}

.close-btn:hover {
  background: #e8e8ed;
}

/* Type Grid */
.type-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--gap-md);
  margin-bottom: var(--gap-xxl);
}

.type-btn {
  padding: 18px 8px;
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-lg);
  background: var(--bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.type-btn:hover {
  border-color: var(--border);
}

.type-btn.active {
  border-color: var(--accent);
  background: #f0f7ff;
}

.type-icon {
  font-size: 26px;
}

.type-label {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--text-secondary);
}

.type-btn.active .type-label {
  color: var(--accent);
}

/* Form Fields */
.form-field {
  margin-bottom: var(--gap-lg);
}

.form-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 10px;
  display: block;
}

.form-input {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-md);
  font-size: var(--font-size-md);
  background: var(--bg);
  transition: all 0.2s;
  color: var(--text-primary);
}

.form-input:focus {
  outline: none;
  border-color: var(--accent);
}

.form-input::placeholder {
  color: #c7c7cc;
}

textarea.form-input {
  min-height: 100px;
  resize: none;
  line-height: 1.6;
}

.location-row {
  display: flex;
  gap: var(--gap-md);
}

.location-row .form-input {
  flex: 1;
}

.location-btn {
  width: 52px;
  height: 52px;
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-md);
  background: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 20px;
  color: var(--text-secondary);
  transition: all 0.2s;
}

.location-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* Amount Field - hidden by default */
.amount-field {
  display: none;
}

.amount-field.show {
  display: block;
}

.amount-wrapper {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-md);
  background: var(--bg);
}

.amount-wrapper span {
  font-size: var(--font-size-lg);
  color: var(--food-accent);
  margin-right: 8px;
  font-weight: 600;
}

.amount-input {
  border: none;
  font-size: var(--font-size-lg);
  font-weight: 600;
  background: transparent;
  color: var(--text-primary);
  flex: 1;
}

.amount-input:focus {
  outline: none;
}

/* Photo Upload */
.photo-upload {
  border: 2px dashed var(--border-light);
  border-radius: var(--radius-lg);
  padding: 44px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.photo-upload:hover {
  border-color: var(--accent);
  background: var(--bg-secondary);
}

.photo-upload-icon {
  font-size: 36px;
  margin-bottom: 12px;
}

.photo-upload p {
  font-size: var(--font-size-base);
  color: var(--text-secondary);
}

.photo-upload span {
  color: var(--accent);
  font-weight: 600;
}

/* Submit Button */
.submit-btn {
  width: 100%;
  padding: 16px;
  background: var(--accent);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--font-size-md);
  font-weight: 600;
  cursor: pointer;
  margin: var(--gap-xxl) 0;
  transition: all 0.2s;
}

.submit-btn:hover {
  background: var(--accent-hover);
}

.submit-btn:active {
  transform: scale(0.98);
}
```

- [ ] **Step 2: Write add screen logic**

Create `yaoyao-diary/js/screens/add.js`:
```javascript
import { createEntry } from '../data.js';
import { navigateTo } from '../app.js';

// State
let selectedType = 'food';

// DOM cache
let addContent = null;

/**
 * Get add screen HTML
 * @returns {string}
 */
function getAddScreenHtml() {
  return `
    <div class="add-header">
      <h2>记录生活</h2>
      <button class="close-btn" data-action="close">✕</button>
    </div>

    <div class="type-grid">
      <button class="type-btn active" data-type="food">
        <span class="type-icon">🍜</span>
        <span class="type-label">美食</span>
      </button>
      <button class="type-btn" data-type="scenery">
        <span class="type-icon">🏞</span>
        <span class="type-label">美景</span>
      </button>
      <button class="type-btn" data-type="daily">
        <span class="type-icon">📷</span>
        <span class="type-label">日常</span>
      </button>
      <button class="type-btn" data-type="vlog">
        <span class="type-icon">🎬</span>
        <span class="type-label">Vlog</span>
      </button>
    </div>

    <div class="form-field">
      <label class="form-label">标题</label>
      <input class="form-input" type="text" placeholder="给这一刻起个名字" id="input-title">
    </div>

    <div class="form-field">
      <label class="form-label">文字说明</label>
      <textarea class="form-input" placeholder="写下此刻的心情..." id="input-desc"></textarea>
    </div>

    <div class="form-field">
      <label class="form-label">地点</label>
      <div class="location-row">
        <input class="form-input" type="text" placeholder="在哪里？" id="input-location">
        <button class="location-btn">📍</button>
      </div>
    </div>

    <div class="form-field amount-field show" id="amount-field">
      <label class="form-label">花费</label>
      <div class="amount-wrapper">
        <span>¥</span>
        <input class="amount-input" type="number" placeholder="0" id="input-amount">
      </div>
    </div>

    <div class="form-field">
      <label class="form-label">照片</label>
      <div class="photo-upload">
        <div class="photo-upload-icon">📷</div>
        <p>点击添加照片或视频 <span>从相册选择</span></p>
      </div>
    </div>

    <button class="submit-btn" data-action="submit">保存</button>
  `;
}

/**
 * Handle type button click
 * @param {string} type
 */
function handleTypeSelect(type) {
  selectedType = type;

  // Update UI
  document.querySelectorAll('.type-btn').forEach(btn => {
    if (btn.dataset.type === type) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Show/hide amount field
  const amountField = document.getElementById('amount-field');
  if (amountField) {
    if (type === 'food') {
      amountField.classList.add('show');
    } else {
      amountField.classList.remove('show');
    }
  }
}

/**
 * Handle form submission
 */
function handleSubmit() {
  const title = document.getElementById('input-title')?.value.trim();
  const description = document.getElementById('input-desc')?.value.trim();
  const location = document.getElementById('input-location')?.value.trim();
  const amountStr = document.getElementById('input-amount')?.value;

  if (!title) {
    alert('请输入标题');
    return;
  }

  const entryData = {
    type: selectedType,
    title,
    description,
    location,
    amount: selectedType === 'food' && amountStr ? parseFloat(amountStr) : null,
    photos: [] // TODO: implement photo upload
  };

  createEntry(entryData);

  // Reset form
  document.getElementById('input-title').value = '';
  document.getElementById('input-desc').value = '';
  document.getElementById('input-location').value = '';
  document.getElementById('input-amount').value = '';
  selectedType = 'food';

  // Navigate back to home
  navigateTo('home');

  // Refresh home to show new entry
  window.homeInit && window.homeInit();
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
  if (!addContent) return;

  // Type buttons
  addContent.querySelectorAll('.type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      handleTypeSelect(btn.dataset.type);
    });
  });

  // Close button
  const closeBtn = addContent.querySelector('[data-action="close"]');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      navigateTo('home');
    });
  }

  // Submit button
  const submitBtn = addContent.querySelector('[data-action="submit"]');
  if (submitBtn) {
    submitBtn.addEventListener('click', handleSubmit);
  }
}

/**
 * Initialize add screen
 */
export function addInit() {
  let screenAdd = document.getElementById('screen-add');
  addContent = screenAdd.querySelector('.screen-content');

  if (!addContent) {
    addContent = document.createElement('div');
    addContent.className = 'screen-content';
    addContent.innerHTML = getAddScreenHtml();
    screenAdd.insertBefore(addContent, screenAdd.querySelector('.bottom-nav'));
  }

  setupEventListeners();
}

// Make available globally
window.addInit = addInit;
```

- [ ] **Step 3: Commit**

```bash
git add js/screens/add.js css/app.css
git commit -m "feat: implement add screen with form"
```

---

## Task 6: Calendar Screen

**Files:**
- Create: `yaoyao-diary/js/screens/calendar.js`
- Modify: `yaoyao-diary/css/app.css`

- [ ] **Step 1: Add calendar styles**

Add to `yaoyao-diary/css/app.css`:
```css
/* Calendar Screen */
.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--gap-xxl) 0 var(--gap-lg);
}

.calendar-title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  letter-spacing: -0.5px;
}

.calendar-nav {
  display: flex;
  gap: var(--gap-sm);
}

.calendar-nav-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 18px;
  color: var(--text-primary);
  border: none;
  transition: all 0.2s;
}

.calendar-nav-btn:hover {
  background: #e8e8ed;
}

/* Weekday Labels */
.calendar-weekdays {
  display: flex;
  justify-content: space-between;
  padding: var(--gap-md) 0;
  margin-bottom: 4px;
}

.calendar-weekday {
  font-size: var(--font-size-xs);
  font-weight: 600;
  color: var(--text-tertiary);
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

/* Calendar Grid */
.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
  margin-bottom: var(--gap-xxl);
}

.calendar-day {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: var(--radius-md);
  position: relative;
  transition: all 0.2s;
  font-size: 15px;
  font-weight: 500;
  color: var(--text-primary);
}

.calendar-day:hover {
  background: var(--bg-secondary);
}

.calendar-day.other-month {
  color: var(--text-tertiary);
}

.calendar-day.today {
  background: var(--accent);
  color: white;
}

.calendar-day.today:hover {
  background: var(--accent-hover);
}

.calendar-day.has-entry::after {
  content: '';
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--food-accent);
  position: absolute;
  bottom: 6px;
}

.calendar-day.today.has-entry::after {
  background: white;
}
```

- [ ] **Step 2: Write calendar screen logic**

Create `yaoyao-diary/js/screens/calendar.js`:
```javascript
import { getEntriesByMonth } from '../data.js';
import { navigateTo, getCurrentMonth, setCurrentMonth } from '../app.js';

// DOM cache
let calendarContent = null;
let currentDisplayMonth = new Date();

/**
 * Get calendar content HTML
 * @returns {string}
 */
function getCalendarHtml() {
  return `
    <div class="calendar-header">
      <h2 class="calendar-title" id="calendar-title"></h2>
      <div class="calendar-nav">
        <button class="calendar-nav-btn" data-action="prev-month">←</button>
        <button class="calendar-nav-btn" data-action="next-month">→</button>
      </div>
    </div>

    <div class="calendar-weekdays">
      <span class="calendar-weekday">日</span>
      <span class="calendar-weekday">一</span>
      <span class="calendar-weekday">二</span>
      <span class="calendar-weekday">三</span>
      <span class="calendar-weekday">四</span>
      <span class="calendar-weekday">五</span>
      <span class="calendar-weekday">六</span>
    </div>

    <div class="calendar-grid" id="calendar-grid"></div>
  `;
}

/**
 * Render calendar grid
 */
function renderCalendar() {
  if (!calendarContent) return;

  const year = currentDisplayMonth.getFullYear();
  const month = currentDisplayMonth.getMonth();

  // Update title
  const titleEl = calendarContent.querySelector('#calendar-title');
  if (titleEl) {
    titleEl.textContent = `${year}年${month + 1}月`;
  }

  // Get entries for this month
  const monthEntries = getEntriesByMonth(year, month);
  const daysWithEntries = new Set(
    monthEntries.map(e => new Date(e.createdAt).getDate())
  );

  // Calculate calendar grid
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDay = firstDay.getDay();
  const daysInMonth = lastDay.getDate();

  // Today info
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

  let html = '';

  // Previous month days
  const prevMonth = new Date(year, month, 0);
  const prevDays = prevMonth.getDate();
  for (let i = startDay - 1; i >= 0; i--) {
    html += `<div class="calendar-day other-month">${prevDays - i}</div>`;
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday = isCurrentMonth && day === today.getDate();
    const hasEntry = daysWithEntries.has(day);
    html += `<div class="calendar-day${isToday ? ' today' : ''}${hasEntry ? ' has-entry' : ''}" data-day="${day}">${day}</div>`;
  }

  // Next month days
  const totalCells = startDay + daysInMonth;
  const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
  for (let i = 1; i <= remaining; i++) {
    html += `<div class="calendar-day other-month">${i}</div>`;
  }

  const gridEl = calendarContent.querySelector('#calendar-grid');
  if (gridEl) {
    gridEl.innerHTML = html;

    // Attach click handlers
    gridEl.querySelectorAll('.calendar-day[data-day]').forEach(dayEl => {
      dayEl.addEventListener('click', () => {
        const day = parseInt(dayEl.dataset.day);
        handleDayClick(year, month, day);
      });
    });
  }
}

/**
 * Handle day click - navigate to day detail
 * @param {number} year
 * @param {number} month
 * @param {number} day
 */
function handleDayClick(year, month, day) {
  // Store selected date globally for day detail screen
  window.selectedDate = { year, month, day };
  navigateTo('dayDetail');
}

/**
 * Handle month navigation
 * @param {number} delta
 */
function handleMonthChange(delta) {
  currentDisplayMonth.setMonth(currentDisplayMonth.getMonth() + delta);
  renderCalendar();
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
  if (!calendarContent) return;

  const prevBtn = calendarContent.querySelector('[data-action="prev-month"]');
  const nextBtn = calendarContent.querySelector('[data-action="next-month"]');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => handleMonthChange(-1));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => handleMonthChange(1));
  }
}

/**
 * Initialize calendar screen
 */
export function calendarInit() {
  let screenCalendar = document.getElementById('screen-calendar');
  calendarContent = screenCalendar.querySelector('.screen-content');

  if (!calendarContent) {
    calendarContent = document.createElement('div');
    calendarContent.className = 'screen-content';
    calendarContent.innerHTML = getCalendarHtml();
    screenCalendar.insertBefore(calendarContent, screenCalendar.querySelector('.bottom-nav'));
  }

  // Reset to current month on each init
  currentDisplayMonth = new Date();

  setupEventListeners();
  renderCalendar();
}

// Make available globally
window.calendarInit = calendarInit;
```

- [ ] **Step 3: Commit**

```bash
git add js/screens/calendar.js css/app.css
git commit -m "feat: implement calendar screen with month navigation"
```

---

## Task 7: Day Detail Screen (Magazine Cards)

**Files:**
- Create: `yaoyao-diary/js/screens/dayDetail.js`
- Modify: `yaoyao-diary/css/app.css`, `yaoyao-diary/js/app.js`

- [ ] **Step 1: Add day detail styles**

Add to `yaoyao-diary/css/app.css`:
```css
/* Day Detail Screen */
.day-detail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--gap-xl) 0 var(--gap-lg);
}

.back-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: none;
  font-size: 18px;
  color: var(--text-primary);
  transition: all 0.2s;
}

.back-btn:hover {
  background: #e8e8ed;
}

.day-detail-date {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  letter-spacing: -0.3px;
}

.placeholder {
  width: 36px;
}

/* Magazine Entry Cards */
.entry-card-magazine {
  background: white;
  border-radius: var(--radius-xl);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: var(--shadow-md);
  margin-bottom: var(--gap-lg);
}

.entry-card-magazine:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.entry-card-magazine:active {
  transform: translateY(-1px);
}

.entry-card-hero {
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 64px;
}

.entry-card-hero.food {
  background: linear-gradient(135deg, #fff5f0 0%, #ffe4d4 100%);
}

.entry-card-hero.scenery {
  background: linear-gradient(135deg, #f0fff4 0%, #d4f0e4 100%);
}

.entry-card-hero.daily,
.entry-card-hero.vlog {
  background: linear-gradient(135deg, #f8f0ff 0%, #e8d4f4 100%);
}

.entry-card-body {
  padding: 18px 20px 20px;
}

.entry-card-type {
  font-size: var(--font-size-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 4px 10px;
  border-radius: 14px;
  background: #fff0e6;
  color: var(--food-accent);
}

.entry-card-type.scenery {
  background: #e6f9ed;
  color: var(--scenery-accent);
}

.entry-card-type.daily,
.entry-card-type.vlog {
  background: #f5e6ff;
  color: var(--daily-accent);
}

.entry-card-title {
  font-size: var(--font-size-lg);
  font-weight: 700;
  margin: 10px 0 6px;
  letter-spacing: -0.2px;
}

.entry-card-desc {
  font-size: var(--font-size-base);
  color: var(--text-secondary);
  line-height: 1.5;
}

.entry-card-meta {
  display: flex;
  align-items: center;
  gap: var(--gap-lg);
  margin-top: var(--gap-md);
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
}

.entry-card-meta span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.entry-card-amount {
  color: var(--food-accent);
  font-weight: 600;
}

.day-detail-empty {
  text-align: center;
  padding: 60px 0;
  color: var(--text-tertiary);
  font-size: var(--font-size-md);
}
```

- [ ] **Step 2: Create day detail screen**

Create `yaoyao-diary/js/screens/dayDetail.js`:
```javascript
import { getEntriesByDate } from '../data.js';
import { navigateTo } from '../app.js';

// DOM cache
let dayDetailContent = null;

/**
 * Get type name in Chinese
 * @param {string} type
 * @returns {string}
 */
function getTypeName(type) {
  const names = {
    food: '美食',
    scenery: '美景',
    daily: '日常',
    vlog: 'Vlog'
  };
  return names[type] || type;
}

/**
 * Get icon for entry type
 * @param {string} type
 * @returns {string}
 */
function getTypeIcon(type) {
  const icons = {
    food: '🍜',
    scenery: '🏞️',
    daily: '📷',
    vlog: '🎬'
  };
  return icons[type] || '📝';
}

/**
 * Render magazine card
 * @param {object} entry
 * @returns {string}
 */
function renderMagazineCard(entry) {
  const amountHtml = entry.amount
    ? `<span class="entry-card-amount">¥${entry.amount}</span>`
    : '';

  return `
    <div class="entry-card-magazine" data-id="${entry.id}">
      <div class="entry-card-hero ${entry.type}">${getTypeIcon(entry.type)}</div>
      <div class="entry-card-body">
        <span class="entry-card-type ${entry.type}">${getTypeName(entry.type)}</span>
        <div class="entry-card-title">${entry.title}</div>
        <div class="entry-card-desc">${entry.description}</div>
        <div class="entry-card-meta">
          <span>📍 ${entry.location || '未知地点'}</span>
          ${amountHtml}
        </div>
      </div>
    </div>
  `;
}

/**
 * Get day detail screen HTML
 * @param {Date} date
 * @param {object[]} entries
 * @returns {string}
 */
function getDayDetailHtml(date, entries) {
  const dateStr = `${date.getMonth() + 1}月${date.getDate()}日`;

  if (entries.length === 0) {
    return `
      <div class="day-detail-header">
        <button class="back-btn" data-action="back">←</button>
        <span class="day-detail-date">${dateStr}</span>
        <div class="placeholder"></div>
      </div>
      <div class="day-detail-empty">这天还没有记录</div>
    `;
  }

  return `
    <div class="day-detail-header">
      <button class="back-btn" data-action="back">←</button>
      <span class="day-detail-date">${dateStr}</span>
      <div class="placeholder"></div>
    </div>
    <div id="entry-cards">
      ${entries.map(renderMagazineCard).join('')}
    </div>
  `;
}

/**
 * Initialize day detail screen
 */
export function dayDetailInit() {
  let screenDayDetail = document.getElementById('screen-day-detail');
  dayDetailContent = screenDayDetail.querySelector('.screen-content');

  if (!dayDetailContent) {
    dayDetailContent = document.createElement('div');
    dayDetailContent.className = 'screen-content';
    screenDayDetail.insertBefore(dayDetailContent, screenDayDetail.querySelector('.bottom-nav'));
  }

  // Get selected date from global
  const { year, month, day } = window.selectedDate || {
    year: new Date().getFullYear(),
    month: new Date().getMonth(),
    day: new Date().getDate()
  };

  const date = new Date(year, month, day);
  const entries = getEntriesByDate(year, month, day);

  dayDetailContent.innerHTML = getDayDetailHtml(date, entries);

  // Attach back button handler
  const backBtn = dayDetailContent.querySelector('[data-action="back"]');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      navigateTo('calendar');
    });
  }
}

// Make available globally
window.dayDetailInit = dayDetailInit;
```

- [ ] **Step 3: Update app.js to include dayDetailInit**

Modify `yaoyao-diary/js/app.js` navigation handler:
```javascript
// Trigger screen-specific init
if (screenName === 'calendar') {
  window.calendarInit && window.calendarInit();
} else if (screenName === 'home') {
  window.homeInit && window.homeInit();
} else if (screenName === 'profile') {
  window.profileInit && window.profileInit();
} else if (screenName === 'dayDetail') {
  window.dayDetailInit && window.dayDetailInit();
}
```

- [ ] **Step 4: Add dayDetail screen to HTML**

Add to `yaoyao-diary/index.html`:
```html
<div id="screen-day-detail" class="screen">
  <div class="screen-content"></div>
</div>
```

- [ ] **Step 5: Import dayDetail module in app.js**

Add import at top of `yaoyao-diary/js/app.js`:
```javascript
import { seedSampleData } from './data.js';
import './screens/dayDetail.js'; // Side effect: sets window.dayDetailInit
```

- [ ] **Step 6: Commit**

```bash
git add js/screens/dayDetail.js js/app.js css/app.css index.html
git commit -m "feat: implement day detail screen with magazine cards"
```

---

## Task 8: Profile Screen

**Files:**
- Create: `yaoyao-diary/js/screens/profile.js`
- Modify: `yaoyao-diary/css/app.css`

- [ ] **Step 1: Add profile styles**

Add to `yaoyao-diary/css/app.css`:
```css
/* Profile Screen */
.profile-header {
  padding: var(--gap-xxl) 0 var(--gap-xl);
  text-align: center;
}

.profile-avatar {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  margin: 0 auto var(--gap-lg);
}

.profile-name {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  margin-bottom: 4px;
}

.profile-bio {
  font-size: var(--font-size-base);
  color: var(--text-secondary);
}

/* Stats Row */
.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--gap-md);
  margin-bottom: var(--gap-xxl);
}

.stat-item {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: 18px 12px;
  text-align: center;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
  margin-top: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Settings Groups */
.settings-group {
  margin-bottom: var(--gap-xl);
}

.settings-group-title {
  font-size: var(--font-size-xs);
  font-weight: 700;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: var(--gap-md);
  padding-left: 4px;
}

.settings-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--gap-lg);
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  margin-bottom: var(--gap-sm);
  cursor: pointer;
  transition: all 0.2s;
}

.settings-item:hover {
  background: #e8e8ed;
}

.settings-item-left {
  display: flex;
  align-items: center;
  gap: var(--gap-md);
}

.settings-item-icon {
  font-size: 20px;
}

.settings-item-label {
  font-size: var(--font-size-md);
  font-weight: 500;
}

.settings-item-arrow {
  font-size: 16px;
  color: var(--text-tertiary);
}
```

- [ ] **Step 2: Write profile screen logic**

Create `yaoyao-diary/js/screens/profile.js`:
```javascript
import { getEntryCountByType } from '../data.js';

// DOM cache
let profileContent = null;

/**
 * Get profile screen HTML
 * @param {object} stats
 * @returns {string}
 */
function getProfileHtml(stats) {
  return `
    <div class="profile-header">
      <div class="profile-avatar">👧</div>
      <div class="profile-name">瑶瑶</div>
      <div class="profile-bio">记录美好生活</div>
    </div>

    <div class="stats-row">
      <div class="stat-item">
        <div class="stat-value">${stats.food}</div>
        <div class="stat-label">美食</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${stats.scenery}</div>
        <div class="stat-label">美景</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${stats.daily}</div>
        <div class="stat-label">日常</div>
      </div>
    </div>

    <div class="settings-group">
      <div class="settings-group-title">数据</div>
      <div class="settings-item" data-action="stats">
        <div class="settings-item-left">
          <span class="settings-item-icon">📊</span>
          <span class="settings-item-label">数据统计</span>
        </div>
        <span class="settings-item-arrow">›</span>
      </div>
      <div class="settings-item" data-action="export">
        <div class="settings-item-left">
          <span class="settings-item-icon">💾</span>
          <span class="settings-item-label">导出数据</span>
        </div>
        <span class="settings-item-arrow">›</span>
      </div>
    </div>

    <div class="settings-group">
      <div class="settings-group-title">设置</div>
      <div class="settings-item" data-action="general">
        <div class="settings-item-left">
          <span class="settings-item-icon">⚙️</span>
          <span class="settings-item-label">通用设置</span>
        </div>
        <span class="settings-item-arrow">›</span>
      </div>
      <div class="settings-item" data-action="notifications">
        <div class="settings-item-left">
          <span class="settings-item-icon">🔔</span>
          <span class="settings-item-label">通知</span>
        </div>
        <span class="settings-item-arrow">›</span>
      </div>
      <div class="settings-item" data-action="privacy">
        <div class="settings-item-left">
          <span class="settings-item-icon">🔒</span>
          <span class="settings-item-label">隐私</span>
        </div>
        <span class="settings-item-arrow">›</span>
      </div>
    </div>
  `;
}

/**
 * Handle settings item click
 * @param {string} action
 */
function handleSettingsClick(action) {
  // TODO: Implement settings actions
  console.log('Settings action:', action);
  alert('功能开发中...');
}

/**
 * Initialize profile screen
 */
export function profileInit() {
  let screenProfile = document.getElementById('screen-profile');
  profileContent = screenProfile.querySelector('.screen-content');

  if (!profileContent) {
    profileContent = document.createElement('div');
    profileContent.className = 'screen-content';
    profileContent.innerHTML = getProfileHtml({ food: 0, scenery: 0, daily: 0, vlog: 0 });
    screenProfile.insertBefore(profileContent, screenProfile.querySelector('.bottom-nav'));
  }

  // Get stats
  const stats = getEntryCountByType();
  profileContent.innerHTML = getProfileHtml(stats);

  // Attach settings handlers
  profileContent.querySelectorAll('.settings-item').forEach(item => {
    item.addEventListener('click', () => {
      const action = item.dataset.action;
      if (action) {
        handleSettingsClick(action);
      }
    });
  });
}

// Make available globally
window.profileInit = profileInit;
```

- [ ] **Step 3: Commit**

```bash
git add js/screens/profile.js css/app.css
git commit -m "feat: implement profile screen with stats and settings"
```

---

## Task 9: Final Integration & Testing

**Files:**
- All files reviewed and integrated

- [ ] **Step 1: Verify all imports work**

Check that `index.html` includes all necessary script imports in correct order:
```html
<script src="js/data.js"></script>
<script src="js/screens/home.js"></script>
<script src="js/screens/add.js"></script>
<script src="js/screens/calendar.js"></script>
<script src="js/screens/profile.js"></script>
<script src="js/app.js"></script>
```

- [ ] **Step 2: Test navigation flow**

Verify:
1. App loads to home screen with sample data
2. Filter chips work (all/food/scenery/daily)
3. Bottom nav navigates to all screens
4. Calendar shows current month with entry indicators
5. Clicking a day with entries navigates to day detail
6. Day detail shows magazine cards
7. Add screen form validates and saves entry
8. Profile shows correct stats

- [ ] **Step 3: Test data persistence**

Verify entries saved to LocalStorage persist across page reload.

- [ ] **Step 4: Final commit**

```bash
git add .
git commit -m "feat: complete app integration and testing"
```

---

## Task 10: Capacitor Setup (Optional - For Packaging)

**Files:**
- Create: `yaoyao-diary/capacitor.config.js`
- Create: `yaoyao-diary/package.json`

- [ ] **Step 1: Create package.json**

```json
{
  "name": "yaoyao-diary",
  "version": "1.0.0",
  "description": "瑶瑶的日志 - 个人生活记录App",
  "main": "index.html",
  "scripts": {
    "dev": "npx serve .",
    "build": "echo 'Build complete'"
  }
}
```

- [ ] **Step 2: Create Capacitor config**

```javascript
const capacitorConfig = {
  appId: 'com.yaoyao.diary',
  appName: '瑶瑶的日志',
  webDir: '.',
  server: {
    androidScheme: 'https'
  }
};

module.exports = capacitorConfig;
```

- [ ] **Step 3: Commit**

```bash
git add package.json capacitor.config.js
git commit -m "chore: add Capacitor config for native packaging"
```

---

## Verification Checklist

- [ ] Home screen loads with sample data
- [ ] Filter chips filter entries by type
- [ ] Bottom navigation works between all screens
- [ ] Calendar displays correct month and navigation works
- [ ] Days with entries show indicator dot
- [ ] Clicking day navigates to day detail
- [ ] Day detail shows magazine-style cards
- [ ] Add form validates title (required)
- [ ] Amount field shows only for food type
- [ ] Saving entry returns to home and shows new entry
- [ ] Profile shows correct entry counts by type
- [ ] All data persists in LocalStorage
