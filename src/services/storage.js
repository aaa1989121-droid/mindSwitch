const KEY_USERS = 'ms_registeredUsers';
const KEY_USER = 'ms_user';
const KEY_ENTRIES = 'ms_entries';

export function getRegisteredUsers() {
  try { return JSON.parse(localStorage.getItem(KEY_USERS) || '[]'); }
  catch { return []; }
}

export function saveRegisteredUsers(users) {
  localStorage.setItem(KEY_USERS, JSON.stringify(users));
}

export function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem(KEY_USER) || 'null'); }
  catch { return null; }
}

export function setCurrentUser(user) {
  localStorage.setItem(KEY_USER, JSON.stringify(user));
}

export function logout() {
  localStorage.removeItem(KEY_USER);
}

export function getEntries() {
  try { return JSON.parse(localStorage.getItem(KEY_ENTRIES) || '[]'); }
  catch { return []; }
}

export function addEntry(entry) {
  const all = getEntries();
  all.unshift(entry);
  localStorage.setItem(KEY_ENTRIES, JSON.stringify(all));
}

export function deleteEntry(id) {
  const all = getEntries().filter(e => e.id !== id);
  localStorage.setItem(KEY_ENTRIES, JSON.stringify(all));
}
