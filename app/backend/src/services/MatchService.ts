import { ServiceResponse } from '../Interfaces/ServiceResponse';
import MatchModel from '../models/MatchModel';
import { IMatch } from '../Interfaces/IMatch';

export default class MatchService {
  constructor(
    private matchModel: MatchModel = new MatchModel(),
  ) {}

  public async getAllMatches(): Promise<ServiceResponse<IMatch[]>> {
    const allMatches = await this.matchModel.findAll();

    return { status: 'SUCCESSFUL', data: allMatches };
  }

  public async getMatchesInProgress(): Promise<ServiceResponse<IMatch[]>> {
    const allMatchesInProgress = await this.matchModel.getMatchesInProgress();

    return { status: 'SUCCESSFUL', data: allMatchesInProgress };
  }

  public async getMatchesNotInProgress(): Promise<ServiceResponse<IMatch[]>> {
    const allMatchesNotInProgress = await this.matchModel.getMatchesNotInProgress();

    return { status: 'SUCCESSFUL', data: allMatchesNotInProgress };
  }

  public async finishInProgressMatch(id: number) {
    this.matchModel.finishInProgressMatch(Number(id));

    return { status: 'SUCCESSFUL' };
  }

  public async editGoasMatch(id: number, homeTeamGoals: number, awayTeamGoals: number) {
    const editedMatch = await this
      .matchModel.editGoalsMatch(Number(id), Number(homeTeamGoals), Number(awayTeamGoals));

    return { status: 'SUCCESSFUL', data: editedMatch };
  }

  public async registerNewMatch(
    homeTeamId: number,
    awayTeamId: number,
    homeTeamGoals: number,
    awayTeamGoals: number,
  ): Promise<ServiceResponse<IMatch>> {
    const newMatch = await this.matchModel.registerNewMatch(
      Number(homeTeamId),
      Number(awayTeamId),
      Number(homeTeamGoals),
      Number(awayTeamGoals),
    );

    return { status: 'SUCCESSFUL', data: newMatch };
  }
}
