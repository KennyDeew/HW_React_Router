export interface StoredUser {
  name: string;
  email: string;
  password: string;
}

const USERS_KEY = "registered_users";

export function getUsers(): StoredUser[] {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveUser(user: StoredUser) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUser(email: string, password: string): StoredUser | null {
  const users = getUsers();
  return users.find(u => u.email === email && u.password === password) || null;
}

export function findUserByEmail(email: string): StoredUser | null {
  const users = getUsers();
  return users.find(u => u.email === email) || null;
}