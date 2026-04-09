import { User } from '../interfaces/User';
import { mockUsers } from '../data/users';
import { ExtendUser } from './decorators';

export class UserStore {
  private users: User[] = [...mockUsers];

  list() {
    console.log('[GET] Fetching all users...');
    return this.users;
  }

  findByName(name: string) {
    console.log(`[GET] Fetching user by name: ${name}`);
    return this.users.find(u => u.name === name);
  }

  @ExtendUser()
  create(user: User) {
    console.log(`[POST] Creating user: ${user.name}`);
    this.users.push(user);
    return user;
  }

  update(id: number, data: Partial<User>) {
    console.log(`[PATCH] Updating user id: ${id}`);
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...data };
      return this.users[index];
    }
  }

  remove(id: number) {
    console.log(`[DELETE] Removing user id: ${id}`);
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      return this.users.splice(index, 1)[0];
    }
  }
}
