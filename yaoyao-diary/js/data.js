// Entry {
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
 * Generate unique ID using Date.now() and random
 */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

/**
 * Get all entries from localStorage
 */
function getAllEntries() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

/**
 * Save entries to localStorage
 */
function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

/**
 * Filter entries by type (null = all)
 */
function getEntriesByType(type) {
  const entries = getAllEntries();
  if (type === null) return entries;
  return entries.filter(entry => entry.type === type);
}

/**
 * Get entries for specific date
 */
function getEntriesByDate(year, month, day) {
  const entries = getAllEntries();
  return entries.filter(entry => {
    const date = new Date(entry.createdAt);
    return date.getFullYear() === year &&
           date.getMonth() === month - 1 &&
           date.getDate() === day;
  });
}

/**
 * Get entries for specific month
 */
function getEntriesByMonth(year, month) {
  const entries = getAllEntries();
  return entries.filter(entry => {
    const date = new Date(entry.createdAt);
    return date.getFullYear() === year &&
           date.getMonth() === month - 1;
  });
}

/**
 * Get single entry by ID
 */
function getEntryById(id) {
  const entries = getAllEntries();
  return entries.find(entry => entry.id === id) || null;
}

/**
 * Create new entry, return created entry
 */
function createEntry(data) {
  const entries = getAllEntries();
  const now = new Date().toISOString();
  const entry = {
    id: generateId(),
    type: data.type,
    title: data.title,
    description: data.description || '',
    location: data.location || '',
    amount: data.amount !== undefined ? data.amount : null,
    photos: data.photos || [],
    createdAt: now,
    updatedAt: now
  };
  entries.push(entry);
  saveEntries(entries);
  return entry;
}

/**
 * Update existing entry, return updated entry or null
 */
function updateEntry(id, data) {
  const entries = getAllEntries();
  const index = entries.findIndex(entry => entry.id === id);
  if (index === -1) return null;

  const updatedEntry = {
    ...entries[index],
    ...data,
    id: entries[index].id,
    createdAt: entries[index].createdAt,
    updatedAt: new Date().toISOString()
  };
  entries[index] = updatedEntry;
  saveEntries(entries);
  return updatedEntry;
}

/**
 * Delete entry, return boolean
 */
function deleteEntry(id) {
  const entries = getAllEntries();
  const index = entries.findIndex(entry => entry.id === id);
  if (index === -1) return false;

  entries.splice(index, 1);
  saveEntries(entries);
  return true;
}

/**
 * Get count of entries by type
 */
function getEntryCountByType() {
  const entries = getAllEntries();
  return entries.reduce((count, entry) => {
    count[entry.type] = (count[entry.type] || 0) + 1;
    return count;
  }, {});
}

/**
 * Seed sample entries for testing
 */
function seedSampleData() {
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

  saveEntries(sampleEntries);
  return sampleEntries;
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    generateId,
    getAllEntries,
    getEntriesByType,
    getEntriesByDate,
    getEntriesByMonth,
    getEntryById,
    createEntry,
    updateEntry,
    deleteEntry,
    getEntryCountByType,
    seedSampleData
  };
}