import { NextFunction, Request, Response, Router } from 'express';
import UserController from '../controllers/LoginController';
import Validations from '../middlewares/login.middleware';

const userController = new UserController();

const router = Router();

router.get(
  '/role',
  (req: Request, res: Response, next: NextFunction) => Validations.validateToken(req, res, next),
  (req: Request, res: Response) => userController.getRole(req, res),
);

router.post(
  '/',
  (req: Request, res: Response, next: NextFunction) => Validations.validateLogin(req, res, next),
  (req: Request, res: Response) => userController.login(req, res),
);

export default router;
