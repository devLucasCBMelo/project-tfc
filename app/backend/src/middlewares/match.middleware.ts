import { NextFunction, Request, Response } from 'express';
import SequelizeTeams from '../database/models/SequelizeTeams';

export default class MatchValidation {
  private static model = SequelizeTeams;

  static async validationMatchInfos(req: Request, res: Response, next: NextFunction) {
    const { homeTeamId, awayTeamId } = req.body;

    if (homeTeamId === awayTeamId) {
      return res
        .status(422)
        .json({ message: 'It is not possible to create a match with two equal teams' });
    }

    const homeTeam = await this.model.findByPk(Number(homeTeamId));
    const awayTeam = await this.model.findByPk(Number(awayTeamId));

    if (!homeTeam || !awayTeam) {
      return res.status(404).json({ message: 'There is no team with such id!' });
    }

    next();
  }
}
