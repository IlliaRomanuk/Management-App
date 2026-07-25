import express from 'express';
import {
  // getAllUsers,
  getUser,
  // getUserBooks,
  // addUser,
  updateUser,
  updateUserPut,
  deleteUser,
} from '../controllers/users.controllers';

const usersRouter = express.Router();
// usersRouter.get('/users', getAllUsers);
usersRouter.get('/users/me', getUser);
// usersRouter.get('/users/:id/books', getUserBooks);
// usersRouter.post('/users', addUser);
usersRouter.patch('/users/me', updateUser);
usersRouter.put('/users/me', updateUserPut);
usersRouter.delete('/users/me', deleteUser);
export default usersRouter;
