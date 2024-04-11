import * as bcrypt from 'bcryptjs';
import jwtUtil from '../utils/jwt.util';
import { ServiceResponse } from '../Interfaces/ServiceResponse';
import UserModel from '../models/UserModel';

const invalidEmailOrPasswordMessage = 'Invalid email or password';

export default class UserService {
  constructor(
    private userModel: UserModel = new UserModel(),
  ) {}

  public async login(email: string, password: string): Promise<ServiceResponse<{ token: string }>> {
    const userExists = await this.userModel.findByEmail(email);
    const token = jwtUtil.createToken({ email, password });

    if (!userExists) {
      return { status: 'UNAUTHORIZED', data: { message: invalidEmailOrPasswordMessage } };
    }

    const passwordIsChecked = UserService.checkPassword(password, userExists.password);

    if (!passwordIsChecked) {
      return { status: 'UNAUTHORIZED', data: { message: invalidEmailOrPasswordMessage } };
    }

    return { status: 'SUCCESSFUL', data: { token } };
  }

  private static checkPassword(password: string, userPass: string): boolean {
    const checkLogin = bcrypt.compareSync(password, userPass);

    if (!checkLogin) return false;

    return true;
  }

  public async getRole(email: string, password: string) {
    const userExists = await this.userModel.findByEmail(email);

    if (!userExists) {
      return { status: 'UNAUTHORIZED', data: { message: invalidEmailOrPasswordMessage } };
    }

    const passwordIsChecked = UserService.checkPassword(password, userExists.password);

    if (!passwordIsChecked) {
      return { status: 'UNAUTHORIZED', data: { message: invalidEmailOrPasswordMessage } };
    }

    return { status: 'SUCCESSFUL', data: { role: userExists.role } };
  }
}
