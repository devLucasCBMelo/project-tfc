import { ITeamInfos } from '../Interfaces/ITeamInfos';
import { IMatch } from '../Interfaces/IMatch';
import { ITeam } from '../Interfaces/ITeam';
import SequelizeMatches from '../database/models/SequelizeMatches';
import SequelizeTeams from '../database/models/SequelizeTeams';

export default class LeaderboardHomeModel {
  private matchModel = SequelizeMatches;
  private teamModel = SequelizeTeams;

  public async getLeaderboard() {
    const dbData = await this.matchModel.findAll({
      where: { inProgress: false },
      include: [
        { model: SequelizeTeams, as: 'homeTeam', attributes: ['teamName'] },
        { model: SequelizeTeams, as: 'awayTeam', attributes: ['teamName'] },
      ],
    });

    return dbData;
  }

  static async totalPoints(id: number, dbMatches: IMatch[]) {
    let count = 0;
    dbMatches.forEach((match) => {
      if (id === match.homeTeamId && match.homeTeamGoals > match.awayTeamGoals) {
        count += 3;
      } else if (
        match.homeTeamGoals
        === match.awayTeamGoals && (id === match.homeTeamId)) {
        count += 1;
      }
    });

    return count;
  }

  static async totalGames(id: number, dbMatches: IMatch[]) {
    let count = 0;
    dbMatches.forEach((match) => {
      if (match.homeTeamId === id) {
        count += 1;
      }
    });

    return count;
  }

  static async totalVictories(id: number, dbMatches: IMatch[]) {
    let count = 0;

    dbMatches.forEach((match) => {
      const { homeTeamId, homeTeamGoals, awayTeamGoals } = match;
      if (id === homeTeamId && homeTeamGoals > awayTeamGoals) {
        count += 1;
      }
    });

    return count;
  }

  static async totalDraws(id: number, dbMatches: IMatch[]) {
    let count = 0;

    dbMatches.forEach((match) => {
      const { homeTeamId, homeTeamGoals, awayTeamGoals } = match;
      if (homeTeamId === id && homeTeamGoals === awayTeamGoals) {
        count += 1;
      }
    });

    return count;
  }

  static async totalLosses(id: number, dbMatches: IMatch[]) {
    let count = 0;

    dbMatches.forEach((match) => {
      const { homeTeamId, homeTeamGoals, awayTeamGoals } = match;
      if (homeTeamId === id && homeTeamGoals < awayTeamGoals) {
        count += 1;
      }
    });

    return count;
  }

  static async goalsFavor(id: number, dbMatches: IMatch[]) {
    let count = 0;

    dbMatches.forEach((match) => {
      const { homeTeamId, homeTeamGoals } = match;

      if (homeTeamId === id) {
        count += homeTeamGoals;
      }
    });

    return count;
  }

  static async goalsOwn(id: number, dbMatches: IMatch[]) {
    let count = 0;

    dbMatches.forEach((match) => {
      const { homeTeamId, awayTeamGoals } = match;

      if (homeTeamId === id) {
        count += awayTeamGoals;
      }
    });

    return count;
  }

  static async goalsBalance(id: number, dbMatches: IMatch[]) {
    let count = 0;

    dbMatches.forEach((match) => {
      const { homeTeamId, homeTeamGoals, awayTeamGoals } = match;

      if (homeTeamId === id) {
        count += (homeTeamGoals - awayTeamGoals);
      }
    });

    return count;
  }

  static async efficiency(id: number, dbMatches: IMatch[]) {
    const P = await this.totalPoints(id, dbMatches);
    const J = await this.totalGames(id, dbMatches);

    const count = (P / (J * 3)) * 100;

    return Number(count.toFixed(2));
  }

  static async orderArray(teamInfosArray: ITeamInfos[]) {
    console.log(teamInfosArray);
    const orderedArray = teamInfosArray.sort((a: ITeamInfos, b : ITeamInfos) => {
      if (a.totalPoints !== b.totalPoints) {
        return b.totalPoints - a.totalPoints;
      }

      if (a.totalVictories !== b.totalVictories) {
        return b.totalVictories - a.totalVictories;
      }

      if (a.goalsBalance !== b.goalsBalance) {
        return b.goalsBalance - a.goalsBalance;
      }
      return b.goalsFavor - a.goalsFavor;
    });

    return orderedArray;
  }

  public async teamHomeInfosArray() {
    const dbTeams = await this.teamModel.findAll();
    const dbMatches = await this.getLeaderboard();
    const teamInfosArray = await Promise.all(dbTeams.map(async (teamName: ITeam) => {
      const teamInfos = {
        name: teamName.teamName,
        totalPoints: await LeaderboardHomeModel.totalPoints(teamName.id, dbMatches),
        totalGames: await LeaderboardHomeModel.totalGames(teamName.id, dbMatches),
        totalVictories: await LeaderboardHomeModel.totalVictories(teamName.id, dbMatches),
        totalDraws: await LeaderboardHomeModel.totalDraws(teamName.id, dbMatches),
        totalLosses: await LeaderboardHomeModel.totalLosses(teamName.id, dbMatches),
        goalsFavor: await LeaderboardHomeModel.goalsFavor(teamName.id, dbMatches),
        goalsOwn: await LeaderboardHomeModel.goalsOwn(teamName.id, dbMatches),
        goalsBalance: await LeaderboardHomeModel.goalsBalance(teamName.id, dbMatches),
        efficiency: await LeaderboardHomeModel.efficiency(teamName.id, dbMatches) };

      return teamInfos;
    }));
    const orderedArray = await LeaderboardHomeModel.orderArray(teamInfosArray);
    return orderedArray;
  }
}
