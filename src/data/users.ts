import { User } from '../interfaces/User';

export const mockUsers: User[] = [
  { id: 1, name: 'admin', password: 'adminpassword', role: 'admin', createdAt: Date.now() },
  { id: 2, name: 'user1', password: 'user123', role: 'user', createdAt: Date.now() }
];
