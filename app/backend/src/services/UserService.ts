import * as bcrypt from 'bcryptjs';
import jwtUtil from '../utils/jwt.util';
import { ServiceResponse } from '../Interfaces/ServiceResponse';
import UserModel from '../models/UserModel';

export default class UserService {
  constructor(
    private userModel: UserModel = new UserModel(),
  ) {}

  public async login(email: string, password: string): Promise<ServiceResponse<{ token: string }>> {
    const userExists = await this.userModel.findByEmail(email);
    const token = jwtUtil.createToken({ email, password });

    if (!userExists) {
      return { status: 'UNAUTHORIZED', data: { message: 'Invalid email or password' } };
    }

    const passwordIsChecked = UserService.checkPassword(password, userExists.password);

    if (!passwordIsChecked) {
      return { status: 'UNAUTHORIZED', data: { message: 'Invalid email or password' } };
    }

    return { status: 'SUCCESSFUL', data: { token } };
  }

  private static checkPassword(password: string, userPass: string): boolean {
    const checkLogin = bcrypt.compareSync(password, userPass);

    if (!checkLogin) return false;

    return true;
  }
}
