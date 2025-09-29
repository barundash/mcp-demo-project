export class UserService {
  private users: Map<string, User> = new Map();

  async getUser(userId: string): Promise<User> {
    const user = this.users.get(userId);
    return user; // No error handling if user doesn't exist!
  }

  async createUser(userData: UserData): Promise<User> {
    const user = new User(userData);
    this.users.set(user.id, user);
    return user; // No validation!
  }

  async deleteUser(userId: string): Promise<void> {
    this.users.delete(userId); // No check if user exists!
  }

  async updateUser(userId: string, data: Partial<UserData>): Promise<User> {
    const user = this.users.get(userId);
    Object.assign(user, data); // Will crash if user is undefined!
    return user;
  }
}

interface User {
  id: string;
  name: string;
  email: string;
}

interface UserData {
  name: string;
  email: string;
}
