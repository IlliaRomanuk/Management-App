// import { pool } from '../db/index.ts';
// import crypto from 'crypto';
import { UserDto, UserHash } from '../types/user.types';
// import { ErrorMessages } from '../';
import { ErrorMessages} from "../constants/error-messages.js";
import type { QueryResult } from 'pg';
// import { Book } from '../types/books.types.ts';


import { getUserModel, updateUserModel, updateUserPutModel, deleteUserModel} from '../models/users.model'

export function sanitizeUser(user: UserHash) {
  const { password_hash, ...safeUser } = user;
  return safeUser;
}

class UsersService {
  // async getAllUsers() {
  //   const result: QueryResult<UserHash> = await getAllUsersModel();
  //   return result.rows.map(sanitizeUser);
  // }

  async getUser(id: string | string[]) {
    const result: QueryResult<UserHash> = await getUserModel(id);

    if (result.rows.length === 0) {
      throw new Error(ErrorMessages.USER_NOT_FOUND);
    }
    const user = result.rows[0];
  if (!user) {
    throw new Error(ErrorMessages.USER_NOT_FOUND);
  }

  return sanitizeUser(user);
  }

  // async getUserBooks(id: string | string[]) {
  //   const result: QueryResult<Book> = await getUserBooksModel(id);

  //   if (result.rows.length === 0) {
  //     throw new Error(ErrorMessages.USER_NOT_FOUND);
  //   }
  //   return result.rows;
  // }

// async addUser(userData: UserAdd) {
//   const result = await addUserModel(userData);
//   return sanitizeUser(result.rows[0]);
// }

  async updateUser(userData: UserDto, id: string | string[]) {

    const result = await updateUserModel(userData, id);
    if (result.rows.length === 0) {
      throw new Error(ErrorMessages.USER_NOT_FOUND);
    }
    return result.rows[0];
  }

  async updateUserPut(userData: UserDto, id: string | string[]) {
    const result: QueryResult<UserHash>  = await updateUserPutModel(userData, id);
    if (result.rows.length === 0) {
      throw new Error(ErrorMessages.USER_NOT_FOUND);
    }
    return result.rows[0];
  }

  async deleteUser(id: string | string[]) {
    const result: QueryResult<UserHash>  = await deleteUserModel(id);
    if (result.rows.length === 0) {
      throw new Error(ErrorMessages.USER_NOT_FOUND);
    }

    return result.rows[0];
  }
}

export default UsersService;
