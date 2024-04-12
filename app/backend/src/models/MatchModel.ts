import { IMatchModel } from '../Interfaces/IMatchModel';
import { IMatch } from '../Interfaces/IMatch';
import SequelizeMatches from '../database/models/SequelizeMatches';
import SequelizeTeams from '../database/models/SequelizeTeams';

export default class MatchModel implements IMatchModel {
  private model = SequelizeMatches;

  async findAll(): Promise<IMatch[]> {
    const dbData = await this.model.findAll({
      include: [
        { model: SequelizeTeams, as: 'homeTeam', attributes: ['teamName'] },
        { model: SequelizeTeams, as: 'awayTeam', attributes: ['teamName'] },
      ],
    });
    const filteredData = MatchModel.filterDB(dbData);
    return filteredData;
  }

  public static filterDB(db: IMatch[]) {
    const myArray = db.map((
      {
        id,
        homeTeamId,
        homeTeamGoals,
        awayTeamId, awayTeamGoals, inProgress, homeTeam, awayTeam },
    ) => (
      { id,
        homeTeamId,
        homeTeamGoals,
        awayTeamId,
        awayTeamGoals,
        inProgress,
        homeTeam,
        awayTeam,
      }
    ));

    return myArray;
  }
}
