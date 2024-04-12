import { NextFunction, Request, Response } from 'express';
import jwtUtil from '../utils/jwt.util';

export default class Validations {
  static validateLogin(req: Request, res: Response, next: NextFunction): Response | void {
    const { email, password }: { email: string, password: string } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'All fields must be filled' });
    }

    const emailRegex = /^[\w.-]+@[\w.-]+\.\w+$/;

    if (!emailRegex.test(email)) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    if (password.length < 6) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    next();
  }

  static validateToken(req: Request, res: Response, next: NextFunction): Response | void {
    const { authorization: bearerToken } = req.headers;
    console.log('entrou na validação');

    if (!bearerToken) {
      return res.status(401).json({ message: 'Token not found' });
    }

    const token = bearerToken.split(' ')[1];

    try {
      const payload = jwtUtil.verifyToken(token);
      const userEmail = payload.email;
      const userPassword = payload.password;
      req.body.userEmail = userEmail;
      req.body.userPassword = userPassword;
    } catch (error) {
      return res.status(401).json({ message: 'Token must be a valid token' });
    }

    next();
  }
}
