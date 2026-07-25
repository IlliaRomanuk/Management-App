import { pool } from '../db';
import { UserDto } from '../types/user.types';
import crypto from 'crypto';
import { QueryResult } from 'pg';
import { UserHash } from '../types/user.types'
// import { Book } from '../types/books.types.ts';

export async function getAllUsersModel(): Promise<QueryResult<UserHash>> {
  const result = await pool.query<UserHash>('SELECT * FROM users');
  return result;
}

export async function getUserModel(
  id: string | string[]
): Promise<QueryResult<UserHash>> {
  const result = await pool.query<UserHash>(
    'SELECT * FROM users WHERE id = $1',
    [id]
  );
  return result;
}

// export async function getUserBooksModel(
//   id: string | string[]
// ): Promise<QueryResult<Book>> {
//   const result = await pool.query(
//     'SELECT b.* FROM books b JOIN user_books ub ON b.id = ub.book_id WHERE ub.user_id = $1',
//     [id]
//   );
//   return result;
// }

// export async function addUserModel(
//   userData: UserAdd
// ): Promise<QueryResult<UserHash>> {
//   const { username, email, password, role, is_active } = userData;

//   const salt = crypto.randomBytes(16).toString('hex');
//   const password_hash = crypto
//     .pbkdf2Sync(password, salt, 100000, 64, 'sha512')
//     .toString('hex');

//   return pool.query<UserHash>(
//     `
//       INSERT INTO users (username, email, password_hash, salt, role, is_active)
//       VALUES ($1, $2, $3, $4, $5, $6)
//       RETURNING *;
//     `,
//     [username, email, password_hash, salt, role, is_active]
//   );
// }

export async function updateUserModel(
  userData: UserDto,
  id: string | string[]
): Promise<QueryResult<UserHash>> {
  const { username, email,} = userData;
  const result = await pool.query(
    `
        UPDATE  users
        SET username = COALESCE($1, username), email = COALESCE($2, email),
        WHERE id = $3
        RETURNING *;
      `,
    [username, email, id]
  );
  return result;
}

export async function updateUserPutModel(
  userData: UserDto,
  id: string | string[]
): Promise<QueryResult<UserHash>> {
  const { username, email, } = userData;
  const result = await pool.query(
    `
        UPDATE  users
        SET username = $1, email = $2, 
        WHERE id = $3
        RETURNING *;
      `,
    [username, email, id]
  );
  return result;
}

export async function deleteUserModel(id: string | string[]): Promise<QueryResult<UserHash>> {
  const result = await pool.query(
    `
        DELETE FROM users
        WHERE id = $1
         RETURNING *;
      `,
    [id]
  );
   return result;
}
