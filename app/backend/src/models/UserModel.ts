import { IUser } from '../Interfaces/IUser';
import SequelizeUsers from '../database/models/SequelizeUsers';
import { IUserModel } from '../Interfaces/IUserModel';

export default class UserModel implements IUserModel {
  private model = SequelizeUsers;

  async findAll(): Promise<IUser[]> {
    const dbData = await this.model.findAll();

    return dbData.map(({ id, username, role, email, password }) => (
      { id, username, role, email, password }
    ));
  }

  async findById(id: IUser['id']): Promise<IUser | null> {
    const dbData = await this.model.findByPk(id);

    if (dbData === null) return null;

    const { username, role, email, password }: IUser = dbData;
    return { id, username, role, email, password };
  }

  async findByEmail(email: IUser['email']): Promise<IUser | null> {
    const dbData = await this.model.findOne({ where: { email } });

    if (dbData === null) return null;

    return dbData;
  }
}
