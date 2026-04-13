const USERS_KEY = "meetflow-auth-users";
const SESSION_KEY = "meetflow-auth-session";
const RESET_KEY = "meetflow-auth-reset";

const defaultUsers = [
  {
    id: 1,
    fullName: "Nigar Əsədova",
    email: "superadmin@meetflow.az",
    phone: "+994 50 410 10 21",
    password: "demo12345",
    role: "Super Admin",
  },
];

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function initializeAuthStore() {
  const users = readJson(USERS_KEY, null);
  if (!users?.length) {
    writeJson(USERS_KEY, defaultUsers);
  }
}

export function getStoredUsers() {
  return readJson(USERS_KEY, defaultUsers);
}

export function getStoredSession() {
  return readJson(SESSION_KEY, null);
}

export async function loginUser({ email, password, remember }) {
  await delay(700);
  const users = getStoredUsers();
  const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase().trim());

  if (!user || user.password !== password) {
    throw new Error("Email və ya şifrə yanlışdır.");
  }

  const session = {
    user: sanitizeUser(user),
    remember: Boolean(remember),
    loggedAt: new Date().toISOString(),
  };

  writeJson(SESSION_KEY, session);
  return session.user;
}

export async function registerUser({ fullName, email, phone, password }) {
  await delay(800);
  const users = getStoredUsers();
  const exists = users.some((item) => item.email.toLowerCase() === email.toLowerCase().trim());

  if (exists) {
    throw new Error("Bu email ünvanı ilə artıq hesab mövcuddur.");
  }

  const user = {
    id: Date.now(),
    fullName: fullName.trim(),
    email: email.toLowerCase().trim(),
    phone: phone.trim(),
    password,
    role: "Koordinator",
  };

  writeJson(USERS_KEY, [user, ...users]);
  return sanitizeUser(user);
}

export async function requestPasswordReset(email) {
  await delay(700);
  const users = getStoredUsers();
  const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase().trim());

  if (!user) {
    throw new Error("Bu email ünvanı ilə hesab tapılmadı.");
  }

  const payload = {
    email: user.email,
    token: `reset-${Date.now()}`,
    requestedAt: new Date().toISOString(),
  };

  writeJson(RESET_KEY, payload);
  return payload;
}

export async function resetPassword({ token, password }) {
  await delay(700);
  const resetState = readJson(RESET_KEY, null);

  if (!resetState || resetState.token !== token) {
    throw new Error("Şifrə yeniləmə sessiyası etibarsızdır.");
  }

  const users = getStoredUsers().map((user) =>
    user.email === resetState.email ? { ...user, password } : user,
  );

  writeJson(USERS_KEY, users);
  localStorage.removeItem(RESET_KEY);
  return true;
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}

export function getResetState() {
  return readJson(RESET_KEY, null);
}

function sanitizeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

function delay(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}
