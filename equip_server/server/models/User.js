export class User {
  constructor(name, role, date) {
    this.name = name; // number
    this.role = role; // role
    this.date = date; // date
  }
  toJSON() {
    return {
      name: this.name,
      role: this.role,
      date: this.date,
    };
  }
}
export const UserRole = {
  //админ
  ADMIN: 1,
  //пользователь
  USER: 2,
};
