import { UserStore } from './UserStore';

const store = new UserStore();

export function authenticate(name: string, password?: string): boolean {
  const user = store.findByName(name);
  if (user && user.password === password) {
    return true;
  }
  return false;
}
