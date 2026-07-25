import UsersService from '../services/users.services';
import { Request, Response } from 'express';

const usersService = new UsersService();

// export const getAllUsers = async (req: Request, res: Response) => {
//   try {
//     const user = await usersService.getAllUsers();
//     res.json(user);
//   } catch (error: unknown) {
//     if (error instanceof Error) {
//       res.status(500).json({ error: error.message });
//     }
//   }
// };

export const getUser = async (req: Request, res: Response) => {
  try {
    const userId = req.user.id;
    if (!userId) {
      return res.status(400).json({ error: 'Missing user id' });
    }

    const user = await usersService.getUser(userId);
    if ('error' in user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error: unknown) {
    if (error instanceof Error)
      return res.status(500).json({ error: error.message });
  }
};

// export const getUserBooks = async (req: Request, res: Response) => {
//   try {
//     const userBooks = await usersService.getUserBooks(req.params.id);
//     // if ('error' in userBooks) {
//     //   return res.status(404).json({
//     //     error: 'User not found',
//     //   });
//     // }

//     res.json(userBooks);
//   } catch (error: unknown) {
//     if (error instanceof Error)
//       res.status(500).json({
//         error: error.message,
//       });
//   }
// };

// export const addUser = async (req: Request, res: Response) => {
//   try {
//     const user = await usersService.addUser(req.body);
//     res.status(201).json(user);
//   } catch (error: unknown) {
//     if (error instanceof Error) {
//       res.status(500).json({
//         error: error.message,
//       });
//     }
//   }
// };

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Missing user id' });
    }

    const user = await usersService.updateUser(req.body, id);
    res.json(user);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json({
        error: error.message,
      });
    }
  }
};

export const updateUserPut = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Missing user id' });
    }

    const user = await usersService.updateUserPut(req.body, id);
    res.json(user);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json({
        error: error.message,
      });
    }
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: 'Missing user id' });
    }

    const user = await usersService.deleteUser(id);
    res.json(user);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json({
        error: error.message,
      });
    }
  }
};
