import { ITeam } from './ITeam';

export interface ITeamInfos {
  name: ITeam['teamName'],
  totalPoints: number,
  totalGames: number,
  totalVictories: number,
  totalDrawls: number,
  totalLosses: number,
  goalsFavor: number,
  goalsOwn: number,
  goalsBalance: number,
  efficiency: number
}
