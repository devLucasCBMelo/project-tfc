import { NextFunction, Request, Response, Router } from 'express';
import UserController from '../controllers/UserController';
import Validations from '../middlewares/login.middleware';

const userController = new UserController();

const router = Router();

router.post(
  '/login',
  (req: Request, res: Response, next: NextFunction) => Validations.validateLogin(req, res, next),
  (req: Request, res: Response) => userController.login(req, res),
);

export default router;
