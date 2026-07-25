export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

export interface User {
  id: string;
  username: string;
  email: string;
  password_hash: string;
  created_at: string;
  // password: string;
  // salt: string;
}

// export interface UserAdd {
//   username: string;
//   email: string;
//   role: UserRole;
//   is_active: boolean;
//   password: string;
// }

export interface UserDto {
  username: string;
  email: string;
  // role: UserRole;
  // is_active: boolean;
}

export interface UserHash {
  id: string;
  email: string;
  password_hash: string;
  salt: string;
}
  interface Request {
    user?: User;
  }
